#!/usr/bin/env python3
"""把模板（沿用 c-quiz 最新版本）的 C 语言文案本地化为信息检索，模板只需跑一次。"""
import io
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)


def patch(fname, pairs):
    p = os.path.join(ROOT, fname)
    s = io.open(p, encoding="utf-8").read()
    for old, new in pairs:
        if old not in s:
            raise SystemExit("NOT FOUND in %s:\n%s" % (fname, old[:140]))
        s = s.replace(old, new)
    io.open(p, "w", encoding="utf-8", newline="\n").write(s)
    print("patched", fname)


patch("index.html", [
    ("<title>C语言 · 复习站</title>", "<title>信息检索 · 复习站</title>"),
    ("localStorage.getItem('cq-theme')", "localStorage.getItem('irq-theme')"),
    ("<h1>C语言 · 复习站</h1>", "<h1>信息检索 · 复习站</h1>"),
    ('<div class="sub">谭浩强《C程序设计（第六版）》· 第 1–9 章 · 章节精读 + 题库（单选 / 填空 / 程序填空 / 编程）</div>',
     '<div class="sub">《信息检索设计与应用》期末串讲 · 第 1–3、5 章 · 章节精读 + 题库（单选 / 多选 / 填空 / 简答 / 综合应用）</div>'),
    ('<p>按章浏览课件与教材的结构化知识点：本章关键词、各小节要点、语法与公式速查，先读懂章节再刷题。</p>',
     '<p>按章浏览串讲 PPT 的结构化知识点：本章关键词、各小节要点、速查表与格式模板，先读懂章节再刷题。</p>'),
    ('<p>考试题型：选择题 10 题 30 分 / 程序填空题 4 题 20 分 / 编程题 4 题 50 分，编程占一半分值。单选 / 填空 / 程序填空即时判分；编程先自己写代码，再对照参考答案自评「会做 / 不会」。错题、收藏、草稿和进度只存本机浏览器，不上传。</p>',
     '<p>考试题型：选择题 15×2=30 分 / 简答题 4×10=40 分 / 综合应用题 1×30=30 分（卷面 80% + 平时 20%）。单选 / 多选 / 填空即时判分；简答先自己列要点，综合应用先写检索式或方案，再对照参考答案自评「会做 / 不会」。错题、收藏、草稿和进度只存本机浏览器，不上传。</p>'),
    ('''            <option value="single">单选题</option>
            <option value="blank">填空题</option>
            <option value="program">程序填空</option>
            <option value="code">编程题</option>''',
     '''            <option value="single">单选题</option>
            <option value="multiple">多选题</option>
            <option value="blank">填空题</option>
            <option value="essay">简答题</option>
            <option value="code">综合应用题</option>'''),
    ('''                <option value="single">单选</option>
                <option value="blank">填空</option>
                <option value="program">程序填空</option>
                <option value="code">编程</option>''',
     '''                <option value="single">单选</option>
                <option value="multiple">多选</option>
                <option value="blank">填空</option>
                <option value="essay">简答</option>
                <option value="code">综合应用</option>'''),
    ('<p class="tiny-note" id="quiz-tip">「题量」只决定一次做多少题，题库是当前筛选下的全部题目。单选 / 填空即时判分；编程写完点「对照参考答案」自评。</p>',
     '<p class="tiny-note" id="quiz-tip">「题量」只决定一次做多少题，题库是当前筛选下的全部题目。单选 / 多选 / 填空即时判分；简答 / 综合应用写完点「对照参考答案」自评。</p>'),
    ('<p class="kbd-hint">快捷键：<kbd>1</kbd>–<kbd>4</kbd> 选项 · <kbd>Enter</kbd> 提交 · <kbd>0</kbd> 不会看答案 · <kbd>←</kbd>/<kbd>→</kbd> 上一题/下一题</p>',
     '<p class="kbd-hint">快捷键：<kbd>1</kbd>–<kbd>8</kbd> 选项 · <kbd>Enter</kbd> 提交 · <kbd>0</kbd> 不会看答案 · <kbd>←</kbd>/<kbd>→</kbd> 上一题/下一题</p>'),
    ('<p>按章整理的编程作业与课堂练习：先自己写一遍 C 程序，再展开参考答案对照——写不出来的地方就是复习重点。</p>',
     '<p>对应期末的简答题（4×10）与综合应用题（1×30，常分四问）：先自己写要点或检索式，再展开参考答案对照——写不出来的地方就是复习重点。</p>'),
    ('<span>数据源：C语言复习平台 data.js（依据谭浩强《C程序设计》第六版与课件第 1–9 章编写）</span>',
     '<span>数据源：《信息检索设计与应用》期末串讲 PPT（第 1–3、5 章）与课堂文字说明</span>'),
])

# cache-busting tag
p = os.path.join(ROOT, "index.html")
s = io.open(p, encoding="utf-8").read().replace("v=20261129a", "v=20261218a")
io.open(p, "w", encoding="utf-8", newline="\n").write(s)

