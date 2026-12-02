#!/usr/bin/env python3
"""Generates build/ribbon.html (Word for the web ribbon, tab by tab, in the live inventory's order) and
build/i18n_ribbon.json (en -> zh for every label / tooltip it emits)."""
import json, os, html
from icons import svg, I
H = os.path.dirname(os.path.abspath(__file__))
ZH = {}
def winK(t):
    for a, b in [("⌘⌥", "Ctrl+Alt+"), ("⌘⇧", "Ctrl+Shift+"), ("⌃⇧", "Ctrl+Shift+"), ("⌘", "Ctrl+"), ("⌥", "Alt+"), ("⇧", "Shift+"), ("⌃", "Ctrl+")]:
        t = t.replace(a, b)
    return t
def z(en, zh):
    if en and zh:
        ZH[en] = zh
        if winK(en) != en: ZH[winK(en)] = winK(zh)
    return en
E = lambda s: html.escape(s, quote=True)

def tip(name, key=None, desc=None):
    t = name + (f" ({key})" if key else "")
    return t + (". " + desc if desc else "")

def attrs(cmd=None, wm=None, id=None, extra=""):
    a = ""
    if id: a += f' id="{id}"'
    if cmd: a += f' data-cmd="{cmd}"'
    if wm: a += f' data-wm="{wm}"'
    return a + (" " + extra if extra else "")

def btn(kind, label, zh, ic, cmd=None, wm=None, id=None, key=None, tipzh=None, desc=None, desczh=None, tog=False, extra="", arrow=False):
    """kind: big | sm | ic"""
    z(label, zh)
    t = tip(label, key, desc)
    if tipzh is None: tipzh = zh + (f" ({key})" if key else "") + ("。" + desczh if desczh else "")
    z(t, tipzh)
    pressed = ' aria-pressed="false"' if tog else ""
    cls = {"big": "tb big", "sm": "tb sm", "ic": "ic"}[kind]
    ar = '<span class="chev">▾</span>' if arrow else ""
    lab = "" if kind == "ic" else f'<span class="lb">{E(label)}</span>'
    return f'<button class="{cls}{" tg" if tog else ""}"{attrs(cmd, wm, id, extra)} title="{E(t)}" aria-label="{E(label)}"{pressed}>{svg(ic)}{lab}{ar}</button>'

def split(kind, label, zh, ic, cmd=None, wm=None, id=None, key=None, more=None, desc=None, desczh=None, tog=False, mainextra=""):
    """split button: main part + ▾ (Show More Options)"""
    z(label, zh)
    more = more or (label + ": more options")
    z(more, (zh + "：更多选项"))
    main = btn(kind, label, zh, ic, cmd=cmd, id=id, key=key, desc=desc, desczh=desczh, tog=tog, extra=mainextra)
    return f'<span class="split{" big" if kind=="big" else ""}">{main}<button class="ic dd" data-wm="{wm}" title="{E(more)}" aria-label="{E(more)}">▾</button></span>'

def dd(kind, label, zh, ic, wm, id=None, key=None, desc=None, desczh=None):
    return btn(kind, label, zh, ic, wm=wm, id=id, key=key, desc=desc, desczh=desczh, arrow=True, extra='aria-haspopup="menu"')

def grp(name, zh, body, launcher=None, cls=""):
    z(name, zh)
    la = ""
    if launcher:
        lt, lz, lcmd = launcher
        z(lt, lz)
        la = f'<button class="launch" data-cmd="{lcmd}" title="{E(lt)}" aria-label="{E(lt)}"><svg viewBox="0 0 10 10" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.1"><path d="M1.5 1.5h7v7"/><path d="M8.5 8.5L4 4M8.5 5.5v3h-3"/></svg></button>'
    return f'<div class="grp {cls}" data-g="{E(name)}"><div class="gr">{body}</div><div class="gl">{E(name)}</div>{la}</div>'

