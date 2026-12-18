#!/usr/bin/env python3
"""把 tools/source/ch01..ch06.json 转成站点使用的四个数据文件。

映射原则（沿用信息检索复习站的数据契约，不改 app.js 交互结构）：
  PPT_QUESTIONS : 单选/多选/填空（即时判分） + 简答/综合应用（对照参考答案自评）
  REVIEW_DATA   : 章节 + 关键词 + 小节要点 + 速查表/代码块 + 易错提示
  BANK_META     : 题量、考试题型与来源说明
  EXAM_BIG      : 「考试大题」= 综合应用题（四问式）+ 简答题专项
"""
import itertools
import json
import os
import re
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data")
SRC = os.path.join(HERE, "source")

LETTERS = "ABCDEFGH"
TYPE_MAP = {
    "单选": "single", "single": "single",
    "多选": "multiple", "multiple": "multiple",
    "填空": "blank", "blank": "blank",
    "简答": "essay", "essay": "essay",
    "综合应用": "code", "code": "code",
}


def jdump(obj, indent=1):
    return json.dumps(obj, ensure_ascii=False, indent=indent)


def write_js(path, header, varname, obj):
    with open(path, "w", encoding="utf-8") as f:
        f.write("/* %s */\n" % header)
        f.write("window.%s = %s;\n" % (varname, jdump(obj)))
    print("  写出", os.path.basename(path), os.path.getsize(path), "bytes")


def blank_variants(text):
    """填空题的可接受答案组合。

    规则与 C 语言 / 宏观站一致：全角括号（…）是补充说明或别名，
    括号内外写哪个都算对；半角括号 (…) 属于表达式/语法本身，一律保留。
    """
    base = str(text or "").strip()
    parts = re.split(r"[；;]", base)
    per_part = []
    for p in parts:
        choices = [p]
        for m in re.finditer(r"（([^）]*)）", p):
            inner = m.group(1).strip()
            if not inner:
                continue
            without = (p[:m.start()] + p[m.end():]).strip()
            for alt in (without, inner):
                if alt and alt not in choices:
                    choices.append(alt)
        per_part.append(choices)
    variants = {"；".join(combo) for combo in itertools.product(*per_part)}
    return sorted(variants)


def opt_note_lines(notes, right_idx):
    """逐选项解析：正确项 ✓、其余 ✗，字母按题库原序输出（乱序由前端搬字母）。"""
    if not notes:
        return ""
    lines = []
    for i, note in enumerate(notes):
        note = str(note or "").strip()
        if not note:
            continue
        mark = "✓" if i in right_idx else "✗"
        lines.append(LETTERS[i] + ". " + mark + " " + note)
    return "\n".join(lines)


def build_questions(chapter):
    bank = []
    stats = Counter()
    for q in chapter.get("questions", []):
        qt = q.get("type", "单选")
        st = TYPE_MAP.get(qt, "essay")
        item = {
            "id": str(q["id"]),
            "chapter": chapter["id"],
            "chapterTitle": chapter["title"],
            "type": st,
            "level": str(q.get("level") or "基础"),
            "stem": str(q.get("stem") or "").strip(),
        }
        analysis = str(q.get("explain") or "").strip()
        notes = q.get("optNotes") or q.get("optExpl") or []
        ans = q.get("answer")

        if st in ("single", "multiple"):
            bodies = [str(o).strip() for o in (q.get("options") or [])]
            item["options"] = [LETTERS[i] + ". " + o for i, o in enumerate(bodies)]
            if st == "single":
                idx = ans if isinstance(ans, int) else 0
                if not (0 <= idx < len(bodies)):
                    idx = 0
                item["answer"] = LETTERS[idx]
                extra = opt_note_lines(notes, {idx})
            else:
                idxs = sorted({i for i in ans if isinstance(i, int) and 0 <= i < len(bodies)}) if isinstance(ans, list) else []
                item["answer"] = [LETTERS[i] for i in idxs]
                item["answerText"] = "、".join(
                    LETTERS[i] + ". " + bodies[i] for i in idxs
                )
                extra = opt_note_lines(notes, set(idxs))
            if extra:
                analysis = (analysis + "\n" + extra).strip()

        elif st == "blank":
            raw = ans
            if isinstance(raw, list):
                item["answerText"] = str(q.get("answerText") or " / ".join(str(x) for x in raw))
                acc = [str(x).strip() for x in raw if str(x).strip()]
            else:
                text = str(raw or "").strip()
                item["answerText"] = str(q.get("answerText") or text)
                acc = [text]
            accepts = set()
            for a in acc:
                for v in blank_variants(a):
                    if v:
                        accepts.add(v)
            item["answer"] = sorted(accepts) or [""]
        else:  # essay / code：自评
            item["answerText"] = str(ans or q.get("answerText") or "").strip()

        item["analysis"] = analysis
        bank.append(item)
        stats[st] += 1
    return bank, stats