patch("app.js", [
    ("/* C语言 · 复习站 —— 交互逻辑", "/* 信息检索 · 复习站 —— 交互逻辑"),
    ("""  var TYPE_LABEL = { single: '单选题', blank: '填空题', code: '编程题', essay: '问答题' };
  // 程序填空复用 blank 的判分，但显示成独立题型
  function typeLabel(q) {
    if (!q) return '题目';
    if (q.type === 'blank' && q.kind === 'program') return '程序填空';
    return TYPE_LABEL[q.type] || '题目';
  }""",
     """  var TYPE_LABEL = { single: '单选题', multiple: '多选题', blank: '填空题', essay: '简答题', code: '综合应用题' };
  function typeLabel(q) {
    if (!q) return '题目';
    return TYPE_LABEL[q.type] || '题目';
  }"""),
    ("'我在复习 C 语言程序设计课程，这道题我已经做过了。请像助教一样帮我把这道题讲透，别再替我重答一遍。'",
     "'我在复习信息检索（《信息检索设计与应用》）课程，这道题我已经做过了。请像助教一样帮我把这道题讲透，别再替我重答一遍。'"),
    ("'我在复习 C 语言程序设计课程，这道题还没动笔。请像助教一样点一下我思路，先别把答案直接给我。'",
     "'我在复习信息检索（《信息检索设计与应用》）课程，这道题还没动笔。请像助教一样点一下我思路，先别把答案直接给我。'"),
    ("""      app: 'c-quiz', kind: 'notes', version: 1,""",
     """      app: 'info-quiz', kind: 'notes', version: 1,"""),
    ("a.download = 'c-quiz-notes-' + stamp + '.json';", "a.download = 'info-quiz-notes-' + stamp + '.json';"),
    ("(q.type === 'code' ? '在这里写 C 代码，写完点「对照参考答案」自评' : '先自己列要点，再对照参考答案自评') +",
     "(q.type === 'code' ? '综合应用题：在这里写检索式 / 分析要点，写完点「对照参考答案」自评' : '简答题：先自己列要点，再对照参考答案自评') +"),
    ("'placeholder=\"' + (q.type === 'code' ? '/* 在这里写 C 代码… */' : '① … ② … ③ …') + '\">' +",
     "'placeholder=\"' + (q.type === 'code' ? '在这里写检索式或答题要点…' : '① … ② … ③ …') + '\">' +"),
    ("'<span class=\"big-tag\">' + (g.kind === 'qa' ? '简答/多选' : '编程题') + '</span>' +",
     "'<span class=\"big-tag\">' + (g.kind === 'qa' ? '简答题' : '综合应用题') + '</span>' +"),
    ("(g.kind === 'qa' ? '先写自己的要点，再对照参考答案…' : '先自己写 C 代码，再对照参考答案…') +",
     "(g.kind === 'qa' ? '先写自己的要点，再对照参考答案…' : '先写检索式或答题要点，再对照参考答案…') +"),
    ("""  /* ---------------- 考试大题（问答题 + 六个实验） ---------------- */""",
     """  /* ---------------- 考试大题（综合应用题 + 简答题专项） ---------------- */"""),
    ("""    var c = { single: 0, multiple: 0, blank: 0, code: 0, essay: 0 };
    var program = 0;
    BANK.forEach(function (q) {
      if (q.type === 'blank' && q.kind === 'program') { program++; return; }
      if (c[q.type] != null) c[q.type]++;
    });
    var note = byId('scope-note-text');
    if (note) {
      note.innerHTML = '题库共 <b>' + BANK.length + '</b> 道：单选 ' + c.single +
        ' · 填空 ' + c.blank + ' · 程序填空 ' + program + ' · 编程 ' + c.code +
        '（覆盖谭浩强《C程序设计》第 1–9 章）；单选 / 填空 / 程序填空即时判分，编程对照参考答案自评；「考试大题」按章整理编程作业。' +
        '<br><b>考试题型：</b>选择题 10 题 30 分 / 程序填空 4 题 20 分 / 编程题 4 题 50 分——编程占一半分值，是绝对重点。';
    }
    var tip = byId('quiz-tip');
    if (tip) {
      tip.textContent = '「题量」只决定一次做多少题，题库是当前筛选下的全部题目（共 ' + BANK.length +
        ' 道）。选 20/30/50/100 就是分组练，一组做完点「再来一组」接着刷没做过的。单选 / 填空 / 程序填空即时判分；' +
        '编程写完点「对照参考答案」，自己点「会做 / 不会」——点「不会」自动进错题本。';
    }""",
     """    var c = { single: 0, multiple: 0, blank: 0, essay: 0, code: 0 };
    BANK.forEach(function (q) { if (c[q.type] != null) c[q.type]++; });
    var note = byId('scope-note-text');
    if (note) {
      note.innerHTML = '题库共 <b>' + BANK.length + '</b> 道：单选 ' + c.single + ' · 多选 ' + c.multiple +
        ' · 填空 ' + c.blank + ' · 简答 ' + c.essay + ' · 综合应用 ' + c.code +
        '（6 章：文献类型与著录 / 检索式与策略 / CNKI·WOS·专利 / EndNote / 选题与综述）；' +
        '单选、多选、填空即时判分，简答与综合应用对照参考答案自评。' +
        '<br><b>考试题型：</b>选择题 15×2=30 分 / 简答题 4×10=40 分 / 综合应用题 1×30=30 分——综合应用常分四问、四问侧重不同。';
    }
    var tip = byId('quiz-tip');
    if (tip) {
      tip.textContent = '「题量」只决定一次做多少题，题库是当前筛选下的全部题目（共 ' + BANK.length +
        ' 道）。选 20/30/50/100 就是分组练，一组做完点「再来一组」接着刷没做过的。单选 / 多选 / 填空即时判分；' +
        '简答 / 综合应用写完点「对照参考答案」，自己点「会做 / 不会」——点「不会」自动进错题本。';
    }"""),
    ("var data = { app: 'c-quiz', version: 3, exportedAt: new Date().toISOString(), progress: progress, favs: favs,",
     "var data = { app: 'info-quiz', version: 3, exportedAt: new Date().toISOString(), progress: progress, favs: favs,"),
])

# localStorage 前缀隔离：cq- → irq-
p = os.path.join(ROOT, "app.js")
s = io.open(p, encoding="utf-8").read()
n = s.count("cq-")
s = s.replace("cq-", "irq-")
io.open(p, "w", encoding="utf-8", newline="\n").write(s)
print("replaced cq- → irq- :", n)