col = lambda *x: '<div class="col">' + "".join(x) + "</div>"
row2 = lambda a, b: f'<div class="gr2"><div class="row">{a}</div><div class="row">{b}</div></div>'

def color_split(id_apply, label, zh, ic, wm, sw, key=None):
    z(label, zh); z(label + ": more options", zh + "：更多选项")
    t = tip(label, key); z(t, zh + (f" ({key})" if key else ""))
    return (f'<span class="split"><button class="ic" id="{id_apply}" title="{E(t)}" aria-label="{E(label)}">{svg(ic).replace("class=\"ac sw\"", f"class=\"ac sw\" style=\"fill:{sw};stroke:{sw}\"")}</button>'
            f'<button class="ic dd" data-wm="{wm}" title="{E(label)}: more options" aria-label="{E(label)}: more options">▾</button></span>')

def spin(id, label, zh, unit_title, unit_zh, step, mn, mx):
    z(label, zh); z(unit_title, unit_zh)
    return f'<label class="wspin"><span>{E(label)}</span><input type="number" id="{id}" step="{step}" min="{mn}" max="{mx}" title="{E(unit_title)}"></label>'

T = {}  # tab -> html

# ===================== Home =====================
h = []
h.append(grp("Undo", "撤消", col(btn("ic", "Undo", "撤消", "undo", cmd="undo", key="⌘Z"), btn("ic", "Redo", "恢复", "redo", cmd="redo", id="redoBtn", key="⌘Y")), cls="undo"))
h.append(grp("Clipboard", "剪贴板",
  split("big", "Paste", "粘贴", "paste", cmd="paste", wm="paste", key="⌘V", more="Paste: Show More Options") +
  col(btn("sm", "Cut", "剪切", "cut", cmd="cut", key="⌘X"), btn("sm", "Copy", "复制", "copy", cmd="copy", key="⌘C"),
      btn("sm", "Format Painter", "格式刷", "painter", id="painterBtn", key="⌘⌥C", tog=True))))
z("Paste: Show More Options", "粘贴：显示更多选项")
z("Font Name", "字体名称"); z("Font Size", "字号")
font_r1 = ('<select id="fontSel" title="Font Name" aria-label="Font Name"></select><select id="sizeSel" title="Font Size" aria-label="Font Size"></select>' +
  btn("ic", "Grow Font Size", "增加字号", "grow", cmd="growFont", key="⌘⇧>") + btn("ic", "Shrink Font Size", "缩小字号", "shrink", cmd="shrinkFont", key="⌘⇧<") +
  btn("ic", "Clear Formatting", "清除格式", "clearfmt", cmd="removeFormat", key="⌘Space"))
def glyph_btn(t, zt, glyph, cmd, key, style=""):
    z(t, zt); tt = tip(t, key); z(tt, zt + (f" ({key})" if key else ""))
    return f'<button class="ic tg" data-cmd="{cmd}" title="{E(tt)}" aria-label="{E(t)}" aria-pressed="false"><span class="gl2" style="{style}">{glyph}</span></button>'
font_r2 = (glyph_btn("Bold", "加粗", "<b>B</b>", "bold", "⌘B") + glyph_btn("Italic", "倾斜", '<i style="font-family:Georgia,serif">I</i>', "italic", "⌘I") +
  glyph_btn("Underline", "下划线", "<u>U</u>", "underline", "⌘U") + glyph_btn("Strikethrough", "删除线", "<s>ab</s>", "strikeThrough", "⌘⇧X") +
  glyph_btn("Subscript", "下标", "x<sub>2</sub>", "subscript", "⌘=", "font-size:12px") + glyph_btn("Superscript", "上标", "x<sup>2</sup>", "superscript", "⌘⇧+", "font-size:12px") +
  dd("ic", "Change Case", "更改大小写", "case", "case", key="⇧F3") +
  color_split("hlApply", "Text Highlight Color", "文本突出显示颜色", "hl", "hl", "#ffff00") +
  color_split("fcApply", "Font Color", "字体颜色", "fc", "fc", "#c00000"))