def build_review_chapter(chapter, count):
    sections = []
    keywords = [str(k).strip() for k in (chapter.get("keywords") or []) if str(k).strip()]
    if keywords:
        sections.append({
            "id": str(chapter["id"]) + ".K", "title": "本章关键词",
            "summary": "先看关键词，带着这些概念去读下面的知识点。",
            "points": [], "tips": ["、".join(keywords)],
        })
    for i, sec in enumerate(chapter.get("sections") or [], 1):
        points = []
        tips = [str(t).strip() for t in (sec.get("tips") or []) if str(t).strip()]
        for p in sec.get("points") or []:
            term = str(p.get("t", "")).strip()
            if not term:
                continue
            desc = str(p.get("n", "")).strip()
            points.append({"term": term, "desc": desc})
            tip = str(p.get("tip", "")).strip()
            if tip:
                tips.append(term + " —— " + tip)
        out = {
            "id": str(sec.get("id") or (str(chapter["id"]) + "." + str(i))),
            "title": str(sec.get("title", "")).strip(),
            "points": points,
        }
        if sec.get("summary"):
            out["summary"] = str(sec["summary"]).strip()
        if sec.get("code"):
            out["code"] = [str(c) for c in sec["code"] if str(c).strip()]
        if tips:
            out["tips"] = tips
        sections.append(out)
    formulas = chapter.get("formulas") or []
    if formulas:
        sections.append({
            "id": str(chapter["id"]) + ".F", "title": "本章速查 / 模板",
            "summary": "考前默写这一块：字段代码、格式模板或判断口径。",
            "points": [], "code": [str(f) for f in formulas],
        })
    return {
        "chapter": chapter["id"],
        "title": chapter["title"],
        "short": chapter.get("short") or ("第%d章 %s" % (chapter["id"], chapter["title"])),
        "goals": [str(g) for g in (chapter.get("goals") or []) if str(g).strip()],
        "ideology": "",
        "sections": sections,
        "stars": chapter.get("stars", 3),
        "flow": "",
        "questionCount": count,
    }


def main():
    book = json.load(open(os.path.join(SRC, "book.json"), encoding="utf-8"))
    files = sorted(f for f in os.listdir(SRC) if re.match(r"ch\d+\.json$", f))
    chapters = [json.load(open(os.path.join(SRC, f), encoding="utf-8")) for f in files]

    all_q = []
    review = []
    stats = Counter()
    for c in chapters:
        bank, st = build_questions(c)
        all_q.extend(bank)
        stats.update(st)
        review.append(build_review_chapter(c, len(bank)))

    big = json.load(open(os.path.join(SRC, "big.json"), encoding="utf-8"))

    meta = {
        "title": book["title"],
        "subtitle": book["subtitle"],
        "examTips": [
            t.replace("{total}", str(len(all_q)))
             .replace("{single}", str(stats.get("single", 0)))
             .replace("{multiple}", str(stats.get("multiple", 0)))
             .replace("{blank}", str(stats.get("blank", 0)))
             .replace("{essay}", str(stats.get("essay", 0)))
             .replace("{code}", str(stats.get("code", 0)))
            for t in book.get("tips", [])
        ],
        "exam": book["exam"],
        "source": book["source"],
        "counts": dict(stats),
        "total": len(all_q),
    }

    header = "自动生成，请勿手改。来源 tools/source/*.json → python tools/build_ir.py"
    write_js(os.path.join(DATA, "questions.js"), header, "PPT_QUESTIONS", all_q)
    write_js(os.path.join(DATA, "review.js"), header, "REVIEW_DATA", review)
    write_js(os.path.join(DATA, "bank_meta.js"), header, "BANK_META", meta)
    write_js(os.path.join(DATA, "labs.js"), header, "EXAM_BIG", big)

    print("题库合计 %d 题：%s" % (len(all_q), dict(stats)))
    print("章节 %d 章 / 知识点 %d 个" % (
        len(review), sum(len(s.get("points", [])) for c in review for s in c["sections"])))
    print("考试大题 %d 组 / %d 题" % (
        len(big.get("groups", [])),
        sum(len(g.get("items", [])) for g in big.get("groups", []))))


if __name__ == "__main__":
    main()
