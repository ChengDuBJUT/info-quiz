# 信息检索 · 复习站

> 建站缘由、数据来源与维护须知见 [项目始末.md](项目始末.md)。

《信息检索设计与应用》期末复习站：章节精读 + 刷题（单选 / 多选 / 填空 / 简答 / 综合应用）+ 考试大题（四问式综合应用 + 简答专项）。
纯静态、无后端；格式与交互沿用 [c-quiz](https://github.com/ChengDuBJUT/c-quiz) / [macro-quiz](https://github.com/ChengDuBJUT/macro-quiz) / [mysql-quiz](https://github.com/ChengDuBJUT/mysql-quiz)。

线上地址：<https://chengdubjut.github.io/info-quiz/>

## 数据来源

依据期末串讲 PPT《串讲(1).pptx》（135 页，含 EndNote 操作截图）与课堂文字说明整理：
文献类型与 ISBN/ISSN/DOI、GB/T 7714-2015 著录格式、检索式与算符、覆盖查全查准策略、
CNKI / WOS 字段与语法差异、专利与 IPC、EndNote 输出样式与 Word 联动、选题方法与文献综述。

## 内容规模

- **章节精读**：6 章、157 个知识点，每章含关键词、小节要点、速查表 / 格式模板（源数据为 `tools/source/ch01..ch06.json`）
- **刷题题库**：237 题 — 单选 127 / 多选 32 / 填空 44（即时判分）；简答 22 / 综合应用 12（先写要点或检索式，对照参考答案自评）
- **考试大题**：2 组 28 题 — 综合应用题（四问式）8 题 + 简答题专项 20 题
- **考试题型**：选择题 15×2=30 分 / 简答题 4×10=40 分 / 综合应用题 1×30=30 分

## 功能

- 章节 / 题型 / 范围 / 题量筛选，收藏、错题本、只练没做过的
- 单选、多选、填空即时判分；多选集合判分（少选/错选均判错）
- 选项乱序（正确答案字母随选项搬移，逐选项解析字母同步映射）、填空归一化
- 简答 / 综合应用先写作答草稿（自动本机保存），再对照参考答案自评「会做 / 不会」，不会自动进错题本
- 笔记、问 DeepSeek / 千问、不会看答案、上一题 / 下一题、学习统计、深色模式
- 快捷键 `1`–`8` 选项、`Enter` 提交、`0` 不会看答案、`←` / `→` 翻题
- 进度 / 收藏 / 笔记 / 草稿导出导入；localStorage 使用 `irq-` 独立前缀，与同域另外三个站互不干扰

## 本地运行与重建

```bash
python -m http.server 8899      # 打开 http://127.0.0.1:8899/index.html
python tools/build_ir.py        # tools/source/ch01..ch06.json + big.json → data/*.js
node tools/check_ir.js          # 浏览器验收，83 项
```

Python 环境：`E:/anaconda/envs/leaf_gcn/python.exe`。

## 文件结构

```
index.html / styles.css / app.js   站点模板（沿用 c-quiz，文案已本地化）
data/questions.js                  题库 window.PPT_QUESTIONS（237 题）
data/review.js                     章节精读 window.REVIEW_DATA（6 章）
data/bank_meta.js                  元信息 window.BANK_META
data/labs.js                       考试大题 window.EXAM_BIG（2 组 28 题）
tools/source/ch01..ch06.json       章节精读 + 题库源数据（人工整理，改这里）
tools/source/book.json             书名、考试题型、范围提示
tools/source/big.json              考试大题源数据
tools/build_ir.py                  源 JSON → data/*.js（支持全角括号等价变体）
tools/localize_ir.py               一次性模板文案本地化脚本（无需重跑）
tools/check_ir.js                  浏览器验收，83 项
tools/github_tunnel.py             GitHub 直连 reset 时的 CONNECT 隧道
```