h.append(grp("Font", "字体", row2(font_r1, font_r2), cls="font"))
para_r1 = (split("ic", "Bullets", "项目符号", "bullets", cmd="insertUnorderedList", wm="bullets", key="⌘.") +
  split("ic", "Numbering", "编号", "numbering", cmd="insertOrderedList", wm="numbering", key="⌘/") +
  dd("ic", "Multi-Level List", "多级列表", "multilevel", "multilevel") +
  btn("ic", "Checklist", "清单", "checklist", cmd="checklist", tog=True) +
  btn("ic", "Decrease Indent", "减少缩进量", "outdent", cmd="outdent", key="⌘⇧M") + btn("ic", "Increase Indent", "增加缩进量", "indent", cmd="indent", key="⌃⇧M") +
  btn("ic", "Left-to-Right Text Direction", "从左到右文字方向", "ltr", cmd="dirLtr", tog=True) + btn("ic", "Right-to-Left Text Direction", "从右到左文字方向", "rtl", cmd="dirRtl", tog=True) +
  btn("ic", "Show/Hide ¶", "显示/隐藏 ¶", "pilcrow", cmd="showMarks", id="marksBtn", key="⌘8", tog=True))
para_r2 = (btn("ic", "Align Left", "左对齐", "al", cmd="justifyLeft", key="⌘L", tog=True) + btn("ic", "Align Center", "居中对齐", "ac", cmd="justifyCenter", key="⌘E", tog=True) +
  btn("ic", "Align Right", "右对齐", "ar", cmd="justifyRight", key="⌘R", tog=True) + btn("ic", "Justify", "两端对齐", "aj", cmd="justifyFull", key="⌘J", tog=True) +
  dd("ic", "Line Spacing", "行距", "spacing", "spacing") + dd("ic", "Special Indent", "特殊缩进", "special", "special") +
  split("ic", "Border Options", "边框选项", "borders", cmd="w4border", wm="borders", id="bordApply") +
  color_split("shApply", "Paragraph Shading", "段落阴影", "shading", "shade", "#d9e2f3"))
h.append(grp("Paragraph", "段落", row2(para_r1, para_r2), launcher=("Paragraph Options", "段落选项", "paraDlg"), cls="para"))
z("Headings and Other Styles", "标题和其他样式")
h.append(grp("Styles", "样式", '<div class="sgal" id="styleGal">'
  '<button data-sty="p" title="Normal"><span class="sn">Normal</span><span class="sf" data-no-i18n>Aptos, 11</span></button>'
  '<button data-sty="nospace" title="No Spacing"><span class="sn">No Spacing</span><span class="sf" data-no-i18n>Aptos, 11</span></button>'
  '<button data-sty="h1" title="Heading 1"><span class="sn" style="color:var(--h1c);font-size:16px">Heading 1</span><span class="sf" data-no-i18n>Aptos Display, 20</span></button></div>'
  '<button class="sgmore" data-wm="styles" title="Headings and Other Styles" aria-label="Headings and Other Styles">▾</button>'
  '<select id="styleSel" class="vh" tabindex="-1" aria-hidden="true"><option value="p">Normal</option><option value="title">Title</option><option value="subtitle">Subtitle</option><option value="h1">Heading 1</option><option value="h2">Heading 2</option><option value="h3">Heading 3</option><option value="h4">Heading 4</option><option value="h5">Heading 5</option><option value="h6">Heading 6</option><option value="blockquote">Quote</option><option value="pre">Code</option></select>',
  launcher=("Style Options", "样式选项", "w4stylesPane"), cls="styles"))
