/* 信息检索复习站验收：node tools/check_ir.js [url]
   覆盖：数据层 / 章节精读与速查 / 单选多选填空判分 / 逐选项解析 / 简答与综合应用自评 /
        看答案与错题 / 选项乱序 / 统计 / 考试大题（四问式+简答专项）/ AI prompt / localStorage 隔离 / 控制台零错误 */
const puppeteer = require('C:/Users/djej/.workbuddy/binaries/node/workspace/node_modules/puppeteer');
const URL = process.argv[2] || 'http://127.0.0.1:8899/index.html';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const ok = [], bad = [];
function check(cond, label, detail) {
  (cond ? ok : bad).push(label + (detail !== undefined ? ' → ' + detail : ''));
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true, args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1360, height: 1000 });
  const errs = [];
  page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await page.goto(URL, { waitUntil: 'networkidle0' });
  await sleep(400);

  // ---------- 1. 数据层 ----------
  const d = await page.evaluate(() => {
    const R = window.REVIEW_DATA || [], Q = window.PPT_QUESTIONS || [], B = window.EXAM_BIG || {}, M = window.BANK_META || {};
    const cnt = t => Q.filter(q => q.type === t).length;
    const allText = Q.map(q => (q.stem || '') + (q.answerText || '') + ((q.options || []).join(' ')) + (q.analysis || '')).join('\n') +
      R.map(c => c.title + c.sections.map(s => s.title + s.tips.join(' ') + (s.code || []).join(' '))).join('\n');
    return {
      chapters: R.length,
      chapterIds: R.map(c => c.chapter),
      sections: R.reduce((s, c) => s + (c.sections || []).length, 0),
      points: R.reduce((s, c) => s + c.sections.reduce((t, x) => t + (x.points || []).length, 0), 0),
      keywords: R.filter(c => c.sections.some(x => x.title.includes('关键词'))).length,
      codeBlocks: R.reduce((s, c) => s + c.sections.reduce((t, x) => t + ((x.code || []).length), 0), 0),
      total: Q.length,
      single: cnt('single'), multiple: cnt('multiple'), blank: cnt('blank'), essay: cnt('essay'), code: cnt('code'),
      metaTotal: M.total, metaCounts: M.counts, examItems: ((M.exam || {}).items || []).length,
      metaTips: (M.examTips || []).length,
      covered: new Set(Q.map(q => q.chapter)).size,
      uniqueIds: new Set(Q.map(q => q.id)).size,
      badOpts: Q.filter(q => ['single', 'multiple'].includes(q.type) &&
        (!Array.isArray(q.options) || q.options.some(o => !/^[A-H]\.\s*\S/.test(o)))).length,
      badAns: Q.filter(q => q.type === 'single' && !/^[A-H]$/.test(q.answer)).length,
      badMulti: Q.filter(q => q.type === 'multiple' && !(Array.isArray(q.answer) && q.answer.length >= 2)).length,
      noAnalysis: Q.filter(q => !String(q.analysis || '').trim()).length,
      singleNotes: Q.filter(q => q.type === 'single' && /\nA\.\s/.test(q.analysis || '')).length,
      multiNotes: Q.filter(q => q.type === 'multiple' && /\nA\.\s/.test(q.analysis || '')).length,
      noAnswerText: Q.filter(q => ['essay', 'code'].includes(q.type) && !String(q.answerText || '').trim()).length,
      emptyBlank: Q.filter(q => q.type === 'blank' && (!Array.isArray(q.answer) || !q.answer[0])).length,
      bigGroups: (B.groups || []).length,
      bigItems: (B.groups || []).reduce((s, g) => s + (g.items || []).length, 0),
      applyItems: ((B.groups || []).find(g => g.kind === 'code') || { items: [] }).items.length,
      applyFour: ((B.groups || []).find(g => g.kind === 'code') || { items: [] }).items
        .filter(it => ['①', '②', '③', '④'].every(mark => (it.ask || '').includes(mark))).length,
      qaItems: ((B.groups || []).find(g => g.kind === 'qa') || { items: [] }).items.length,
      flags: {
        tenTypes: ['M 图书', 'J 期刊', 'C 会议', 'D 学位论文', 'P 专利', 'DB 数据库', 'R 报告', 'N 报纸', 'S 标准', 'EB 电子公告']
          .every(t => allText.includes(t) || t.split(' ').every(w => allText.includes(w))),
        gb: allText.includes('GB/T 7714-2015') && allText.includes('GB/Z'),
        isbn13: allText.includes('978'),
        cnki: allText.includes('SU') && allText.includes('TS') && allText.includes('LY') && allText.includes('SO'),
        ipc: allText.includes('A47L') && allText.includes('IPC') && allText.includes('大组') && allText.includes('小组'),
        endnote: allText.includes('Author Lists') && allText.includes('Author Name') && allText.includes('Reference Type') &&
          allText.includes('Update Citations and Bibliography'),
        methods: allText.includes('顺查法') && allText.includes('倒查法') && allText.includes('时间抽样法') &&
          allText.includes('交替法') && allText.includes('由远及近'),
        paren: allText.includes('（非）') || allText.includes('（空字符）') || allText.includes('（Document）') || allText.includes('（二手')
      },
      body: document.body.innerText
    };
  });
  check(d.chapters === 6, '6 个章节', d.chapters);
  check(d.chapterIds.join(',') === '1,2,3,4,5,6', '章号 1–6', d.chapterIds.join(','));
  check(d.total === 237, '题库 237 题', d.total);
  check(d.single === 127 && d.multiple === 32 && d.blank === 44 && d.essay === 22 && d.code === 12,
    '题型分布 127/32/44/22/12', [d.single, d.multiple, d.blank, d.essay, d.code].join('/'));
  check(d.metaTotal === d.total && d.metaCounts.single === d.single && d.metaCounts.code === d.code,
    '元信息题量/分题型一致', d.metaTotal);
  check(d.examItems === 3 && d.metaTips >= 4, '考试题型 3 项、范围提示齐全', d.examItems + '/' + d.metaTips);
  check(d.covered === 6, '题库覆盖 6 章', d.covered);
  check(d.uniqueIds === d.total, '题目 ID 唯一', d.uniqueIds);
  check(d.badOpts === 0, '选择/多选选项带 A. 前缀', d.badOpts);
  check(d.badAns === 0, '单选答案为字母', d.badAns);
  check(d.badMulti === 0, '多选答案为 ≥2 个字母数组', d.badMulti);
  check(d.noAnalysis === 0, '每题都有解析/思路', d.noAnalysis);
  check(d.singleNotes === d.single, '单选均有逐选项解析', d.singleNotes);
  check(d.multiNotes === d.multiple, '多选均有逐选项解析', d.multiNotes);
  check(d.noAnswerText === 0, '简答/综合应用均有参考答案', d.noAnswerText);
  check(d.emptyBlank === 0, '填空均有可接受答案', d.emptyBlank);
  check(d.points >= 120, '知识点数量 ≥120', d.points);
  check(d.keywords === 6, '6 章都有关键词速览', d.keywords);
  check(d.codeBlocks >= 12, '速查表/模板代码块 ≥12', d.codeBlocks);
  check(d.bigGroups === 2 && d.bigItems === 28, '大题 2 组 28 题', d.bigGroups + '/' + d.bigItems);
  check(d.applyItems === 8 && d.applyFour === 8, '综合应用 8 题均四问（①②③④）', d.applyFour + '/' + d.applyItems);
  check(d.qaItems === 20, '简答专项 20 题', d.qaItems);
  check(d.flags.tenTypes, '十种文献类型标识在内容中');
  check(d.flags.gb && d.flags.isbn13, 'GB/T 7714 / GB/Z / 13位ISBN 内容在');
  check(d.flags.cnki, 'CNKI/WOS 字段（SU/TS/LY/SO）在');
  check(d.flags.ipc, 'IPC 实例与部/大组/小组在');
  check(d.flags.endnote, 'EndNote 关键菜单/节点在');
  check(d.flags.methods, '常规法/引文法/交替法在');
  check(!/C语言|C 语言|谭浩强|宏观经济学|马工程|MySQL/.test(d.body), '首页无其他课程残留文案');

  // ---------- 2. 章节精读 ----------
  await page.evaluate(() => window.PPR.openChapter(4));
  await sleep(220);
  const rev = await page.evaluate(() => {
    const el = document.getElementById('review-detail-body');
    return {
      visible: !document.getElementById('review-detail').classList.contains('hidden'),
      title: el.querySelector('.detail-head h2') ? el.querySelector('.detail-head h2').textContent : '',
      sections: el.querySelectorAll('.section-block').length,
      points: el.querySelectorAll('.point-list li').length,
      tips: el.querySelectorAll('.tips-box .tip').length,
      codes: el.querySelectorAll('pre.code-box').length,
      text: el.innerText.slice(0, 2000)
    };
  });
  check(rev.visible, '章节详情页可见');
  check(rev.title.includes('综合检索系统'), '第4章标题正确', rev.title);
  check(rev.sections >= 4, '第4章小节数 ≥4', rev.sections);
  check(rev.points >= 15, '第4章知识点已渲染', rev.points);
  check(rev.tips >= 5, '第4章提示已渲染', rev.tips);
  check(rev.codes >= 2, '第4章速查表已渲染', rev.codes);
  check(rev.text.includes('SU') && rev.text.includes('TS') && rev.text.includes('LY'), '第4章含字段对照内容');

  // 返回 + 第1章类型标识表
  await page.evaluate(() => document.getElementById('btn-review-back').click());
  await sleep(150);
  await page.evaluate(() => window.PPR.openChapter(1));
  await sleep(200);
  const ch1 = await page.evaluate(() => document.getElementById('review-detail-body').innerText);
  check(ch1.includes('EB/OL') && ch1.includes('GB/T') && ch1.includes('ISBN'), '第1章速查含 EB/OL、GB/T、ISBN');

  // ---------- 3. 单选：答对 + 逐项解析字母同步 ----------
  await page.evaluate(() => {
    document.getElementById('btn-review-back').click();
    window.PPR.setView('quiz');
  });
  await sleep(150);
  const q1 = await page.evaluate(() => {
    const q = window.PPR.getBank().find(x => x.type === 'single' && x.id === '1-1');
    delete window.PPR.getProgress()[q.id];
    window.PPR.startQuiz([q]);
    return { type: q.type, answer: q.answer };
  });
  await sleep(220);
  const labels = await page.evaluate(() => ({
    type: (document.querySelector('.q-type') || {}).textContent || '',
    opts: document.querySelectorAll('#options .option').length,
    stem: (document.querySelector('.q-stem') || {}).textContent || ''
  }));
  check(q1.type === 'single' && labels.opts === 4, '单选渲染 4 选项', labels.opts);
  check(labels.type.includes('单选'), '题型标签为单选题', labels.type);
  await page.evaluate(() => {
    const q = window.PPR.getSession().list[0];
    document.querySelector('#options .option[data-key="' + q.answer + '"]').click();
    document.getElementById('btn-submit').click();
  });
  await sleep(200);
  const r1 = await page.evaluate(() => ({
    verdict: document.querySelector('#answer-panel .verdict').textContent,
    answerBox: document.querySelector('#answer-panel .answer-box').textContent,
    progress: Object.keys(window.PPR.getProgress()).length,
    lines: (() => {
      const b = [...document.querySelectorAll('#answer-panel .box')].find(x => x.textContent.includes('解析'));
      return b ? b.innerText.split('\n').filter(x => /^[A-H]\.\s/.test(x)) : [];
    })(),
    q: window.PPR.getSession().list[0]
  }));
  check(/✓ 回答正确/.test(r1.verdict), '单选答对判定', r1.verdict);
  check(r1.progress >= 1, '进度已记录', r1.progress);
  check(r1.lines.length >= 4, '单选解析逐项分行', r1.lines.length);
  const rightLine = r1.lines.find(x => x.includes('✓'));
  check(!!rightLine && rightLine.charAt(0) === r1.q.answer, '解析打勾字母与正确答案一致',
    (rightLine || '').slice(0, 12) + ' / ' + r1.q.answer);

  // ---------- 4. 多选：全对判对、少选判错 ----------
  await page.evaluate(() => {
    const qs = window.PPR.getBank().filter(x => x.type === 'multiple');
    qs.forEach(q => delete window.PPR.getProgress()[q.id]);
    window.PPR.startQuiz(qs.slice(0, 3));
  });
  await sleep(220);
  const m1 = await page.evaluate(() => {
    const q = window.PPR.getSession().list[0];
    const box = document.getElementById('options');
    q.answer.forEach(k => box.querySelector('.option[data-key="' + k + '"]').click());
    document.getElementById('btn-submit').click();
    return {
      multiClass: box.classList.contains('is-multi'),
      boxes: box.querySelectorAll('.multi-box').length,
      verdict: document.querySelector('#answer-panel .verdict').textContent,
      hint: document.querySelector('.multi-hint') ? document.querySelector('.multi-hint').textContent : ''
    };
  });
  check(m1.multiClass && m1.boxes === 4, '多选渲染复选框（4 个 multi-box）', m1.boxes);
  check(/✓ 回答正确/.test(m1.verdict), '多选全选对判定', m1.verdict);
  check(m1.hint.includes('多选'), '多选有提示文案', m1.hint);

  // 少选判错（切到下一道未答的多选题再只选一个正确项）
  await page.evaluate(() => window.PPR.go(1));
  await sleep(180);
  const m2 = await page.evaluate(() => {
    const q = window.PPR.getSession().list[window.PPR.getSession().idx];
    const first = q.answer[0];
    document.querySelector('#options .option[data-key="' + first + '"]').click();
    document.getElementById('btn-submit').click();
    return { verdict: document.querySelector('#answer-panel .verdict').textContent,
             wrong: document.querySelectorAll('#options .option.wrong').length };
  });
  check(/✗ 回答不正确/.test(m2.verdict), '多选少选判错', m2.verdict);

  // 选到错误选项：判错 + 错选项标红（切到第 3 道多选题）
  await page.evaluate(() => window.PPR.go(1));
  await sleep(180);
  const m3 = await page.evaluate(() => {
    const q = window.PPR.getSession().list[window.PPR.getSession().idx];
    const wrongKey = ['A', 'B', 'C', 'D', 'E'].find(k => q.answer.indexOf(k) === -1);
    document.querySelector('#options .option[data-key="' + wrongKey + '"]').click();
    document.getElementById('btn-submit').click();
    return { verdict: document.querySelector('#answer-panel .verdict').textContent,
             wrong: document.querySelectorAll('#options .option.wrong').length };
  });
  check(/✗ 回答不正确/.test(m3.verdict) && m3.wrong >= 1, '多选错选判错并标红', m3.verdict + ' / ' + m3.wrong);

  // ---------- 5. 填空：等价与归一化 ----------
  await page.evaluate(() => {
    const q = window.PPR.getBank().find(x => x.id === '1-B6');
    delete window.PPR.getProgress()[q.id];
    window.PPR.startQuiz([q]);
  });
  await sleep(180);
  const b1 = await page.evaluate(() => {
    const q = window.PPR.getSession().list[0];
    const input = document.getElementById('blank-input');
    input.value = 'gb/t';  // 小写应归一化判对
    input.dispatchEvent(new Event('input', { bubbles: true }));
    document.getElementById('btn-submit').click();
    return { verdict: document.querySelector('#answer-panel .verdict').textContent,
             accepts: q.answer, input: !!input,
             norm: window.PPR.normBlank('实际 GDP') === window.PPR.normBlank('实际GDP') };
  });
  check(b1.input && /✓ 回答正确/.test(b1.verdict), '填空大小写归一化判对', b1.verdict);
  check(b1.norm, '填空归一化忽略空格');
  // 正确写法/括号变体：1-B1 二次（二次文献）
  await page.evaluate(() => {
    const q = window.PPR.getBank().find(x => x.id === '1-B1');
    delete window.PPR.getProgress()[q.id];
    window.PPR.startQuiz([q]);
  });
  await sleep(150);
  const b2 = await page.evaluate(() => {
    const q = window.PPR.getSession().list[0];
    const input = document.getElementById('blank-input');
    input.value = q.answerText; // 展示原文
    input.dispatchEvent(new Event('input', { bubbles: true }));
    document.getElementById('btn-submit').click();
    return { verdict: document.querySelector('#answer-panel .verdict').textContent, accepts: q.answer };
  });
  check(/✓ 回答正确/.test(b2.verdict), '填空按展示答案判对', b2.verdict);

  // 半角语法括号全角变体场景：既然本题库无半角表达式，用 normBlank 校验空/全角；并校验等价变体含括号内外
  const parenCase = await page.evaluate(() => {
    const q = window.PPR.getBank().find(x => x.type === 'blank' && /（/.test(x.answerText || ''));
    if (!q) return null;
    return {
      id: q.id,
      answerText: q.answerText,
      accepts: q.answer,
      hasVariant: q.answer.length >= 2 && q.answer.some(a => !a.includes('（'))
    };
  });
  check(!!parenCase && parenCase.accepts.length >= 2 && parenCase.hasVariant,
    '填空全角括号生成可接受变体（括号内外）', parenCase ? parenCase.id + ' ' + JSON.stringify(parenCase.accepts) : 'none');

  // ---------- 6. 简答自评 ----------
  await page.evaluate(() => {
    const q = window.PPR.getBank().find(x => x.type === 'essay' && x.id === '2-E1');
    delete window.PPR.getProgress()[q.id];
    window.PPR.startQuiz([q]);
  });
  await sleep(220);
  const e1 = await page.evaluate(() => {
    const ta = document.getElementById('code-input');
    if (ta) { ta.value = '图书 [M]... 期刊 [J]... 学位论文 [D]...'; ta.dispatchEvent(new Event('input', { bubbles: true })); }
    document.getElementById('btn-submit').click();
    return {
      hasTa: !!ta,
      typeLabel: (document.querySelector('.q-type') || {}).textContent || '',
      verdict: document.querySelector('#answer-panel .verdict').textContent,
      selfBtns: document.querySelectorAll('#answer-panel .sg-btn').length,
      ref: document.querySelector('#answer-panel .answer-box').textContent,
      btnText: document.getElementById('btn-submit').textContent,
      hasPeekHidden: document.getElementById('btn-peek').classList.contains('hidden')
    };
  });
  check(e1.hasTa && e1.btnText.includes('对照参考答案'), '简答有作答框且按钮为对照参考答案', e1.btnText);
  check(e1.typeLabel.includes('简答'), '题型标签为简答题', e1.typeLabel);
  check(/参考答案已展开/.test(e1.verdict), '简答展开参考答案待自评', e1.verdict);
  check(e1.selfBtns === 2, '简答自评按钮 2 个', e1.selfBtns);
  check(e1.ref.includes('图书') && e1.ref.includes('学位论文'), '简答参考答案内容正确');
  check(e1.hasPeekHidden, '自评题隐藏看答案按钮');
  await page.evaluate(() => document.querySelector('#answer-panel .sg-btn.no').click());
  await sleep(150);
  const e2 = await page.evaluate(() => ({
    verdict: document.querySelector('#answer-panel .verdict').textContent,
    saved: Object.values(window.PPR.getProgress()).some(p => p.self && p.ok === 0),
    draftSaved: Object.values(window.PPR.getDrafts()).some(x => x && x.includes('图书'))
  }));
  check(/自评：没做出来/.test(e2.verdict), '简答自评不会判定', e2.verdict);
  check(e2.saved, '简答自评写入进度');
  check(e2.draftSaved, '简答作答草稿保存');

  // ---------- 7. 综合应用题（code 类型自评）----------
  await page.evaluate(() => {
    const q = window.PPR.getBank().find(x => x.type === 'code' && x.id === '4-C1');
    delete window.PPR.getProgress()[q.id];
    window.PPR.startQuiz([q]);
  });
  await sleep(200);
  const c1 = await page.evaluate(() => {
    const ta = document.getElementById('code-input');
    if (ta) { ta.value = '(TI=数据挖掘 NOT SU%=教育) AND YE=2020'; ta.dispatchEvent(new Event('input', { bubbles: true })); }
    return { label: (document.querySelector('.q-type') || {}).textContent || '',
             ta: !!ta, placeholder: ta ? ta.placeholder : '' };
  });
  check(c1.ta && c1.label.includes('综合应用'), '综合应用题为检索式作答框', c1.label);
  check(c1.placeholder.includes('检索式'), '综合应用题 placeholder 提示检索式', c1.placeholder.slice(0, 20));
  const c2 = await page.evaluate(() => {
    document.getElementById('btn-submit').click();
    return { verdict: document.querySelector('#answer-panel .verdict').textContent,
             ref: document.querySelector('#answer-panel .answer-box').textContent };
  });
  check(/参考答案已展开/.test(c2.verdict) && c2.ref.includes('TI=数据挖掘') && c2.ref.includes('PY='),
    '综合应用参考答案含 CNKI/WOS 写法');

  // ---------- 8. 不会看答案 + 错题本 ----------
  await page.evaluate(() => {
    const q = window.PPR.getBank().find(x => x.id === '3-18' && x.type === 'single');
    delete window.PPR.getProgress()[q.id];
    window.PPR.startQuiz([q]);
  });
  await sleep(180);
  const pk = await page.evaluate(() => {
    document.getElementById('btn-peek').click();
    return { verdict: document.querySelector('#answer-panel .verdict').textContent,
             wrongChip: document.getElementById('chip-wrong-n').textContent,
             ans: document.querySelector('#answer-panel .answer-box').textContent };
  });
  check(/不会 · 已看答案/.test(pk.verdict), '看答案判定', pk.verdict);
  check(Number(pk.wrongChip) >= 1, '看答案自动进错题本', pk.wrongChip);
  check(pk.ans.includes('B.') || pk.ans.includes('50%'), '看答案显示正确选项', pk.ans.slice(0, 40));

  // ---------- 9. 选项乱序映射 ----------
  const shuf = await page.evaluate(() => {
    const q = window.PPR.getBank().find(x => x.type === 'single' && x.id === '1-5');
    delete window.PPR.getProgress()[q.id];
    window.PPR.setOptShuffle(true);
    const a = window.PPR.presentQuestion(q);
    const correctText = (x) => {
      const opt = x.options.find(o => o.charAt(0) === x.answer);
      return opt ? opt.replace(/^[A-Z]\.\s*/, '') : '';
    };
    const m = window.PPR.getBank().find(x => x.type === 'multiple' && x.id === '1-M1');
    delete window.PPR.getProgress()[m.id];
    const b = window.PPR.presentQuestion(m);
    const correctSet = (x) => x.answer.map(k => {
      const opt = x.options.find(o => o.charAt(0) === k);
      return opt ? opt.replace(/^[A-Z]\.\s*/, '') : '';
    }).sort().join('|');
    return {
      hasOrder: Array.isArray(a._order),
      changed: a.options.map(o => o.charAt(0)).join('') !== 'ABCD' || a._order.join('') !== '0123',
      singleSame: correctText(q) === correctText(a),
      singleAnsLetter: /^[A-D]$/.test(a.answer),
      multiSame: correctSet(m) === correctSet(b),
      multiAnsArr: Array.isArray(b.answer) && b.answer.length === m.answer.length,
      multiOrder: Array.isArray(b._order)
    };
  });
  check(shuf.hasOrder && shuf.changed, '选项乱序已生效（顺序与题库不同）', shuf.changed);
  check(shuf.singleSame && shuf.singleAnsLetter, '单选乱序后答案指向同一正确项', shuf.singleAnsLetter);
  check(shuf.multiSame && shuf.multiAnsArr && shuf.multiOrder, '多选乱序后答案集合对应同一组正确项');

  // ---------- 10. 统计 ----------
  await page.evaluate(() => window.PPR.setView('stats'));
  await sleep(180);
  const st = await page.evaluate(() => ({
    cards: document.querySelectorAll('#stats-overview .stat').length,
    chapters: document.querySelectorAll('#stats-chapters .stat-chapter').length
  }));
  check(st.cards === 4, '统计概览 4 项', st.cards);
  check(st.chapters === 6, '统计覆盖 6 章', st.chapters);

  // ---------- 11. 考试大题（四问式综合应用 + 简答专项）----------
  await page.evaluate(() => window.PPR.setView('essay'));
  await sleep(220);
  const big = await page.evaluate(() => {
    const tags = [...document.querySelectorAll('#big-list .big-tag')].map(x => x.textContent);
    return {
      tabs: document.querySelectorAll('#big-tabs .chip').length,
      cards: document.querySelectorAll('#big-list .big-card').length,
      stats: document.querySelectorAll('#big-stats .stat').length,
      tags: tags,
      applyTags: tags.filter(t => t.includes('综合应用')).length,
      qaTags: tags.filter(t => t.includes('简答')).length,
      noSyllabus: document.getElementById('syllabus').classList.contains('hidden'),
      firstAsk: (document.querySelector('#big-list .big-ask') || {}).textContent || ''
    };
  });
  check(big.tabs === 3, '大题 tab = 全部 + 2 组', big.tabs);
  check(big.cards === 28, '大题卡片 28（8 综合 + 20 简答）', big.cards);
  check(big.tags.length === 28 && big.applyTags === 8 && big.qaTags === 20,
    '大题标签：综合应用 8 / 简答 20', big.applyTags + '/' + big.qaTags);
  check(big.stats === 4, '大题统计 4 项', big.stats);
  check(big.noSyllabus, '无章节速览时隐藏');
  check(big.firstAsk.includes('①') && big.firstAsk.includes('④'), '综合应用题为四问式');

  // 展开答案 + 写草稿 + 标记已掌握
  const bigOp = await page.evaluate(() => {
    const card = document.querySelector('#big-list .big-card');
    card.querySelector('.big-reveal').click();
    const ta = card.querySelector('.big-draft');
    ta.value = '我的草稿：先分概念块，再写检索式…';
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    card.querySelector('.big-done-btn').click();
    return {
      revealed: !card.querySelector('.big-answer').classList.contains('hidden'),
      ansLen: card.querySelector('.big-answer').innerText.length,
      done: card.querySelector('.big-done-btn').textContent,
      doneCount: document.querySelectorAll('#big-stats .stat-n')[3] ? document.querySelectorAll('#big-stats .stat-n')[3].textContent : ''
    };
  });
  check(bigOp.revealed && bigOp.ansLen > 50, '大题可展开参考答案', bigOp.ansLen);
  check(bigOp.done.includes('已掌握'), '大题可标记已掌握', bigOp.done);

  // ---------- 12. AI prompt ----------
  const ai = await page.evaluate(() => {
    const q = window.PPR.getBank().find(x => x.type === 'single');
    const p = window.PPR.buildPrompt(q);
    const t = (p && p.prompt) || String(p || '');
    return { hasCourse: t.includes('信息检索'), hasQ: t.includes(q.stem.slice(0, 18)),
             noOther: !/C 语言|C语言|宏观经济学|MySQL/.test(t), len: t.length };
  });
  check(ai.hasCourse && ai.hasQ && ai.noOther, 'AI prompt 课程/题干正确且无其他课程残留', ai.len);

  // ---------- 13. localStorage 隔离 & 控制台 ----------
  const ls = await page.evaluate(() => ({
    irq: Object.keys(localStorage).filter(k => k.startsWith('irq-')),
    other: Object.keys(localStorage).filter(k => k.startsWith('myq-') || k.startsWith('macq-') || k.startsWith('cq-'))
  }));
  check(ls.irq.length > 0 && ls.other.length === 0, 'localStorage 使用 irq- 独立前缀',
    ls.irq.length + ' | 其他:' + ls.other.join(','));
  check(errs.length === 0, '控制台零错误', errs.slice(0, 3).join(' | '));

  await browser.close();
  console.log('\n========== 信息检索复习站验收 ==========');
  console.log('通过 ' + ok.length + ' 项');
  ok.forEach(x => console.log('  ✓ ' + x));
  if (bad.length) {
    console.log('\n失败 ' + bad.length + ' 项');
    bad.forEach(x => console.log('  ✗ ' + x));
    process.exit(1);
  } else {
    console.log('\n全部通过 ✓');
  }
})().catch(e => { console.error(e); process.exit(1); });