h.append(grp("Editing", "编辑", col(btn("sm", "Find", "查找", "find", id="findBtn", key="⌘F"), btn("sm", "Replace", "替换", "replace", cmd="replace", key="⌃H"), dd("sm", "Select", "选择", "select", "select"))))
z("Dictate: type with your voice", "听写：用语音输入")
h.append(grp("Voice", "语音", '<button class="tb big" id="dictBtn" title="Dictate: type with your voice" aria-label="Dictate">' + svg("mic") + '<span class="lb lbl">Dictate</span></button>', cls="voice"))
h.append(grp("Proofing", "校对", btn("big", "Editor", "编辑器", "editor", cmd="w4editor", desc="Check spelling, grammar and clarity with Claude", desczh="用 Claude 检查拼写、语法和表达"), cls="ai-grp"))
h.append(grp("Claude", "Claude", btn("big", "Claude", "Claude", "claude", cmd="w4copilot", key="⌘⇧Y", desc="Open Claude beside the document: ask, draft, rewrite or change anything", desczh="在文档旁打开 Claude：提问、起草、改写或修改任何内容"), cls="ai-grp copilot"))
T["home"] = h

# ===================== Insert =====================
n = []
n.append(grp("Pages", "页面", btn("big", "Page Break", "分页符", "pagebreak", cmd="pagebreak", key="⌘Enter")))
n.append(grp("Tables", "表格", dd("big", "Table", "表格", "table", "table", id="tableBtn")))
n.append(grp("Illustrations", "插图", dd("big", "Picture", "图片", "picture", "picture", id="imgBtn") + btn("big", "Drawing", "绘图", "drawing", cmd="w4drawing")))
n.append(grp("Links", "链接", split("big", "Link", "链接", "link", cmd="link", wm="link", key="⌘K")))
n.append(grp("Table of Contents", "目录", btn("big", "Table of Contents", "目录", "toc", cmd="w4toc")))
n.append(grp("Bookmarks", "书签", dd("big", "Bookmarks", "书签", "bookmark", "bookmarks")))
n.append(grp("Comments", "批注", btn("big", "New Comment", "新建批注", "newcomment", cmd="comment", key="⌘⌥M")))
n.append(grp("Header & Footer", "页眉和页脚", btn("big", "Header & Footer", "页眉和页脚", "hf", cmd="w4hf", tog=True) + dd("big", "Page Numbers", "页码", "pagenum", "pagenum")))
n.append(grp("Symbols", "符号", btn("big", "Equation", "公式", "equation", cmd="w4equation", key="⌥=", tog=True) + dd("big", "Symbol", "符号", "symbol", "symbol")))
n.append(grp("Emojis", "表情符号", dd("big", "Emoji", "表情符号", "emoji", "emoji")))
T["insert"] = n

# ===================== Layout =====================
l = []
l.append(grp("Page Setup", "页面设置", dd("big", "Margins", "页边距", "margins", "margins") + dd("big", "Orientation", "方向", "orient", "orient") +
  dd("big", "Size", "大小", "size", "size") + dd("big", "Columns", "列", "columns", "columns") + dd("big", "Breaks", "分隔符", "breaks", "breaks") + dd("big", "Line Numbers", "行号", "linenum", "linenum")))
z("Indent", "缩进"); z("Spacing", "间距")
l.append(grp("Paragraph", "段落", '<div class="lgrid"><span class="lh">Indent</span><span class="lh">Spacing</span>' +
  spin("indL", "Left:", "左:", "Indent Left", "左缩进", "0.1", "0", "6") + spin("spB", "Before:", "段前:", "Spacing Before", "段前间距", "6", "0", "144") +
  spin("indR", "Right:", "右:", "Indent Right", "右缩进", "0.1", "0", "6") + spin("spA", "After:", "段后:", "Spacing After", "段后间距", "6", "0", "144") + "</div>",
  launcher=("Paragraph Options", "段落选项", "paraDlg")))
l.append(grp("Page Background", "页面背景", dd("big", "Page Borders", "页面边框", "pageborders", "pgborders") + dd("big", "Page Color", "页面颜色", "pagecolor", "pagecolor")))
T["layout"] = l

# ===================== References =====================
r = []
r.append(grp("Table of Contents", "目录", btn("big", "Insert Table of Contents", "插入目录", "toc", cmd="w4toc") +
  col(btn("sm", "Update Table of Contents", "更新目录", "update", cmd="tocUpdate"), btn("sm", "Remove Table of Contents", "删除目录", "remove", cmd="tocRemove"))))
r.append(grp("Footnotes", "脚注", btn("big", "Insert Footnote", "插入脚注", "footnote", cmd="footnote", key="⌘⌥F") +
  col(btn("sm", "Insert Endnote", "插入尾注", "endnote", cmd="w4endnote", key="⌘⌥E"), btn("sm", "Show Footnotes", "显示脚注", "shownotes", cmd="w4showFn", id="fnShowBtn", tog=True),
      btn("sm", "Show Endnotes", "显示尾注", "shownotes", cmd="w4showEn", tog=True))))
r.append(grp("Citation & Bibliography", "引文与书目", dd("big", "Citations", "引文", "citation", "citations", desc="Insert citations and a bibliography with Claude", desczh="用 Claude 插入引文和书目"), cls="ai-grp"))
T["refs"] = r

# ===================== Review =====================
v = []
v.append(grp("Proofing", "校对", split("big", "Editor", "编辑器", "editor", cmd="w4editor", wm="editorMenu") +
  split("big", "Spelling & Grammar", "拼写和语法", "spell", cmd="w4spell", wm="spellMenu", key="F7") +
  split("big", "Word Count", "字数统计", "wordcount", cmd="wordcount", wm="wcMenu", key="⌘⇧G")))
z("Read Aloud from the cursor", "从光标处开始朗读"); z("Read aloud", "朗读"); z("Stop reading", "停止朗读")
v.append(grp("Speech", "语音", '<button class="tb big" id="readBtn" title="Read Aloud from the cursor" aria-label="Read Aloud">' + svg("readaloud") + '<span class="lb" id="readLbl">Read aloud</span></button>', cls="speech"))
v.append(grp("Accessibility", "辅助功能", btn("big", "Check Accessibility", "检查辅助功能", "a11y", cmd="w4a11y", tog=True)))
v.append(grp("Translate", "翻译", split("big", "Translate", "翻译", "translate", cmd="w4translate", wm="translate", desc="Translate with Claude", desczh="用 Claude 翻译"), cls="ai-grp"))
v.append(grp("Comments", "批注", btn("big", "New Comment", "新建批注", "newcomment", cmd="comment", key="⌘⌥M") +
  btn("big", "Previous Comment", "上一条批注", "prev", cmd="prevComment") + btn("big", "Next Comment", "下一条批注", "next", cmd="nextComment") +
  split("big", "Delete", "删除", "delete", cmd="w4delComment", wm="cmtdel") +
  btn("big", "Show Comments", "显示批注", "showcomments", cmd="w4showComments", tog=True)))
z("Markup view:", "标记视图:"); z("Track Changes:", "修订:")
v.append(grp("Markup", "标记", '<div class="combo"><span class="cl">Markup view:</span>' + btn("sm", "All Markup", "所有标记", "markup", wm="markup", id="markupBtn", arrow=True) + "</div>"))
v.append(grp("Tracking", "修订", '<div class="col"><div class="combo"><span class="cl">Track Changes:</span>' + btn("sm", "Off", "关闭", "track", wm="track", id="trackBtn", arrow=True, key="⌘⇧E") + "</div></div>" +
  split("big", "Accept", "接受", "accept", cmd="w4acceptNext", wm="accept") + split("big", "Reject", "拒绝", "reject", cmd="w4rejectNext", wm="reject") +
  btn("big", "Previous", "上一条", "prev", cmd="prevChange") + btn("big", "Next", "下一条", "next", cmd="nextChange")))
T["review"] = v

# ===================== View =====================
w = []
w.append(grp("Document Views", "文档视图", btn("big", "Separate Pages", "单独的页面", "seppages", cmd="sepPages", id="sepPages", tog=True) +
  btn("big", "Reading View", "阅读视图", "reading", cmd="readingView") + btn("big", "Immersive Reader", "沉浸式阅读器", "immersive", cmd="immersive")))
w.append(grp("Zoom", "缩放", '<div class="combo"><span class="cl">Zoom:</span>' + btn("sm", "100%", "100%", "zoom", wm="zoom", id="zoomCombo", arrow=True) + "</div>" +
  btn("big", "Zoom to 100%", "缩放至 100%", "zoom100", cmd="zoom100", key="⌘0")))
z("Zoom:", "缩放:")
w.append(grp("Show", "显示", btn("big", "Ruler", "标尺", "ruler", cmd="ruler", id="rulerBtn", tog=True) + btn("big", "View Navigation Pane", "导航", "navpane", cmd="w4nav", id="navBtn", tog=True) +
  btn("big", "Header & Footer", "页眉和页脚", "hf", cmd="showHf", id="hfShowBtn", tog=True) + btn("big", "Footnotes", "脚注", "shownotes", cmd="w4showFn", id="fnShowBtn2", tog=True) + btn("big", "Endnotes", "尾注", "endnote", cmd="w4showEn", tog=True)))
w.append(grp("Dark Mode", "深色模式", btn("big", "Dark Mode", "深色模式", "dark", cmd="darkMode", id="darkBtn", tog=True) +
  btn("big", "Switch Background", "切换背景", "switchbg", cmd="switchBg", id="bgBtn")))
T["view"] = w

# ===================== Help =====================
T["help"] = [grp("Help", "帮助", btn("big", "Help", "帮助", "help", cmd="helpDlg", key="F1") + btn("big", "Keyboard Shortcuts", "键盘快捷方式", "keys", cmd="keysDlg") + btn("big", "Accessibility", "辅助功能", "a11yhelp", cmd="w4a11yHelp", desc="How to use Word AI Alt with the keyboard and a screen reader", desczh="如何用键盘和读屏软件使用 Word AI 替代") + btn("big", "What's New", "新增功能", "whatsnew", cmd="whatsNew"))]

# ===================== Table Design (contextual) =====================
TS = [("grid-light", "Table Grid Light", "网格型浅色"), ("plain1", "Plain Table 1", "无格式表格 1"), ("plain2", "Plain Table 2", "无格式表格 2"), ("plain3", "Plain Table 3", "无格式表格 3"),
      ("plain4", "Plain Table 4", "无格式表格 4"), ("plain5", "Plain Table 5", "无格式表格 5"), ("grid", "Table Grid", "网格型")]
gal = '<div class="tsgal" id="tsGal">' + "".join(f'<button data-ts="{k}" title="{E(z(t, zt))}"><i class="tsp ts-{k}"><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b></i></button>' for k, t, zt in TS) + "</div>"
z("More Table Styles", "更多表格样式")
opts = "".join(f'<label class="chk"><input type="checkbox" data-tso="{k}"><span>{E(z(t, zt))}</span></label>' for k, t, zt in
  [("header", "Header Row", "标题行"), ("total", "Total Row", "汇总行"), ("banded", "Banded Rows", "镶边行"), ("first", "First Column", "第一列"), ("last", "Last Column", "最后一列"), ("bandedc", "Banded Columns", "镶边列")])
d = []
d.append(grp("Table Styles", "表格样式", gal + '<button class="sgmore" data-wm="tstyles" title="More Table Styles" aria-label="More Table Styles">▾</button>' +
  dd("big", "Table Color", "表格颜色", "tcolor", "tcolor") + f'<div class="tso">{opts}</div>'))
d.append(grp("Borders & Shading", "边框和底纹", dd("big", "Table Borders", "表格边框", "tborders", "tborders") + color_split("csApply", "Cell Shading", "单元格底纹", "cshade", "cshade", "#dfe6f7")))
T["tdesign"] = d

# ===================== Table Layout (contextual) =====================
ALN = [("tl", "Align Top Left", "靠上左对齐"), ("tc", "Align Top Center", "靠上居中"), ("tr", "Align Top Right", "靠上右对齐"), ("cl", "Align Center Left", "居中左对齐"), ("cc", "Align Center", "居中对齐"),
       ("cr", "Align Center Right", "居中右对齐"), ("bl", "Align Bottom Left", "靠下左对齐"), ("bc", "Align Bottom Center", "靠下居中"), ("br", "Align Bottom Right", "靠下右对齐")]
def alnicon(k):
    y = {"t": 5, "c": 9, "b": 13}[k[0]]; x0 = {"l": 5, "c": 7, "r": 9}[k[1]]
    return f'<svg class="i20" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><rect x="3" y="3" width="14" height="14" rx="1"/><path class="ac" d="M{x0} {y}h6M{x0} {y+2.5}h6"/></svg>'
aln = '<div class="alng">' + "".join(f'<button class="ic tg" data-w4al="{k}" title="{E(z(t, zt))}" aria-label="{E(t)}" aria-pressed="false">{alnicon(k)}</button>' for k, t, zt in ALN) + "</div>"
tl = []
tl.append(grp("Rows & Columns", "行和列", dd("big", "Select", "选择", "tselect", "tselect") + dd("big", "Delete", "删除", "tdelete", "tdelete") + dd("big", "Insert", "插入", "tinsert", "tinsert")))
tl.append(grp("Merge", "合并", btn("big", "Merge", "合并", "merge", cmd="w4merge", desc="Merge Cells", desczh="合并单元格") + btn("big", "Split", "拆分", "split", cmd="w4split")))
z("Height:", "高度:"); z("Width:", "宽度:")
tl.append(grp("Cell Size", "单元格大小", '<div class="col">' + spin("cellH", "Height:", "高度:", "Table Row Height", "表格行高", "0.05", "0", "22") + spin("cellW", "Width:", "宽度:", "Table Column Width", "表格列宽", "0.1", "0.1", "22") + "</div>" +
  col(btn("sm", "Distribute Rows", "分布行", "distrows", cmd="w4distRows"), btn("sm", "Distribute Columns", "分布列", "distcols", cmd="w4distCols"))))
tl.append(grp("Align", "对齐方式", aln))
tl.append(grp("Data", "数据", col(btn("sm", "Sort Ascending", "升序排序", "sortaz", cmd="w4sortAsc"), btn("sm", "Sort Descending", "降序排序", "sortza", cmd="w4sortDesc")) +
  col(btn("sm", "Pin Rows", "固定行", "pin", cmd="w4pinRows"), btn("sm", "Unpin Rows", "取消固定行", "unpin", cmd="w4unpinRows"))))
tl.append(grp("Table", "表", btn("big", "Edit Table Alt Text", "编辑表格替换文字", "alttext", cmd="w4tableAlt")))
T["tlayout"] = tl

# ===================== Header & Footer (contextual) =====================
hf = []
hf.append(grp("Page Numbers", "页码", dd("big", "Page Numbers", "页码", "pagenum", "pagenum")))
hf.append(grp("Navigate", "导航", btn("big", "Go to Header", "转到页眉", "goheader", cmd="w4goHeader") + btn("big", "Go to Footer", "转到页脚", "gofooter", cmd="w4goFooter") +
  col(btn("sm", "Previous", "上一页", "prev", cmd="w4hfPrev"), btn("sm", "Next", "下一页", "next", cmd="w4hfNext"))))
hf.append(grp("Options", "选项", '<div class="col">' + "".join(f'<label class="chk"><input type="checkbox" id="{i}"><span>{E(z(t, zt))}</span></label>' for i, t, zt in
  [("hfDiffFirst", "Different First Page", "首页不同"), ("hfDiffOdd", "Different Odd & Even Pages", "奇偶页不同")]) + "</div>"))
hf.append(grp("Remove", "删除", col(btn("sm", "Remove Headers", "删除页眉", "rmheader", cmd="w4rmHeaders"), btn("sm", "Remove Footers", "删除页脚", "rmfooter", cmd="w4rmFooters"))))
hf.append(grp("Close", "关闭", btn("big", "Close Preview", "关闭预览", "close", cmd="w4hfClose")))
T["hftab"] = hf

# ===================== Picture (contextual; built from Microsoft's help pages, not seen live) =====================
PS = [("none", "No Style", "无样式"), ("frame", "Simple Frame, White", "简单框架，白色"), ("shadow", "Drop Shadow Rectangle", "居中矩形阴影"), ("rounded", "Rounded Diagonal Corner, White", "圆形对角，白色"),
      ("soft", "Soft Edge Rectangle", "柔化边缘矩形"), ("oval", "Soft Edge Oval", "柔化边缘椭圆")]
pgal = '<div class="psgal">' + "".join(f'<button data-ps="{k}" title="{E(z(t, zt))}"><i class="psp ps-{k}"></i></button>' for k, t, zt in PS) + "</div>"
pi = []
pi.append(grp("Picture Styles", "图片样式", pgal + dd("big", "Picture Effects", "图片效果", "peffects", "peffects")))
pi.append(grp("Accessibility", "辅助功能", btn("big", "Alt Text", "替换文字", "alttext", cmd="w4altText")))
pi.append(grp("Arrange", "排列", dd("big", "Wrap Text", "环绕文字", "wrap", "wrap") + dd("big", "Position", "位置", "position", "position")))
z("Lock Aspect Ratio", "锁定纵横比")
pi.append(grp("Size", "大小", '<div class="col">' + spin("picH", "Height:", "高度:", "Picture Height", "图片高度", "0.1", "0.1", "22") + spin("picW", "Width:", "宽度:", "Picture Width", "图片宽度", "0.1", "0.1", "22") +
  '<label class="chk"><input type="checkbox" id="picLock" checked><span>Lock Aspect Ratio</span></label></div>' + btn("big", "Crop", "裁剪", "crop", cmd="w4crop") + btn("big", "Reset Picture", "重设图片", "reset", cmd="w4resetPic")))
T["picture"] = pi

out = ['  <div class="ribwrap" id="ribwrap"><div class="ribbon" id="ribbon">']
for k, groups in T.items():
    out.append(f'   <div class="rg" data-rg="{k}"{"" if k=="home" else " hidden"}>' + "".join(groups) + "</div>")
z("Ribbon Display Options", "功能区显示选项")
out.append('  </div><button class="ic" id="ribbonOpt" title="Ribbon Display Options" aria-label="Ribbon Display Options"><svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg></button></div>\n')
out.append('  <div id="legacyHold" hidden aria-hidden="true"><button id="aiRibbon" tabindex="-1"></button><button id="draftBtn" tabindex="-1"></button><input type="color" id="fc" value="#c00000" tabindex="-1"><span id="fcSw"></span><span id="glPages"></span><input type="color" id="hc" value="#ffff00" tabindex="-1"><span id="hcSw"></span><span id="markupLbl"></span><input type="color" id="shC" value="#d9e2f3" tabindex="-1"><span id="shSw"></span><button id="spellBtn" tabindex="-1"></button><span id="viewSeg"><button data-view="print"></button><button data-view="web"></button></span><span id="voiceGrp"></span><span id="trackIc">'+svg("track")+'</span><span id="markupIc">'+svg("markup")+'</span><span class="sf" data-no-i18n>Aptos Display, 16</span><select id="zoomSel"><option value="0.5">50%</option><option value="0.75">75%</option><option value="0.9">90%</option><option value="1" selected>100%</option><option value="1.2">120%</option><option value="1.5">150%</option><option value="1.75">175%</option><option value="2">200%</option><option value="fit">Fit</option></select></div>\n')
open(H + "/ribbon.html", "w").write("\n".join(out))
json.dump(ZH, open(H + "/i18n_ribbon.json", "w"), ensure_ascii=False, indent=0)
print("ribbon", sum(len(x) for x in out), "zh", len(ZH))
