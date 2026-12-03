# Word AI Alt: feature map against Word for the web

Target: **Word for the web** (word.cloud.microsoft, Microsoft 365, free personal account), observed live on 2026-11-30 (`bench/word/WORD_LIVE.md`, `WORD_INVENTORY.md`: 919 controls, en and zh-CN labels captured from Microsoft's own UI). Migration tier **B (files)**: `.docx` in and out.

**Split rule (owner, 2026-11-30):** 100% of Word for the web's layout minus networked features (REMOVED), plus a first-level button to chat with Claude about the open document. Many-users + frequent controls run as code; the other quadrants are executed by Claude behind the same control; what AI cannot do (continuous manipulation, pickers, exact file output, live modes) is code; features that were already hand-built stay hand-built. Nothing is shown disabled.

Implementations: **CODE** hand-built · **AI** a prepared Claude request through the page tools (`read_document`, `find_text`, `edit_document` with typed operations; one undo step, change summary computed from the page's own checks, progress with Stop, honest message when Claude is unavailable or claims a change it did not make; if Word opens a dialog with options, the same dialog comes first) · **LOCAL** the on-device equivalent in the same slot · **REMOVED** needs the network, a server or other people, so it is not in the interface at all (the row stays so the inventory is 100% covered).

Evidence codes: **D** on the default screen · **X** needs a menu, tab switch or expanding · **$** paid · **T** on a typical-task path (below) · **n/doc** used many times while making one document. Quadrants: **MF** many + frequent (CODE) · **MO** many + occasional · **FF** few + frequent · **FO** few + occasional.

## Typical tasks (evidence for the quadrants)

| # | Task | Walkthrough from launch to saved result |
|---|---|---|
| T1 | Write a letter or note | start page → Create blank document → type → Bold / Italic / Font Size / Font Color → Bullets / Numbering → Align → (autosaves) → title rename |
| T2 | Format a report | open .docx (Open from this device / drag) → Styles gallery (Heading 1, Heading 2, Normal) → Line Spacing → Insert › Table → Table Design style → Insert › Page Numbers → References › Table of Contents → Download a copy |
| T3 | Review someone's draft | open .docx → Review › Track Changes → edit → New Comment → Previous / Next → Accept / Reject → Download a copy |
| T4 | Fill a template | start page template chip → template → replace placeholders → Picture › This Device → Download as PDF |
| T5 | Find and fix | Find (⌘F) → Navigation pane → Replace (⌃H) → Replace All → Word Count |
| T6 | Page setup for printing | Layout › Margins / Orientation / Size → Insert › Header & Footer → Print |
| T7 | Write with AI | empty line → Draft with Claude → review → Keep it; select a paragraph → ✦ in the margin → Auto rewrite / Visualise as a table; Claude button on Home → chat |

## Owner rules applied that change Word's own behaviour
- **⌘⇧Y / Ctrl+Shift+Y opens the Claude chat** (owner decision 2026-12-02: every shortcut of the original keeps its meaning). **⌘J / Ctrl+J is Justify again**, as in Word. ⌘⇧Y is not in Word's shortcut list (web or desktop) and is the same key as in Excel AI Alt. ⌘K stays Insert Link, as in Word.
- **Title style in zh is 标题**, not Microsoft's mistranslation 游戏 (it would confuse). Units in zh: 厘米 / 字符 / 行, as Microsoft shows them.
- Help › Keyboard Shortcuts is 键盘快捷方式 in zh (Microsoft's zh build shows 辅助功能 in that slot).

## Counts

Inventory rows: **919** · CODE **729** · AI **80** · LOCAL **48** · REMOVED **61** · not possible here, owner decides **1** (Download as ODT) · missing **0**.
Quadrants: MF 81 · MO 306 · FF 0 · FO 532.

## Control inventory (one row per control of Word for the web, grouped as in the inventory)

### Start page (word.cloud.microsoft)

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Create blank document | 创建空白文档 | button | many | occasional | D, T, n/doc | MO | **CODE** | Start page: Create blank document opens the editor in the same window with an empty Normal paragraph (new file in the local library) (kept hand-built / filter) |
| 2 | Upload file | 上传文件 | button | many | frequent | D (start); net: OneDrive storage | MF | **LOCAL** | Upload file → **Open from this device** in the same slot: picker (.docx/.md/.txt/.html/.pdf), file goes into the local library |
| 3 | Jump back in card + Open in Word | 跳转回 / 在 Word 中打开 | card | many | frequent | D (start); net: OneDrive storage | MF | **LOCAL** | Jump back in: the last document opened on this computer, with Open button |
| 4 | Template filter chips: Suggested, Resumes, Invoices, Papers and reports, Flyers, Meeting notes, Letters | 建议 / 简历 / 发票 / 论文和报告 / 传单 / 会议笔记 / 信函 | chips | few | occasional | X (start); net: cloud content (fonts/templates/links) | FO | **LOCAL** | Template chips filter the bundled templates (Suggested, Resumes, Invoices, Papers and reports, Flyers, Meeting notes, Letters); our own template artwork and text |
| 5 | Search templates | 搜索模板 | search box | few | occasional | X (start); net: cloud content (fonts/templates/links) | FO | **LOCAL** | Search templates filters the bundled set by name |
| 6 | Template carousel (~20) with Previous/Next | 上一个 / 下一个 | carousel | few | occasional | X (start); net: cloud content (fonts/templates/links) | FO | **LOCAL** | Carousel of bundled templates with Previous / Next; first card is our 'Draft with Claude' quick-start (where Microsoft puts its Copilot quick-start) |
| 7 | My documents tabs: Recent / Favorites / Shared with me | 最近 / 收藏夹 / 与我共享的内容 | tabs | many | frequent | D (start); net: share links/permissions (server, other people) | MF | **LOCAL** | My documents tabs **Recent** · **Favorites** from the local library; *Shared with me* REMOVED (other people) |
| 8 | Filter by name or person | 按姓名或人员筛选 | text box | few | occasional | X (start); net: OneDrive storage | FO | **LOCAL** | Filter by name (people filter removed: one owner) |
| 9 | File table columns Name / Opened ▾ / Owner | 姓名 / 已打开 / 所有者 | table | few | occasional | X (start); net: OneDrive storage | FO | **LOCAL** | Columns Name · Opened ▾ (sortable) · Owner (local profile name) |
| 10 | Row: More actions … / Favorite ☆ | 更多操作 / 收藏 | buttons | few | occasional | X (start); net: OneDrive storage | FO | **LOCAL** | Row ☆ Favorite and … More actions (Open, Rename, Download a copy, Delete) on hover |
| 11 | Show all documents | 显示所有文档 | link | few | occasional | X (start); net: OneDrive storage | FO | **LOCAL** | Show all documents → full local library list |
| 12 | Install Microsoft 365 apps | 安装 Microsoft 365 应用版 | link | few | occasional | X (start); net: Microsoft online service / legal pages | FO | **LOCAL** | Install Microsoft 365 apps → **Install as app** in the same footer slot (only when Claude can install this app; otherwise the slot is empty because the app is already installed) |
| 13 | Give feedback | 提供反馈 | button | few | occasional | X (start) | FO | **REMOVED** | sends feedback to Microsoft's servers; no local equivalent |
| 14 | Settings gear / account | 设置 | button | many | occasional | X (start) | MO | **CODE** | Settings gear (theme, language, your name) and the local profile initials (kept hand-built / filter) |

### Title bar

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 15 | App launcher | 应用启动器 | button → dialog | many | occasional | D; net: account / Microsoft 365 portal | MO | **LOCAL** | App launcher (9 dots) keeps its slot: opens a panel with this app's Home (start page) and Create ▸ Document; the Microsoft app tiles and the search are REMOVED (rows below) |
| 16 | Word, click to open Word home page | Word，单击以打开 Word 主页 | link | many | occasional | D; net: account / Microsoft 365 portal | MO | **LOCAL** | App icon link opens our start page (Word home page equivalent) |
| 17 | File name (click to rename) | 文件名（单击重命名） | text box | many | frequent | D, T, n/doc | MF | **CODE** | click → inline rename, Enter commits, Esc cancels |
| 18 | Cloud save-status icon (Saving… / Last saved / Saved) | 已保存到 OneDrive 单击云图标以查看文件位置 | button → flyout | many | frequent | D, T, n/doc; net: OneDrive storage | MF | **LOCAL** | Save-status icon: Saving… / Saved on this device; flyout shows location 'This computer › Word AI Alt library' and Version History |
| 19 | Search for tools, help, and more (Option + Q) | 搜索工具、帮助等(选项 + Q) | search box | many | frequent | D, T, n/doc | MF | **CODE** | same box and Option+Q / Alt+Q: commands, styles, help, document text; anything else → '✦ Ask Claude to …' |
| 20 | Buy Microsoft 365 | 购买 Microsoft 365 | button (upsell) | few | occasional | $; net: upsell / paid (Microsoft 365) | FO | **REMOVED** | upsell for Microsoft 365 (paid); no slot kept (everything here is free) |
| 21 | Settings | 设置 | button → pane | many | occasional | D | MO | **CODE** | Settings pane on the right: Theme, Language, Your name; Microsoft's 'Update accessibility preferences' link REMOVED (account site) (kept hand-built / filter) |
| 22 | Account manager | 客户经理 | button → card | many | occasional | D; net: account / Microsoft 365 portal | MO | **LOCAL** | local profile: initials button → card with your name (used on comments and tracked changes); no sign-in, no sign out |

### Title bar/tab row > App launcher ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 23 | Find Microsoft 365 apps | 查找 Microsoft 365 应用 | text box | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | App launcher: Microsoft online apps/search (open web services in new tabs) |
| 24 | Copilot will be opened in new tab | Copilot（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | App launcher: Microsoft online apps/search (open web services in new tabs) |
| 25 | Outlook will be opened in new tab | Outlook（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | App launcher: Microsoft online apps/search (open web services in new tabs) |
| 26 | OneDrive will be opened in new tab | OneDrive（将在新标签页中打开） | button | few | occasional | X; net: online picture sources / OneDrive picker | FO | **REMOVED** | App launcher: Microsoft online apps/search (open web services in new tabs) |
| 27 | Clipchamp will be opened in new tab | Clipchamp（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | App launcher: Microsoft online apps/search (open web services in new tabs) |
| 28 | Designer will be opened in new tab | Designer（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | App launcher: Microsoft online apps/search (open web services in new tabs) |
| 29 | Word will be opened in new tab | Word（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **LOCAL** | launcher tile 'Word' → this app's start page |
| 30 | Excel will be opened in new tab | Excel（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | App launcher: Microsoft online apps/search (open web services in new tabs) |
| 31 | PowerPoint will be opened in new tab | PowerPoint（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | App launcher: Microsoft online apps/search (open web services in new tabs) |
| 32 | OneNote will be opened in new tab | OneNote（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | App launcher: Microsoft online apps/search (open web services in new tabs) |
| 33 | Forms will be opened in new tab | Forms（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | App launcher: Microsoft online apps/search (open web services in new tabs) |
| 34 | Calendar will be opened in new tab | 日历（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | App launcher: Microsoft online apps/search (open web services in new tabs) |
| 35 | To Do will be opened in new tab | To Do（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | App launcher: Microsoft online apps/search (open web services in new tabs) |
| 36 | Teams will be opened in new tab | Teams（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | App launcher: Microsoft online apps/search (open web services in new tabs) |
| 37 | More apps will be opened in new tab | 更多应用（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | App launcher: Microsoft online apps/search (open web services in new tabs) |
| 38 | Document will be opened in new tab | 文档（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **LOCAL** | launcher Create ▸ Document → new blank document |
| 39 | Workbook will be opened in new tab | 工作簿（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | creates Excel/PowerPoint/Forms files online |
| 40 | Presentation will be opened in new tab | 演示文稿（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | creates Excel/PowerPoint/Forms files online |
| 41 | Survey will be opened in new tab | 调查（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | creates Excel/PowerPoint/Forms files online |
| 42 | Create more will be opened in new tab | 创建更多（将在新标签页中打开） | button | few | occasional | X; net: account / Microsoft 365 portal | FO | **REMOVED** | creates Excel/PowerPoint/Forms files online |

### Title bar/tab row > Catch up ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 43 | Catch up | 跟进 | toggle | few | occasional | X; net: co-author activity feed (server) | FO | **REMOVED** | co-author activity feed (server, other people); the button and its pane are gone |
| 44 | Version History | 版本历史记录 | button | few | occasional | X; net: co-author activity feed (server) | FO | **REMOVED** | button inside the removed Catch up pane (local Version History stays in File) |

### Title bar/tab row > Comments ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 45 | Comments | 批注 | toggle | many | occasional | D, T, n/doc | MO | **CODE** | Comments pane toggle (comments are kept as a local feature: notes to self) |
| 46 | Close | 关闭 | button | few | occasional | X | FO | **CODE** | kept hand-built |
| 47 | New comment | 新建批注 | button | few | occasional | X | FO | **CODE** | kept hand-built |
| 48 | Filter | 筛选器 | dropdown | few | occasional | secondary chrome; disabled in the blank test doc; net: other people (comments by others / per-author tracking) | FO | **REMOVED** | filter by people / resolved threads from others; no other people here |

### Title bar/tab row > Mode Menu ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 49 | Editing Make any changes | 编辑 进行任何更改 | option (radio) | few | occasional | X | FO | **CODE** | Editing / Reviewing (track changes forced on, comments allowed) / Viewing (read-only); kept hand-built |
| 50 | Reviewing Add comments and suggest changes | 审阅 添加批注并建议更改 | option (radio) | few | occasional | X | FO | **CODE** | Editing / Reviewing (track changes forced on, comments allowed) / Viewing (read-only); kept hand-built |
| 51 | Viewing View the file, but make no changes | 查看 查看文件但不更改 | option (radio) | few | occasional | X | FO | **CODE** | Editing / Reviewing (track changes forced on, comments allowed) / Viewing (read-only); kept hand-built |
| 52 | Open in Desktop | 在桌面版中打开 | menu item | few | occasional | X; net: OneDrive storage | FO | **REMOVED** | Open in Desktop app (needs Microsoft's desktop Word + OneDrive) |

### Title bar/tab row > Search for tools, help, and more (Option + Q) ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 53 | Download a copy | 下载副本 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | suggested action in the search drop-down: saves the .docx through the downloads capability (kept hand-built / filter) |
| 54 | Download as PDF | 以 PDF 格式下载 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 55 | Select All | 全选 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 56 | Show matching text results | 请告诉我们你对搜索的看法 | menu item | few | occasional | X | FO | **CODE** | lists document text matches in the search drop-down (kept hand-built / filter) |
| 57 | Open Search Pane | 打开搜索窗格 | menu item | few | occasional | X | FO | **CODE** | opens the Navigation pane on its Find tab (kept hand-built / filter) |
| 58 | Tell us what you think about Search | 请告诉我们你对搜索的看法 | menu item | few | occasional | X; net: Microsoft online service / legal pages | FO | **REMOVED** | feedback to Microsoft's servers |

### Title bar/tab row > Settings ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 59 | Settings. Press tab to enter expanded region. | 设置。按 tab 键以输入展开的区域。 | button | few | occasional | X | FO | **CODE** | Settings pane (keyboard: Tab enters the pane) (kept hand-built / filter) |
| 60 | Update accessibility preferences | 更新辅助功能首选项 | link | few | occasional | X; net: Microsoft online service / legal pages | FO | **REMOVED** | opens the Microsoft account site |
| 61 | Close pane | 关闭窗格 | button | few | occasional | X | FO | **CODE** | pane ✕ button labelled Close pane (kept hand-built / filter) |

### Title bar/tab row > Share ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 62 | Share | 共享 | menu item | few | occasional | X; net: share links/permissions (server, other people) | FO | **LOCAL** | Share → local **Share a copy** dialog: Download a copy (.docx), Download as PDF, Copy contents to the clipboard |
| 63 | Copy Link to File | 复制指向文件的链接 | menu item | few | occasional | X; net: share links/permissions (server, other people) | FO | **REMOVED** | share links need a server |
| 64 | Manage Access | 管理访问权限 | menu item | few | occasional | X; net: share links/permissions (server, other people) | FO | **REMOVED** | permissions for other people |

### Tab row

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 65 | File | 文件 | button → menu | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 66 | Home | 开始 | tab | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 67 | Insert | 插入 | tab | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 68 | Layout | 布局 | tab | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 69 | References | 引用 | tab | many | occasional | D | MO | **CODE** | kept hand-built |
| 70 | Review | 审阅 | tab | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 71 | View | 视图 | tab | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 72 | Help | 帮助 | tab | many | occasional | D; net: online help content | MO | **LOCAL** | Help tab kept; its panes are our own local help text (no online content) |
| 73 | Table Design (contextual) | 表设计 | tab | many | occasional | D | MO | **CODE** | contextual tab, appears right of Help in blue while the cursor is in a table / in the header or footer (kept hand-built / filter) |
| 74 | Table Layout (contextual) | 表格布局 | tab | many | occasional | D | MO | **CODE** | contextual tab, appears right of Help in blue while the cursor is in a table / in the header or footer (kept hand-built / filter) |
| 75 | Header & Footer (contextual) | 页眉和页脚 | tab | many | occasional | D | MO | **CODE** | contextual tab, appears right of Help in blue while the cursor is in a table / in the header or footer (kept hand-built / filter) |
| 76 | Picture (contextual, not reached) | 图片 | tab | many | occasional | D | MO | **CODE** | Picture contextual tab, built from Microsoft's help pages (not seen live): flagged for QA (kept hand-built / filter) |

### Tab row (right) / ribbon edge

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 77 | Comments | 批注 | toggle → pane | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 78 | Catch up | 跟进 | toggle → pane | many | occasional | D; net: co-author activity feed (server) | MO | **REMOVED** | co-author activity feed (server) |
| 79 | Editing ▾ (mode menu) | 编辑 ▾ (模式菜单) | dropdown | many | occasional | D | MO | **CODE** | Editing ▾ mode menu (kept hand-built / filter) |
| 80 | Share ▾ | 共享 ▾ | split dropdown | many | occasional | D; net: share links/permissions (server, other people) | MO | **LOCAL** | Share ▾ (blue) → Share a copy (download / PDF / copy contents) |
| 81 | Ribbon Display Options | 功能区显示选项 | dropdown | many | occasional | D | MO | **CODE** | chevron at the ribbon's right end: Classic / Single Line, Always show / Show tabs only / Adjust automatically (kept hand-built / filter) |
| 82 | Navigation pane button (left edge) | 导航窗格 | button | many | occasional | D | MO | **CODE** | floating button at the left edge under the ribbon (kept hand-built / filter) |

### Ribbon > Home > Add-ins

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 83 | Add-ins | 加载项 | dropdown | many | occasional | D on Home; ≤ few/doc; net: Office Store add-ins (online) | MO | **REMOVED** | Office Store add-ins (online). The whole Add-ins group is gone; Claude covers 'do anything else' |

### Ribbon > Home > Add-ins ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 84 | Wikipedia Find and quote related information from Wikipedia. | Wikipedia（加载项） | menu item | many | occasional | D on Home; ≤ few/doc; net: Office Store add-ins (online) | MO | **REMOVED** | Office Store add-ins (online). The whole Add-ins group is gone; Claude covers 'do anything else' |
| 85 | FMath Editor Allow users to insert equations into documents. | FMath Editor（加载项） | menu item | many | occasional | D on Home; ≤ few/doc; net: Office Store add-ins (online) | MO | **REMOVED** | Office Store add-ins (online). The whole Add-ins group is gone; Claude covers 'do anything else' |
| 86 | More Add-ins | 更多加载项 | menu item | many | occasional | D on Home; ≤ few/doc; net: Office Store add-ins (online) | MO | **REMOVED** | Office Store add-ins (online). The whole Add-ins group is gone; Claude covers 'do anything else' |
| 87 | store add-in list (28 add-ins, each with Add + Terms) | 加载项列表 | list | many | occasional | D on Home; ≤ few/doc; net: Office Store add-ins (online) | MO | **REMOVED** | Office Store add-ins (online). The whole Add-ins group is gone; Claude covers 'do anything else' |

### Ribbon > Home > Border Options ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 88 | Outside Borders | 外侧框线 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | paragraph borders on the selected paragraphs (w:pBdr in .docx); kept hand-built |
| 89 | Bottom Border | 下框线 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | paragraph borders on the selected paragraphs (w:pBdr in .docx); kept hand-built |
| 90 | Top Border | 上框线 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | paragraph borders on the selected paragraphs (w:pBdr in .docx); kept hand-built |
| 91 | Left Border | 左框线 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | paragraph borders on the selected paragraphs (w:pBdr in .docx); kept hand-built |
| 92 | Right Border | 右框线 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | paragraph borders on the selected paragraphs (w:pBdr in .docx); kept hand-built |
| 93 | No Border | 无框线 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | paragraph borders on the selected paragraphs (w:pBdr in .docx); kept hand-built |
| 94 | All Borders | 所有框线 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | paragraph borders on the selected paragraphs (w:pBdr in .docx); kept hand-built |
| 95 | Inside Borders | 内部框线 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | paragraph borders on the selected paragraphs (w:pBdr in .docx); kept hand-built |
| 96 | Inside Horizontal Border | 内部横框线 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | paragraph borders on the selected paragraphs (w:pBdr in .docx); kept hand-built |
| 97 | Inside Vertical Border | 内部竖框线 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | paragraph borders on the selected paragraphs (w:pBdr in .docx); kept hand-built |
| 98 | Weight | 粗细 | submenu ▸ | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | fly-out picker (filter: choosing what you must see); applies to the borders of the selected paragraphs |
| 99 | Style | 样式 | submenu ▸ | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | fly-out picker (filter: choosing what you must see); applies to the borders of the selected paragraphs |
| 100 | Color | 颜色 | submenu ▸ | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | fly-out picker (filter: choosing what you must see); applies to the borders of the selected paragraphs |
| 101 | Color | 颜色 | button | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | fly-out picker (filter: choosing what you must see); applies to the borders of the selected paragraphs |
| 102 | Padding | 衬距 | submenu ▸ | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | fly-out picker (filter: choosing what you must see); applies to the borders of the selected paragraphs |

### Ribbon > Home > Bullets ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 103 | Bullet | 项目符号 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 104 | Hollow Bullet | 空心项目符号 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 105 | Small Black Square | 小号黑色方块 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 106 | Small White Square | 小号白色方块 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 107 | Star | 星星 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 108 | Right Arrow | 向右键 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 109 | Plus Sign | 加号 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 110 | Hyphen | 连字符 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 111 | Black Diamond | 实心菱形 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 112 | White Diamond | 空心菱形 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 113 | Black Diamond Minus White X | 实心菱形负号空心 X | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 114 | 3-D Top-Lighted Rightwards Equilateral Arrowhead | 三维上光向右等边箭头尖 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 115 | Smiling Face | 笑脸 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 116 | Frowning Face | 皱眉脸 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 117 | Check Mark | 复选标记 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 118 | Ballot Script X | 投票脚本 X | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 119 | Lower-Right Shadowed White Square | 带右下阴影空心方块 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |
| 120 | Define New Bullet | 定义新项目符号 | menu item | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Define New Bullet → Symbol dialog (font + character grid) (kept hand-built / filter) |
| 121 | None | 无 | menu item | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Bullet Library glyph picker (filter: picker); None removes the list |

### Ribbon > Home > Change Case ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 122 | Sentence case. | 句首字母大写。 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Change Case (kept hand-built, Shift+F3 cycles) |
| 123 | lower case | 小写 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Change Case (kept hand-built, Shift+F3 cycles) |
| 124 | UPPER CASE | 大写 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Change Case (kept hand-built, Shift+F3 cycles) |
| 125 | Capitalize Each Word | 每个单词首字母大写 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Change Case (kept hand-built, Shift+F3 cycles) |
| 126 | tOGGLE cASE | 切换大小写 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Change Case (kept hand-built, Shift+F3 cycles) |

### Ribbon > Home > Clipboard

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 127 | Paste | 粘贴 | split button | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 128 | Cut | 剪切 | button | many | frequent | D; on the typical write-format-share path; used many times per document; disabled in the blank test doc | MF | **CODE** |  |
| 129 | Copy | 复制 | button | many | frequent | D; on the typical write-format-share path; used many times per document; disabled in the blank test doc | MF | **CODE** |  |
| 130 | Format Painter | 格式刷 | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |

### Ribbon > Home > Dictate ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 131 | Dictate | 听写 | option (radio) | many | occasional | D on Home; ≤ few/doc; net: speech service (Azure) | MO | **LOCAL** | restored 2026-12-02: Home > Voice > Dictate, through the Claude app's dictation capability (shown only when the app grants it) |
| 132 | Transcribe | 誊写 | option (radio) | many | occasional | D on Home; ≤ few/doc; net: speech service (Azure) | MO | **LOCAL** | restored 2026-12-02: Home > Voice > Dictate, through the Claude app's dictation capability (shown only when the app grants it) |

### Ribbon > Home > Editing

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 133 | Find | 查找 | button | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 134 | Replace | 替换 | button | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 135 | Select | 选择 | dropdown | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |

### Ribbon > Home > Font

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 136 | Font Name | 字体名称 | combobox | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 137 | Font Size | 字号 | combobox | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 138 | Grow Font Size | 增加字号 | button | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 139 | Shrink Font Size | 缩小字号 | button | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 140 | Clear Formatting | 清除格式 | button | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 141 | Bold | 加粗 | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 142 | Italic | 倾斜 | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 143 | Underline | 下划线 | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 144 | Strikethrough | 删除线 | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 145 | Subscript | 下标 | toggle | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 146 | Superscript | 上标 | toggle | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 147 | Change Case | 更改大小写 | dropdown | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 148 | Text Highlight Color Yellow | 文本高亮颜色 黄色 | split button | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 149 | Font Color Red | 字体颜色 红色 | split button | many | frequent | D, T, n/doc | MF | **CODE** |  |

### Ribbon > Home > Font Color Red ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 150 | High-contrast only | 仅限高对比度 | checkbox | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | colour picker (filter) |
| 151 | Automatic | 自动 | menu item | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | colour picker (filter) |
| 152 | More Colors | 更多颜色 | menu item | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | colour picker (filter) |
| 153 | colour/swatch grid (70 swatches: theme colours 10×6 + standard 10, or highlight 15) | 颜色网格 | gallery | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | colour picker (filter) |

### Ribbon > Home > Font Name ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 154 | Theme font: Aptos Display (Headings) | 主题字体: Aptos Display (标题) | list section | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | theme fonts at the top of the font list (Aptos Display (Headings), Aptos (Body); 等线 Light / 等线 in zh) (kept hand-built / filter) |
| 155 | Theme font: Aptos (Body) | 主题字体: Aptos (正文) | list section | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | theme fonts at the top of the font list (Aptos Display (Headings), Aptos (Body); 等线 Light / 等线 in zh) (kept hand-built / filter) |
| 156 | Most Recently Used section | 最近使用的字体 | list section | many | occasional | D on Home; ≤ few/doc; net: cloud content (fonts/templates/links) | MO | **CODE** | Most Recently Used section in the Font Name list (fonts you picked, kept on this computer) |
| 157 | Free Fonts section (+show more) | 免费字体 | list section | many | occasional | D on Home; ≤ few/doc; net: cloud content (fonts/templates/links) | MO | **LOCAL** | font list = fonts installed on this computer plus web-safe fonts (Microsoft's cloud fonts are downloaded from its server) |
| 158 | Premium Fonts section (paid; ~100 fonts) | 高级字体 | list section | few | occasional | $; net: upsell / paid (Microsoft 365) | FO | **REMOVED** | premium cloud fonts (paid, online) |

### Ribbon > Home > Font Size ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 159 | size list (8–72) | 字号列表 (8–72) | list | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |

### Ribbon > Home > Headings and Other Styles ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 160 | Normal | 普通 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | styles menu, each with ▸ Update to Match Selection / Modify (kept hand-built / filter) |
| 161 | No Spacing | 无间隔 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | styles menu, each with ▸ Update to Match Selection / Modify (kept hand-built / filter) |
| 162 | Heading 1 | 标题 1 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | styles menu, each with ▸ Update to Match Selection / Modify (kept hand-built / filter) |
| 163 | Heading 2 | 标题 2 | option (radio) | many | occasional | D, T, n/doc | MO | **CODE** | styles menu, each with ▸ Update to Match Selection / Modify (kept hand-built / filter) |
| 164 | Title | 标题 (Microsoft shows 游戏, a mistranslation; we use 标题) | option (radio) | many | occasional | D, T, n/doc | MO | **CODE** | styles menu, each with ▸ Update to Match Selection / Modify (kept hand-built / filter) |
| 165 | Subtitle | 副标题 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | styles menu, each with ▸ Update to Match Selection / Modify (kept hand-built / filter) |
| 166 | Emphasis | 强调 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | styles menu, each with ▸ Update to Match Selection / Modify (kept hand-built / filter) |
| 167 | Strong | 强 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | styles menu, each with ▸ Update to Match Selection / Modify (kept hand-built / filter) |
| 168 | Quote | 引文 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | styles menu, each with ▸ Update to Match Selection / Modify (kept hand-built / filter) |
| 169 | Subtle Reference | 不明显参考 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | styles menu, each with ▸ Update to Match Selection / Modify (kept hand-built / filter) |
| 170 | Intense Reference | 明显参考 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | styles menu, each with ▸ Update to Match Selection / Modify (kept hand-built / filter) |
| 171 | Book Title | 书籍标题 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | styles menu, each with ▸ Update to Match Selection / Modify (kept hand-built / filter) |
| 172 | List Paragraph | 列表段落 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | styles menu, each with ▸ Update to Match Selection / Modify (kept hand-built / filter) |
| 173 | See More Styles | 查看更多样式 | menu item | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | See More Styles → Styles pane (kept hand-built / filter) |
| 174 | Create New Style from Selection | 从所选内容创建新样式 | menu item | many | occasional | D on Home; ≤ few/doc | MO | **AI** | dialog Name + preview first (like Word), then Claude defines the style from the selection's formatting and applies it |
| 175 | Clear Formatting of Selection | 清除所选内容的格式 | menu item | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 176 | Manage Default Styles | 管理默认样式 | submenu ▸ | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | submenu holding Reset Document to Word Default Styles (kept hand-built / filter) |

### Ribbon > Home > Line Spacing ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 177 | Line Spacing 1.0 | 行距 1.0 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 178 | Line Spacing 1.15 | 行距 1.15 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 179 | Line Spacing 1.5 | 行距 1.5 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 180 | Line Spacing 2.0 | 行距 2.0 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 181 | Line Spacing 2.5 | 行距 2.5 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 182 | Line Spacing 3.0 | 行距 3.0 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 183 | Line Spacing Options | 行距选项 | menu item | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Paragraph dialog (kept hand-built / filter) |
| 184 | Remove Space After Paragraph | 删除段落后的空格 | menu item | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Add Space Before / Remove Space After Paragraph (label follows state, like Word) (kept hand-built / filter) |

### Ribbon > Home > Multi-Level List ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 185 | Level 1, 1; Level 2, 1.1; Level 3, 1.1.1 | 级别 1, 1; 级别 2, 1.1; 级别 3, 1.1.1 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | multilevel list picker (filter) |
| 186 | Level 1, 1; Level 2, a; Level 3, i | 级别 1, 1; 级别 2, a; 级别 3, i | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | multilevel list picker (filter) |
| 187 | Level 1 bulleted four small diamonds; Level 2 bulleted hollow arrow; Level 3 bul | 级别 1 带项目符号的四个小菱形; 级别 2 带项目符号的空心箭头; 级别 3 带项目符号的实心正方形。 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | multilevel list picker (filter) |

### Ribbon > Home > Numbering ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 188 | Roman numerals with a period | 带句点的罗马数字 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 189 | Capital letters with a period | 带句点的大写字母 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 190 | Numbers with a period | 带句点的数字 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 191 | Lowercase letters with a period | 带句点的小写字母 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 192 | Lowercase roman numerals with a period | 带句点的小写罗马数字 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 193 | Roman numerals with a closing parenthesis | 带右括号的罗马数字 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 194 | Capital letters with a closing parenthesis | 带右括号的大写字母 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 195 | Numbers with a closing parenthesis | 带右括号的数字 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 196 | Lowercase letters with a closing parenthesis | 带右括号的小写字母 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 197 | Lowercase roman numerals with a closing parenthesis | 带右括号的小写罗马数字 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 198 | Roman numerals within parentheses | 括号内的罗马数字 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 199 | Capital letters within parentheses | 括号内的大写字母 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 200 | Numbers within parentheses | 括号内的数字 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 201 | Lowercase letters within parentheses | 括号内的小写字母 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 202 | Lowercase roman numerals within parentheses | 括号内的小写罗马数字 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |
| 203 | None | 无 | menu item | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | Numbering Library picker (filter) |

### Ribbon > Home > Paragraph

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 204 | Bullets | 项目符号 | split button | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 205 | Numbering | 编号 | split button | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 206 | Multi-Level List | 多级列表 | dropdown | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 207 | Checklist | 清单 | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 208 | Decrease Indent | 减少缩进量 | button | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 209 | Increase Indent | 增加缩进量 | button | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 210 | Left-to-Right Text Direction | 从左到右文字方向 | toggle | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 211 | Right-to-Left Text Direction | 从右到左文字方向 | toggle | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 212 | Show/Hide ¶ | 显示/隐藏 ¶ | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 213 | Align Left | 左对齐 | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 214 | Align Center | 居中对齐 | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 215 | Align Right | 右对齐 | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 216 | Justify | 两端对齐 | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 217 | Line Spacing | 行距 | dropdown | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 218 | Special Indent | 特殊缩进 | dropdown | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 219 | Border Options | 边框选项 | split button | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 220 | Paragraph Shading | 段落阴影 | split button | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 221 | Paragraph Options | 段落选项 | dialog launcher | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |

### Ribbon > Home > Paragraph Shading ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 222 | High-contrast only | 仅限高对比度 | checkbox | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | colour picker (filter) |
| 223 | No Color | 无颜色 | menu item | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | colour picker (filter) |
| 224 | More Colors | 更多颜色 | menu item | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | colour picker (filter) |
| 225 | colour/swatch grid (70 swatches: theme colours 10×6 + standard 10, or highlight 15) | 颜色网格 | gallery | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | colour picker (filter) |

### Ribbon > Home > Paste ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 226 | Paste | 粘贴 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 227 | Paste Text Only | 仅粘贴文本 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 228 | Paste With Merge Formatting | 粘贴(合并格式) | menu item | few | occasional | D on Home; ≤ few/doc | FO | **CODE** | pastes keeping the text, taking the destination's formatting (kept hand-built / filter) |
| 229 | Paste from Markdown | 从 Markdown 粘贴 | menu item | few | occasional | D on Home; ≤ few/doc | FO | **CODE** | pastes Markdown from the clipboard as formatted text (exact conversion: filter) |

### Ribbon > Home > Proofing

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 230 | Editor | 编辑器 | toggle | many | occasional | D on Home; ≤ few/doc; net: Microsoft Editor service (cloud proofing) | MO | **AI** | Editor (Microsoft's service) → LOCAL equivalent in the same slot: the Editor pane opens and Claude proofreads the document at once (sample.json proposals applied as tracked replacements, one undo step; Keep / Discard on the page or Review suggestions) |

### Ribbon > Home > Ribbon Display Options ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 231 | Classic Ribbon | 经典功能区 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | ribbon display options (filter: layout toggle) |
| 232 | Single Line Ribbon | 单行功能区 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | ribbon display options (filter: layout toggle) |
| 233 | Always show ribbon | 始终显示功能区 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | ribbon display options (filter: layout toggle) |
| 234 | Show tabs only | 仅显示选项卡 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | ribbon display options (filter: layout toggle) |
| 235 | Adjust automatically | 自动调整 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | ribbon display options (filter: layout toggle) |

### Ribbon > Home > Select ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 236 | Select All | 全选 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |

### Ribbon > Home > Special Indent ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 237 | None | 无 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 238 | First Line | 首行 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 239 | Hanging | 悬挂 | option (radio) | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |

### Ribbon > Home > Styles

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 240 | Normal Aptos, 12 | 普通 Aptos, 12 | gallery item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 241 | No Spacing Aptos, 12 | 无间隔 Aptos, 12 | gallery item | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 242 | Heading 1 Aptos Display, 24 | 标题 1 Aptos Display, 24 | gallery item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 243 | Headings and Other Styles | 标题和其他样式 | dropdown | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 244 | Style Options | 样式选项 | dialog launcher | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |

### Ribbon > Home > Text Highlight Color Yellow ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 245 | No Color | 无颜色 | menu item | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | kept hand-built |
| 246 | colour/swatch grid (15 swatches: theme colours 10×6 + standard 10, or highlight 15) | 颜色网格 | gallery | many | occasional | D on Home; ≤ few/doc | MO | **CODE** | highlight colour picker (15 colours) (kept hand-built / filter) |

### Ribbon > Home > Undo

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 247 | Undo | 撤消 | button | many | frequent | D, T, n/doc | MF | **CODE** | Redo becomes Repeat when there is nothing to redo |
| 248 | Redo | 恢复 | button | many | frequent | D; on the typical write-format-share path; used many times per document; disabled in the blank test doc | MF | **CODE** | Redo becomes Repeat when there is nothing to redo |

### Ribbon > Home > Voice

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 249 | Dictate | 听写 | split button | many | occasional | D on Home; ≤ few/doc; net: speech service (Azure) | MO | **LOCAL** | restored 2026-12-02: big Dictate button after Editing; click starts and stops, live words in a "Listening…" chip, final text at the cursor; Transcribe stays removed |

### Ribbon > Insert > Bookmarks

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 250 | Bookmarks | 书签 | dropdown | few | occasional | needs a tab switch; once per document | FO | **CODE** | Bookmarks ▾ (kept hand-built / filter) |

### Ribbon > Insert > Bookmarks ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 251 | New Bookmark | 新建书签 | menu item | few | occasional | needs a tab switch; once per document | FO | **CODE** | inserts Bookmark1, Bookmark2… at the cursor at once (no naming dialog, like Word); kept as w:bookmarkStart/End in .docx |
| 252 | All Bookmarks | 所有书签 | menu item | few | occasional | needs a tab switch; once per document | FO | **CODE** | Navigation pane bookmark list (kept hand-built / filter) |
| 253 | Show on Document | 在文档上显示 | checkbox | few | occasional | needs a tab switch; once per document | FO | **CODE** | blue flag in the left margin on/off (kept hand-built / filter) |

### Ribbon > Insert > Comments

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 254 | New Comment | 新建批注 | button | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |

### Ribbon > Insert > Emojis

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 255 | Emoji | 表情符号 | dropdown | few | occasional | needs a tab switch; once per document | FO | **CODE** | emoji grid picker (filter) |

### Ribbon > Insert > Header & Footer

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 256 | Header & Footer | 页眉和页脚 | toggle | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 257 | Page Numbers | 页码 | dropdown | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |

### Ribbon > Insert > Illustrations

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 258 | Picture | 图片 | dropdown | many | occasional | D, T, n/doc | MO | **CODE** | Picture ▾ (This Device) (kept hand-built / filter) |
| 259 | Drawing | 绘图 | button | few | occasional | needs a tab switch; once per document | FO | **CODE** | Drawing canvas dialog (filter: continuous manipulation) |

### Ribbon > Insert > Link ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 260 | Insert Link | 插入链接 | menu item | many | occasional | needs a tab switch; once per document | MO | **CODE** | Insert Link ⌘K (kept hand-built / filter) |
| 261 | Recent Links | 最近使用的链接 | submenu ▸ | many | occasional | needs a tab switch; once per document; net: cloud content (fonts/templates/links) | MO | **LOCAL** | Recent Links = links used in your documents on this computer (Microsoft lists recent cloud files) |

### Ribbon > Insert > Links

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 262 | Link | 链接 | split button | many | frequent | D, T, n/doc | MF | **CODE** |  |

### Ribbon > Insert > Media

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 263 | Online Video | 联机视频 | button | few | occasional | needs a tab switch; once per document; net: embeds online video (network) | FO | **REMOVED** | Online Video embeds a web video (network); Media group removed |

### Ribbon > Insert > Page Numbers ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 264 | Include Page Count | 插入页数 | checkbox | few | occasional | needs a tab switch; once per document | FO | **CODE** | Page X of Y (kept hand-built / filter) |
| 265 | Manage Page Number | 管理页码 | menu item | few | occasional | needs a tab switch; once per document | FO | **AI** | Page Number Settings dialog (Number format; Continue from previous section / Start at) first, then Claude applies it (op header_footer {page_format, page_start}) |
| 266 | Remove Page Numbers | 删除页码 | menu item | many | occasional | needs a tab switch; once per document | MO | **CODE** | kept hand-built |

### Ribbon > Insert > Pages

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 267 | Page Break | 分页符 | button | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |

### Ribbon > Insert > Picture ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 268 | This Device | 此设备 | menu item | few | occasional | needs a tab switch; once per document | FO | **CODE** | file picker (filter) |
| 269 | OneDrive | OneDrive | menu item | few | occasional | needs a tab switch; once per document; net: online picture sources / OneDrive picker | FO | **REMOVED** | OneDrive picker (cloud) |
| 270 | Stock Images | 图像集 | menu item | few | occasional | needs a tab switch; once per document; net: online picture sources / OneDrive picker | FO | **REMOVED** | Microsoft stock image service |
| 271 | Search on Web | 在 Web 上搜索 | menu item | few | occasional | needs a tab switch; once per document; net: online picture sources / OneDrive picker | FO | **REMOVED** | Bing image search |

### Ribbon > Insert > Symbols

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 272 | Equation | 公式 | toggle | few | occasional | needs a tab switch; once per document | FO | **CODE** | kept hand-built |
| 273 | Symbol | 符号 | dropdown | few | occasional | needs a tab switch; once per document | FO | **CODE** | kept hand-built |

### Ribbon > Insert > Table of Contents

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 274 | Table of Contents | 目录 | button | many | occasional | needs a tab switch; once per document | MO | **CODE** | kept hand-built |

### Ribbon > Insert > Table ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 275 | Choose row and column | 选择行和列 | menu item | few | occasional | needs a tab switch; once per document | FO | **CODE** | Insert Table grid (hover) + Choose row and column dialog (kept hand-built / filter) |
| 276 | colour/swatch grid (80 swatches: theme colours 10×6 + standard 10, or highlight 15) | 颜色网格 | gallery | few | occasional | needs a tab switch; once per document | FO | **CODE** | Insert Table grid (hover) + Choose row and column dialog (kept hand-built / filter) |

### Ribbon > Insert > Tables

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 277 | Table | 表格 | dropdown | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |

### Ribbon > Layout > Breaks ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 278 | Page Mark the point at which one page ends and the next page begins. | 页面 标记一页结束与下一页开始的位置。 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | kept hand-built |
| 279 | Column Indicate that the text following the column break will begin in the next | 列 指示分栏符后面的文字将从下一栏开始。 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | kept hand-built |

### Ribbon > Layout > Columns ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 280 | One | 一 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | column presets (filter: layout picker) |
| 281 | Two | 二 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | column presets (filter: layout picker) |
| 282 | Three | 三 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | column presets (filter: layout picker) |
| 283 | Left | 左 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | column presets (filter: layout picker) |
| 284 | Right | 右 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | column presets (filter: layout picker) |
| 285 | More Columns | 更多列 | button | few | occasional | needs a tab switch; once per document | FO | **AI** | More Columns dialog (Presets, Number of columns, Width and spacing, Equal column width, Line between) first, then Claude applies it (op columns {count, widths, spacing, line_between}) |

### Ribbon > Layout > Line Numbers ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 286 | None | 无 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **AI** | Claude applies line numbering (op line_numbers {mode}); numbers show in the left margin and save as w:lnNumType |
| 287 | Continuous | 连续​​ | option (radio) | few | occasional | needs a tab switch; once per document | FO | **AI** | Claude applies line numbering (op line_numbers {mode}); numbers show in the left margin and save as w:lnNumType |
| 288 | Restart Each Page | 每页​​重新编号 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **AI** | op line_numbers {mode: restart_page | restart_section} |
| 289 | Restart Each Section | 每节​​重新编号 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **AI** | op line_numbers {mode: restart_page | restart_section} |
| 290 | Suppress for Current Paragraph | 禁止用于当前段落 | checkbox | few | occasional | needs a tab switch; once per document | FO | **AI** | op line_numbers {suppress: true, target: selection} |
| 291 | Line Numbering Options... | 行编号选项... | menu item | few | occasional | needs a tab switch; once per document | FO | **AI** | Line Numbers dialog (Add line numbering, Start at, From text, Count by, Numbering) first, then op line_numbers |

### Ribbon > Layout > Margins ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 292 | Normal Top: 1" Bottom: 1" Left: 1" Right: 1" | 常规 上: 2.54 厘米 下: 2.54 厘米 左: 2.54 厘米 右: 2.54 厘米 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | margin presets (filter: layout picker) |
| 293 | Narrow Top: 0.5" Bottom: 0.5" Left: 0.5" Right: 0.5" | 窄 上: 1.27 厘米 下: 1.27 厘米 左: 1.27 厘米 右: 1.27 厘米 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | margin presets (filter: layout picker) |
| 294 | Moderate Top: 1" Bottom: 1" Left: 0.75" Right: 0.75" | 中等 上: 2.54 厘米 下: 2.54 厘米 左: 1.905 厘米 右: 1.905 厘米 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | margin presets (filter: layout picker) |
| 295 | Wide Top: 1" Bottom: 1" Left: 2" Right: 2" | 宽 上: 2.54 厘米 下: 2.54 厘米 左: 5.08 厘米 右: 5.08 厘米 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | margin presets (filter: layout picker) |
| 296 | Office 2003 Default Top: 1" Bottom: 1" Left: 1.25" Right: 1.25" | Office 2003 默认值 上: 2.54 厘米 下: 2.54 厘米 左: 3.175 厘米 右: 3.175 厘米 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | margin presets (filter: layout picker) |
| 297 | Custom Margins Define custom margins | 自定义边距 定义自定义页边距 | option (radio) | many | occasional | needs a tab switch; once per document | MO | **CODE** | Margins dialog (kept hand-built / filter) |

### Ribbon > Layout > Orientation ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 298 | Portrait | 纵向 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | kept hand-built |
| 299 | Landscape | 横向 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | kept hand-built |

### Ribbon > Layout > Page Background

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 300 | Page Borders | 页面边框 | dropdown | few | occasional | needs a tab switch; once per document | FO | **AI** | Page Borders ▾: every entry runs Claude through op page_border {sides, weight, style, color, apply_to}; borders draw on the page and save as w:pgBorders |
| 301 | Page Color | 页面颜色 | dropdown | few | occasional | needs a tab switch; once per document | FO | **CODE** | kept hand-built |

### Ribbon > Layout > Page Borders ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 302 | All Borders | 所有框线 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **AI** | op page_border (sides / weight / style / color / apply_to / remove); the ▸ fly-outs show the same choices as Word before running |
| 303 | Bottom Border | 下框线 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **AI** | op page_border (sides / weight / style / color / apply_to / remove); the ▸ fly-outs show the same choices as Word before running |
| 304 | Top Border | 上框线 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **AI** | op page_border (sides / weight / style / color / apply_to / remove); the ▸ fly-outs show the same choices as Word before running |
| 305 | Left Border | 左框线 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **AI** | op page_border (sides / weight / style / color / apply_to / remove); the ▸ fly-outs show the same choices as Word before running |
| 306 | Right Border | 右框线 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **AI** | op page_border (sides / weight / style / color / apply_to / remove); the ▸ fly-outs show the same choices as Word before running |
| 307 | Weight | 粗细 | submenu ▸ | few | occasional | needs a tab switch; once per document | FO | **AI** | op page_border (sides / weight / style / color / apply_to / remove); the ▸ fly-outs show the same choices as Word before running |
| 308 | Style | 样式 | submenu ▸ | few | occasional | needs a tab switch; once per document | FO | **AI** | op page_border (sides / weight / style / color / apply_to / remove); the ▸ fly-outs show the same choices as Word before running |
| 309 | Color | 颜色 | submenu ▸ | few | occasional | needs a tab switch; once per document | FO | **AI** | op page_border (sides / weight / style / color / apply_to / remove); the ▸ fly-outs show the same choices as Word before running |
| 310 | Color | 颜色 | button | few | occasional | needs a tab switch; once per document | FO | **AI** | op page_border (sides / weight / style / color / apply_to / remove); the ▸ fly-outs show the same choices as Word before running |
| 311 | Apply to | 应用于 | submenu ▸ | few | occasional | needs a tab switch; once per document | FO | **AI** | op page_border (sides / weight / style / color / apply_to / remove); the ▸ fly-outs show the same choices as Word before running |
| 312 | Remove Page Border | 移除页面边框 | menu item | few | occasional | needs a tab switch; once per document | FO | **AI** | op page_border (sides / weight / style / color / apply_to / remove); the ▸ fly-outs show the same choices as Word before running |

### Ribbon > Layout > Page Color ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 313 | No Color | 无颜色 | menu item | few | occasional | needs a tab switch; once per document | FO | **CODE** | colour picker (filter) |
| 314 | More Colors | 更多颜色 | menu item | few | occasional | needs a tab switch; once per document | FO | **CODE** | colour picker (filter) |
| 315 | colour/swatch grid (70 swatches: theme colours 10×6 + standard 10, or highlight 15) | 颜色网格 | gallery | few | occasional | needs a tab switch; once per document | FO | **CODE** | colour picker (filter) |

### Ribbon > Layout > Page Setup

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 316 | Margins | 页边距 | dropdown | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 317 | Orientation | 方向 | dropdown | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 318 | Size | 大小 | dropdown | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 319 | Columns | 列 | dropdown | few | occasional | needs a tab switch; once per document | FO | **CODE** | kept hand-built |
| 320 | Breaks | 分隔符 | dropdown | many | occasional | needs a tab switch; once per document | MO | **CODE** | kept hand-built |
| 321 | Line Numbers | 行号 | dropdown | few | occasional | needs a tab switch; once per document | FO | **AI** | Line Numbers ▾ (entries below run Claude with op line_numbers) |

### Ribbon > Layout > Paragraph

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 322 | Left: 0" | 左: 0" | spin box | few | occasional | needs a tab switch; once per document | FO | **CODE** | spin boxes (inches in en, 字符/行 in zh) (kept hand-built / filter) |
| 323 | Right: 0" | 右: 0" | spin box | few | occasional | needs a tab switch; once per document | FO | **CODE** | spin boxes (inches in en, 字符/行 in zh) (kept hand-built / filter) |
| 324 | Before: 0 pt | 段前: 0 pt | spin box | few | occasional | needs a tab switch; once per document | FO | **CODE** | spin boxes (inches in en, 字符/行 in zh) (kept hand-built / filter) |
| 325 | After: 8 pt | 段后: 8 pt | spin box | few | occasional | needs a tab switch; once per document | FO | **CODE** | spin boxes (inches in en, 字符/行 in zh) (kept hand-built / filter) |
| 326 | Paragraph Options | 段落选项 | dialog launcher | few | occasional | needs a tab switch; once per document | FO | **CODE** | spin boxes (inches in en, 字符/行 in zh) (kept hand-built / filter) |

### Ribbon > Layout > Size ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 327 | Letter 8.5" x 11" | 信纸 21.59 厘米 x 27.94 厘米 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | paper size presets (filter) |
| 328 | Legal 8.5" x 14" | 法定尺寸 21.59 厘米 x 35.56 厘米 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | paper size presets (filter) |
| 329 | Executive 7.25" x 10.5" | 行政公文纸 18.415 厘米 x 26.67 厘米 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | paper size presets (filter) |
| 330 | A4 8.269" x 11.694" | A4 21.003 厘米 x 29.702 厘米 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | paper size presets (filter) |
| 331 | A5 5.827" x 8.269" | A5 14.801 厘米 x 21.003 厘米 | option (radio) | few | occasional | needs a tab switch; once per document | FO | **CODE** | paper size presets (filter) |
| 332 | Custom Page Size Define custom page size | 自定义页面大小 定义自定义页面大小 | option (radio) | many | occasional | needs a tab switch; once per document | MO | **CODE** | Paper Size dialog (kept hand-built / filter) |

### Ribbon > References > Citation & Bibliography

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 333 | Citations | 引文 | dropdown | few | occasional | needs a tab switch; academic/long-document users; once per document; net: Office Store add-ins (online) | FO | **LOCAL** | Citations ▾ (the original lists online citation add-ins) → local equivalent in the same slot: Insert Citation… and Bibliography, done by Claude (AI: ops insert + format_text) |

### Ribbon > References > Citations ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 334 | More Add-ins | 更多加载项 | menu item | few | occasional | needs a tab switch; academic/long-document users; once per document; net: Office Store add-ins (online) | FO | **REMOVED** | Office Store |
| 335 | store add-in list (10 add-ins, each with Add + Terms) | 加载项列表 | list | few | occasional | needs a tab switch; academic/long-document users; once per document; net: Office Store add-ins (online) | FO | **REMOVED** | online citation add-ins (Mendeley, EndNote …) |

### Ribbon > References > Footnotes

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 336 | Insert Footnote | 插入脚注 | button | few | occasional | needs a tab switch; academic/long-document users; once per document | FO | **CODE** | kept hand-built |
| 337 | Insert Endnote | 插入尾注 | button | few | occasional | needs a tab switch; academic/long-document users; once per document | FO | **CODE** | inserts the endnote mark and puts the caret in the endnote area, as Word does (⌘⌥E / Ctrl+Alt+E); Claude can also add one (op footnote {kind: endnote}); saved as endnotes in .docx (kept hand-built / filter) |
| 338 | Show Footnotes | 显示脚注 | toggle | few | occasional | needs a tab switch; academic/long-document users; once per document; disabled in the blank test doc | FO | **CODE** | kept hand-built |
| 339 | Show Endnotes | 显示尾注 | toggle | few | occasional | needs a tab switch; academic/long-document users; once per document; disabled in the blank test doc | FO | **CODE** | picker / dialog control (filter) |

### Ribbon > References > Table of Contents

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 340 | Insert Table of Contents | 插入目录 | button | few | occasional | needs a tab switch; academic/long-document users; once per document | FO | **CODE** | kept hand-built |
| 341 | Update Table of Contents | 更新目录 | button | few | occasional | needs a tab switch; academic/long-document users; once per document; disabled in the blank test doc | FO | **CODE** | kept hand-built |
| 342 | Remove Table of Contents | 删除目录 | button | few | occasional | needs a tab switch; academic/long-document users; once per document; disabled in the blank test doc | FO | **CODE** | kept hand-built |

### Ribbon > Review > Accessibility

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 343 | Check Accessibility | 检查辅助功能 | toggle | few | occasional | needs a tab switch; net: Microsoft Editor service (cloud proofing) | FO | **CODE** | Check Accessibility → Accessibility Assistant pane, checks run locally (alt text, table header, headings, merged cells, link text, contrast); the fixes are AI (see pane rows) (kept hand-built / filter) |

### Ribbon > Review > Changes

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 344 | Mark All as Read | 全部标记为已读 | button | few | occasional | needs a tab switch; net: co-author activity feed (server) | FO | **REMOVED** | 'read' state of other people's changes (server) |

### Ribbon > Review > Comments

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 345 | New Comment | 新建批注 | button | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 346 | Previous Comment | 上一条​​批注 | button | many | occasional | needs a tab switch; proofing/comments common; disabled in the blank test doc | MO | **CODE** | kept hand-built |
| 347 | Next Comment | 下一条​​批注 | button | many | occasional | needs a tab switch; proofing/comments common; disabled in the blank test doc | MO | **CODE** | kept hand-built |
| 348 | Delete | 删除 | split button | few | occasional | needs a tab switch; disabled in the blank test doc | FO | **CODE** | Delete ▸ Delete / Delete All Comments (kept hand-built / filter) |
| 349 | Show Comments | 显示批注 | toggle | many | occasional | needs a tab switch; proofing/comments common | MO | **CODE** | kept hand-built |

### Ribbon > Review > Editor ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 350 | Hide Suggestions | 隐藏建议 | menu item | few | occasional | needs a tab switch; net: Microsoft Editor service (cloud proofing) | FO | **CODE** | hides Claude's Editor underlines / browser spelling squiggles (kept hand-built / filter) |
| 351 | Editor | 编辑器 | menu item | few | occasional | needs a tab switch; net: Microsoft Editor service (cloud proofing) | FO | **AI** | same as Home › Editor (Claude proofreading pane) |
| 352 | Editor Settings | 编辑器设置 | menu item | few | occasional | needs a tab switch; net: Microsoft Editor service (cloud proofing) | FO | **LOCAL** | Editor Settings dialog: Spelling (browser spell check on/off) and Grammar (Claude grammar suggestions in Editor on/off), Reset to default; no download link |
| 353 | AutoCorrect Options | 自动更正选项 | menu item | few | occasional | needs a tab switch | FO | **CODE** | AutoCorrect Options dialog (as-you-type replacements run in code) (kept hand-built / filter) |
| 354 | Personal Dictionary | 个人字典 | menu item | few | occasional | needs a tab switch; net: Microsoft Editor service (cloud proofing) | FO | **LOCAL** | Personal Dictionary kept on this computer: words Ignore All / Add to dictionary are not flagged by Editor |
| 355 | Set Proofing Language | 设置校对语言 | menu item | few | occasional | needs a tab switch | FO | **CODE** | Language dialog (sets the lang of the selection / document, used by spell check, saved as w:lang) (kept hand-built / filter) |

### Ribbon > Review > Markup

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 356 | Markup view: All Markup | 标记视图: 所有标记 | combobox | many | occasional | reviewers use it repeatedly while reviewing; most users never | MO | **CODE** | Simple Markup / All Markup (kept hand-built / filter) |

### Ribbon > Review > Markup view:

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 357 | Filter | 筛选器 | dropdown | few | occasional | needs a tab switch; disabled in the blank test doc; net: other people (comments by others / per-author tracking) | FO | **REMOVED** | filters by reviewer (other people) |

### Ribbon > Review > Proofing

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 358 | Editor | 编辑器 | split button | few | occasional | needs a tab switch; net: Microsoft Editor service (cloud proofing) | FO | **AI** | Editor split button → Claude proofreading pane (LOCAL equivalent of Microsoft Editor) |
| 359 | Spelling & Grammar | 拼写和语法 | split button | many | occasional | needs a tab switch; proofing/comments common; net: Microsoft Editor service (cloud proofing) | MO | **AI** | Spelling & Grammar pane: Claude finds the issues; Word's issue card shows each one selected in the text with suggestion buttons (one undo step each), Ignore All, More options ▾ (Ignore Once, Add to Dictionary, See more in Editor), Previous issue / Next issue |
| 360 | Word Count | 字数统计 | split button | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |

### Ribbon > Review > Spelling & Grammar ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 361 | Hide Suggestions | 隐藏建议 | menu item | few | occasional | needs a tab switch; net: Microsoft Editor service (cloud proofing) | FO | **CODE** | kept hand-built |

### Ribbon > Review > Tracking

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 362 | Track Changes: Off | 修订: 关闭 | combobox | many | occasional | reviewers use it repeatedly while reviewing; most users never | MO | **CODE** | Track Changes: Off / Just Mine (For Everyone removed) (kept hand-built / filter) |
| 363 | Accept | 接受 | split button | many | occasional | reviewers use it repeatedly while reviewing; most users never | MO | **CODE** | kept hand-built |
| 364 | Reject | 拒绝 | split button | many | occasional | reviewers use it repeatedly while reviewing; most users never | MO | **CODE** | kept hand-built |
| 365 | Previous | 上一条 | button | few | occasional | reviewers use it repeatedly while reviewing; most users never | FO | **CODE** | kept hand-built |
| 366 | Next | 下一条 | button | few | occasional | reviewers use it repeatedly while reviewing; most users never | FO | **CODE** | kept hand-built |

### Ribbon > Review > Translate

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 367 | Translate | 翻译 | split button | few | occasional | needs a tab switch; net: Microsoft Translator service | FO | **AI** | Translate (Microsoft Translator service) → Claude translates in the same slot (LOCAL equivalent); Translator pane |

### Ribbon > Review > Translate ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 368 | Translate Selection | 翻译所选内容 | menu item | few | occasional | needs a tab switch; net: Microsoft Translator service | FO | **AI** | op set_text per block (tracked) / Translator pane output → Insert |
| 369 | Translate Document | 翻译文档 | menu item | few | occasional | needs a tab switch; net: Microsoft Translator service | FO | **AI** | op set_text per block (tracked) / Translator pane output → Insert |
| 370 | Translator Preferences | 翻译工具首选项 | menu item | few | occasional | needs a tab switch; net: Microsoft Translator service | FO | **LOCAL** | Translator Preferences: default target language and 'offer to translate', stored on this computer |

### Ribbon > Review > Word Count ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 371 | Word Count | 字数统计 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 372 | Show Word Count | 显示字数统计 | checkbox | many | occasional | needs a tab switch; proofing/comments common | MO | **CODE** | kept hand-built |

### Ribbon > View > Dark Mode

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 373 | Dark Mode | 深色模式 | toggle | many | occasional | needs a tab switch; set once per session | MO | **CODE** | kept hand-built |
| 374 | Switch Background: dark mode | 切换背景: 深色模式 | button | few | occasional | needs a tab switch; set once per session | FO | **CODE** | Switch Background works in both themes (never shown disabled) (kept hand-built / filter) |

### Ribbon > View > Document Views

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 375 | Separate Pages | 单独的页面 | toggle | few | occasional | needs a tab switch; set once per session | FO | **CODE** | kept hand-built |
| 376 | Reading View | 阅读视图 | button | many | occasional | needs a tab switch; set once per session | MO | **CODE** | kept hand-built |
| 377 | Immersive Reader | 沉浸式阅读器 | button | few | occasional | needs a tab switch; set once per session | FO | **CODE** | Immersive Reader (live mode: filter) |

### Ribbon > View > Show

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 378 | Ruler | 标尺 | toggle | many | occasional | needs a tab switch; set once per session | MO | **CODE** | kept hand-built |
| 379 | View Navigation Pane | 查看导航窗格 | toggle | many | occasional | needs a tab switch; set once per session | MO | **CODE** | kept hand-built |
| 380 | Header & Footer | 页眉和页脚 | toggle | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 381 | Footnotes | 脚注 | toggle | few | occasional | needs a tab switch; set once per session; disabled in the blank test doc | FO | **CODE** | kept hand-built |
| 382 | Endnotes | 尾注 | toggle | few | occasional | needs a tab switch; set once per session; disabled in the blank test doc | FO | **CODE** | kept hand-built |

### Ribbon > View > Zoom

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 383 | Zoom: 100% | 缩放: 100% | combobox | many | occasional | needs a tab switch; set once per session | MO | **CODE** | kept hand-built |
| 384 | Zoom to 100% | 缩放至 100% | button | many | occasional | needs a tab switch; set once per session | MO | **CODE** | kept hand-built |

### Ribbon > Help > Help

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 385 | Help | 帮助 | button | few | occasional | needs a tab switch; academic/long-document users; once per document; net: online help content | FO | **LOCAL** | Help pane with our own local help topics (no online content) |
| 386 | Contact Support | 联系支持人员 | button | few | occasional | needs a tab switch; academic/long-document users; once per document; net: Microsoft online service / legal pages | FO | **REMOVED** | contacts Microsoft support (online) |
| 387 | Feedback | 反馈 | button | few | occasional | needs a tab switch; academic/long-document users; once per document; net: Microsoft online service / legal pages | FO | **REMOVED** | sends feedback to Microsoft |
| 388 | Keyboard Shortcuts | 键盘快捷方式 (zh slot shows 辅助功能 Accessibility) | button | few | occasional | needs a tab switch; academic/long-document users; once per document | FO | **CODE** | Keyboard Shortcuts dialog (Microsoft's zh slot shows 辅助功能 here; we use 键盘快捷方式 so the button says what it opens) (kept hand-built / filter) |
| 389 | What's New | 新增功能 | button | few | occasional | needs a tab switch; academic/long-document users; once per document; net: Microsoft online service / legal pages | FO | **LOCAL** | What's New lists this app's own changes (local text) |

### Ribbon > Table Design (contextual) > Borders & Shading

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 390 | Table Borders | 表格边框 | dropdown | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | Table Borders ▾ (sides on the selected cells) (kept hand-built / filter) |
| 391 | Cell Shading Dark Blue, Text 2, Lighter 90% | 单元格底纹 深蓝色，文本 2，淡色 90% | split button | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | Cell Shading (colour picker) (kept hand-built / filter) |

### Ribbon > Table Design (contextual) > Table Styles

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 392 | Table Grid Light | 网格型浅色 | gallery item | many | occasional | contextual tab, only when a table is selected; table users only | MO | **CODE** | table style gallery (filter: picker); applies the style's look as cell formatting so it survives .docx |
| 393 | Plain Table 1 | 无格式表格 1 | gallery item | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style gallery (filter: picker); applies the style's look as cell formatting so it survives .docx |
| 394 | Plain Table 2 | 无格式表格 2 | gallery item | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style gallery (filter: picker); applies the style's look as cell formatting so it survives .docx |
| 395 | Plain Table 3 | 无格式表格 3 | gallery item | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style gallery (filter: picker); applies the style's look as cell formatting so it survives .docx |
| 396 | Plain Table 4 | 无格式表格 4 | gallery item | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style gallery (filter: picker); applies the style's look as cell formatting so it survives .docx |
| 397 | Plain Table 5 | 无格式表格 5 | gallery item | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style gallery (filter: picker); applies the style's look as cell formatting so it survives .docx |
| 398 | Table Grid | 网格型 | gallery item | many | occasional | contextual tab, only when a table is selected; table users only | MO | **CODE** | table style gallery (filter: picker); applies the style's look as cell formatting so it survives .docx |
| 399 | More Table Styles | 更多表格样式 | dropdown | many | occasional | contextual tab, only when a table is selected; table users only | MO | **CODE** | More Table Styles gallery (filter: picker) |
| 400 | Table Color | 表格颜色 | dropdown | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | Table Color (accent picker) recolours the current style (kept hand-built / filter) |
| 401 | Header Row | 标题行 | toggle | many | occasional | contextual tab, only when a table is selected; table users only | MO | **CODE** | kept hand-built |
| 402 | Total Row | 汇总行 | toggle | few | occasional | contextual tab, only when a table is selected; table users only | FO | **AI** | style option toggle: Claude reformats the table for the option (op edit_table {action:'style_options', header_row, total_row, banded_rows, first_column, last_column, banded_columns}) |
| 403 | Banded Rows | 镶边行 | toggle | few | occasional | contextual tab, only when a table is selected; table users only | FO | **AI** | style option toggle: Claude reformats the table for the option (op edit_table {action:'style_options', header_row, total_row, banded_rows, first_column, last_column, banded_columns}) |
| 404 | First Column | 第一列 | toggle | few | occasional | contextual tab, only when a table is selected; table users only | FO | **AI** | style option toggle: Claude reformats the table for the option (op edit_table {action:'style_options', header_row, total_row, banded_rows, first_column, last_column, banded_columns}) |
| 405 | Last Column | 最后一列 | toggle | few | occasional | contextual tab, only when a table is selected; table users only | FO | **AI** | style option toggle: Claude reformats the table for the option (op edit_table {action:'style_options', header_row, total_row, banded_rows, first_column, last_column, banded_columns}) |
| 406 | Banded Columns | 镶边列 | toggle | few | occasional | contextual tab, only when a table is selected; table users only | FO | **AI** | style option toggle: Claude reformats the table for the option (op edit_table {action:'style_options', header_row, total_row, banded_rows, first_column, last_column, banded_columns}) |

### Ribbon > Table Design > Cell Shading Dark Blue, Text 2, Lighter 90% ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 407 | High-contrast only | 仅限高对比度 | checkbox | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | colour picker (filter) |
| 408 | No Color | 无颜色 | menu item | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | colour picker (filter) |
| 409 | More Colors | 更多颜色 | menu item | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | colour picker (filter) |
| 410 | colour/swatch grid (70 swatches: theme colours 10×6 + standard 10, or highlight 15) | 颜色网格 | gallery | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | colour picker (filter) |

### Ribbon > Table Design > More Table Styles ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 411 | Table Grid Light | 网格型浅色 | option (radio) | many | occasional | contextual tab, only when a table is selected; table users only | MO | **CODE** | table style picker (filter) |
| 412 | Plain Table 1 | 无格式表格 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 413 | Plain Table 2 | 无格式表格 2 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 414 | Plain Table 3 | 无格式表格 3 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 415 | Plain Table 4 | 无格式表格 4 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 416 | Plain Table 5 | 无格式表格 5 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 417 | Table Grid | 网格型 | option (radio) | many | occasional | contextual tab, only when a table is selected; table users only | MO | **CODE** | table style picker (filter) |
| 418 | Grid Table 1 Light - Accent 1 | 网格表 1 浅色 - 着色 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 419 | Grid Table 2 - Accent 1 | 网格表 2 - 着色 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 420 | Grid Table 3 - Accent 1 | 网格表 3 - 着色 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 421 | Grid Table 4 - Accent 1 | 网格表 4 - 着色 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 422 | Grid Table 5 Dark - Accent 1 | 网格表 5 深色 - 着色 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 423 | Grid Table 6 Colorful - Accent 1 | 网格表 6 彩色 - 着色 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 424 | Grid Table 7 Colorful - Accent 1 | 网格表 7 彩色 - 着色 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 425 | List Table 1 Light - Accent 1 | 清单表 1 浅色 - 着色 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 426 | List Table 2 - Accent 1 | 清单表 2 - 着色 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 427 | List Table 3 - Accent 1 | 清单表 3 - 着色 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 428 | List Table 4 - Accent 1 | 清单表 4 - 着色 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 429 | List Table 5 Dark - Accent 1 | 清单表 5 深色 - 着色 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 430 | List Table 6 Colorful - Accent 1 | 清单表 6 彩色 - 着色 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 431 | List Table 7 Colorful - Accent 1 | 清单表 7 彩色 - 着色 1 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | table style picker (filter) |
| 432 | Clear Table Style | 清除表样式 | menu item | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | picker / dialog control (filter) |

### Ribbon > Table Design > Table Borders ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 433 | All Borders | 所有框线 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | border sides / weight / style / colour pickers for the selected cells (kept hand-built / filter) |
| 434 | Bottom Border | 下框线 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | border sides / weight / style / colour pickers for the selected cells (kept hand-built / filter) |
| 435 | Top Border | 上框线 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | border sides / weight / style / colour pickers for the selected cells (kept hand-built / filter) |
| 436 | Left Border | 左框线 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | border sides / weight / style / colour pickers for the selected cells (kept hand-built / filter) |
| 437 | Right Border | 右框线 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | border sides / weight / style / colour pickers for the selected cells (kept hand-built / filter) |
| 438 | Outside Borders | 外侧框线 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | border sides / weight / style / colour pickers for the selected cells (kept hand-built / filter) |
| 439 | Inside Borders | 内部框线 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only; disabled in the blank test doc | FO | **CODE** | border sides / weight / style / colour pickers for the selected cells (kept hand-built / filter) |
| 440 | Inside Horizontal Border | 内部横框线 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only; disabled in the blank test doc | FO | **CODE** | border sides / weight / style / colour pickers for the selected cells (kept hand-built / filter) |
| 441 | Inside Vertical Border | 内部竖框线 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only; disabled in the blank test doc | FO | **CODE** | border sides / weight / style / colour pickers for the selected cells (kept hand-built / filter) |
| 442 | No Border | 无框线 | option (radio) | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | border sides / weight / style / colour pickers for the selected cells (kept hand-built / filter) |
| 443 | Weight 1.5 pt | 粗细 1.5 pt | submenu ▸ | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | border sides / weight / style / colour pickers for the selected cells (kept hand-built / filter) |
| 444 | Style Solid | 样式 实线 | submenu ▸ | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | border sides / weight / style / colour pickers for the selected cells (kept hand-built / filter) |
| 445 | Color | 颜色 | submenu ▸ | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | border sides / weight / style / colour pickers for the selected cells (kept hand-built / filter) |
| 446 | Color | 颜色 | button | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | border sides / weight / style / colour pickers for the selected cells (kept hand-built / filter) |

### Ribbon > Table Design > Table Color ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 447 | colour/swatch grid (7 swatches: theme colours 10×6 + standard 10, or highlight 15) | 颜色网格 | gallery | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | colour picker (filter) |

### Ribbon > Table Layout (contextual) > Align

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 448 | Align Top Left | 靠上左对齐 | toggle | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | cell alignment (vertical + horizontal) on the selected cells (kept hand-built / filter) |
| 449 | Align Top Center | 靠上居中 | toggle | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | cell alignment (vertical + horizontal) on the selected cells (kept hand-built / filter) |
| 450 | Align Top Right | 靠上右对齐 | toggle | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | cell alignment (vertical + horizontal) on the selected cells (kept hand-built / filter) |
| 451 | Align Center Left | 居中左对齐 | toggle | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | cell alignment (vertical + horizontal) on the selected cells (kept hand-built / filter) |
| 452 | Align Center | 居中对齐 | toggle | few | occasional | D, T, n/doc | FO | **CODE** | kept hand-built |
| 453 | Align Center Right | 居中右对齐 | toggle | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | cell alignment (vertical + horizontal) on the selected cells (kept hand-built / filter) |
| 454 | Align Bottom Left | 靠下左对齐 | toggle | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | cell alignment (vertical + horizontal) on the selected cells (kept hand-built / filter) |
| 455 | Align Bottom Center | 靠下居中 | toggle | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | cell alignment (vertical + horizontal) on the selected cells (kept hand-built / filter) |
| 456 | Align Bottom Right | 靠下右对齐 | toggle | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | cell alignment (vertical + horizontal) on the selected cells (kept hand-built / filter) |

### Ribbon > Table Layout (contextual) > Cell Size

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 457 | 1.3" | 3.302 厘米 | spin box | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | Width spin box (continuous value: filter) |
| 458 | Distribute Rows | 分布行 | button | few | occasional | contextual tab, only when a table is selected; table users only | FO | **AI** | op edit_table {action:'distribute_rows'|'distribute_columns'} |
| 459 | Distribute Columns | 分布列 | button | few | occasional | contextual tab, only when a table is selected; table users only | FO | **AI** | op edit_table {action:'distribute_rows'|'distribute_columns'} |

### Ribbon > Table Layout (contextual) > Data

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 460 | Sort Ascending | 升序排序 | button | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | kept hand-built |
| 461 | Sort Descending | 降序排序 | button | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | kept hand-built |
| 462 | Pin Rows | 固定行 | button | few | occasional | contextual tab, only when a table is selected; table users only | FO | **AI** | op edit_table {action:'pin_rows'|'unpin_rows'} = repeat as header row on each page (w:tblHeader) |
| 463 | Unpin Rows | 取消固定行 | button | few | occasional | contextual tab, only when a table is selected; table users only; disabled in the blank test doc | FO | **AI** | op edit_table {action:'pin_rows'|'unpin_rows'} = repeat as header row on each page (w:tblHeader) |

### Ribbon > Table Layout (contextual) > Merge

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 464 | Merge | 合并 | button | many | occasional | contextual tab, only when a table is selected; table users only; disabled in the blank test doc | MO | **CODE** | kept hand-built |
| 465 | Split | 拆分 | button | many | occasional | contextual tab, only when a table is selected; table users only | MO | **CODE** | kept hand-built |

### Ribbon > Table Layout (contextual) > Rows & Columns

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 466 | Select | 选择 | dropdown | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | kept hand-built |
| 467 | Delete | 删除 | dropdown | many | occasional | contextual tab, only when a table is selected; table users only | MO | **CODE** | kept hand-built |
| 468 | Insert | 插入 | dropdown | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |

### Ribbon > Table Layout (contextual) > Table

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 469 | Edit Table Alt Text | 编辑表格替换文字 | button | few | occasional | contextual tab, only when a table is selected; table users only | FO | **AI** | Claude writes alt text for the table from its content (dialog Title / Description shows the draft first) (op edit_table {action:'alt_text'}) |

### Ribbon > Table Layout (contextual) > Width:

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 470 | 0.208" | 0.529 厘米 | spin box | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | Height spin box (continuous value: filter) |

### Ribbon > Table Layout > Delete ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 471 | Delete Table | 删除表格 | menu item | many | occasional | contextual tab, only when a table is selected; table users only | MO | **CODE** | kept hand-built |
| 472 | Delete Column | 删除列 | menu item | many | occasional | contextual tab, only when a table is selected; table users only | MO | **CODE** | kept hand-built |
| 473 | Delete Row | 删除行 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | picker / dialog control (filter) |
| 474 | Delete Cells | 删除单元格 | menu item | many | occasional | contextual tab, only when a table is selected; table users only | MO | **CODE** | kept hand-built |

### Ribbon > Table Layout > Insert ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 475 | Insert Row Above | 在上方插入行 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 476 | Insert Row Below | 在下方插入行 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 477 | Insert Column Left | 在左侧插入列 | menu item | many | occasional | contextual tab, only when a table is selected; table users only | MO | **CODE** | kept hand-built |
| 478 | Insert Column Right | 在右侧插入列 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |

### Ribbon > Table Layout > Select ▾

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 479 | Select Table | 选择表格 | menu item | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | kept hand-built |
| 480 | Select Column | 选择列 | menu item | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | kept hand-built |
| 481 | Select Row | 选择行 | menu item | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | kept hand-built |
| 482 | Select Cell | 选择单元格 | menu item | few | occasional | contextual tab, only when a table is selected; table users only | FO | **CODE** | kept hand-built |

### Ribbon > Header & Footer (contextual) > Close

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 483 | Close Preview | 关闭预览 | button | few | occasional | needs a tab switch; academic/long-document users; once per document | FO | **CODE** | kept hand-built |

### Ribbon > Header & Footer (contextual) > Different First Page

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 484 | Different First Page | 首页不同 | checkbox | few | occasional | needs a tab switch; academic/long-document users; once per document | FO | **CODE** | kept hand-built |

### Ribbon > Header & Footer (contextual) > Different Odd & Even Pages

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 485 | Different Odd & Even Pages | 奇偶页不同 | checkbox | few | occasional | needs a tab switch; academic/long-document users; once per document | FO | **CODE** | kept hand-built |

### Ribbon > Header & Footer (contextual) > Navigate

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 486 | Go to Header | 转到页眉 | button | few | occasional | needs a tab switch; academic/long-document users; once per document; disabled in the blank test doc | FO | **CODE** | kept hand-built |
| 487 | Go to Footer | 转到页脚 | button | few | occasional | needs a tab switch; academic/long-document users; once per document | FO | **CODE** | kept hand-built |
| 488 | Previous | 上一页 | button | few | occasional | needs a tab switch; academic/long-document users; once per document; disabled in the blank test doc | FO | **CODE** | kept hand-built |
| 489 | Next | 下一页 | button | few | occasional | needs a tab switch; academic/long-document users; once per document; disabled in the blank test doc | FO | **CODE** | kept hand-built |

### Ribbon > Header & Footer (contextual) > Remove

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 490 | Remove Headers | 删除页眉 | button | few | occasional | needs a tab switch; academic/long-document users; once per document | FO | **CODE** | kept hand-built |
| 491 | Remove Footers | 删除页脚 | button | few | occasional | needs a tab switch; academic/long-document users; once per document | FO | **CODE** | kept hand-built |

### Ribbon submenu > Accept menu

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 492 | Accept and Move to Next | 接受并移到下一条 | menu item | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | kept hand-built |
| 493 | Accept All Changes | 接受所有更改 | menu item | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | kept hand-built |

### Ribbon submenu > Border Padding

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 494 | 0 pt | 0 行 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border padding picker (filter) |
| 495 | 1 pt | 1 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border padding picker (filter) |
| 496 | 2 pt | 2 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border padding picker (filter) |
| 497 | 3 pt | 3 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border padding picker (filter) |
| 498 | 4 pt | 4 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border padding picker (filter) |
| 499 | 5 pt | 5 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border padding picker (filter) |
| 500 | 6 pt | 6 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border padding picker (filter) |
| 501 | 7 pt | 7 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border padding picker (filter) |
| 502 | 8 pt | 0 行 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border padding picker (filter) |
| 503 | 9 pt | 9 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border padding picker (filter) |
| 504 | 10 pt | 10 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border padding picker (filter) |

### Ribbon submenu > Border Style

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 505 | Solid | 实线 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border style picker (filter) |
| 506 | Dashed | 虚线 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border style picker (filter) |
| 507 | Dotted | 点线 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border style picker (filter) |
| 508 | Double | 双线 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border style picker (filter) |

### Ribbon submenu > Border Weight

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 509 | 0.25 pt | 0.25 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border weight picker (filter) |
| 510 | 0.5 pt | 0.5 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border weight picker (filter) |
| 511 | 0.75 pt | 0.75 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border weight picker (filter) |
| 512 | 1 pt | 1 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border weight picker (filter) |
| 513 | 1.5 pt | 1.5 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border weight picker (filter) |
| 514 | 2.25 pt | 2.25 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border weight picker (filter) |
| 515 | 3 pt | 3 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border weight picker (filter) |
| 516 | 4.5 pt | 4.5 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border weight picker (filter) |
| 517 | 6 pt | 6 pt 磅 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | border weight picker (filter) |

### Ribbon submenu > Emoji menu

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 518 | grinning face | 😀 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 519 | grinning face with smiling eyes | 😁 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 520 | face with tears of joy | 😂 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 521 | rolling on the floor laughing | 🤣 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 522 | smiling face with open mouth | 😃 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 523 | smiling face with open mouth & smiling eyes | 😄 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 524 | smiling face with open mouth & cold sweat | 😅 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 525 | smiling face with open mouth & closed eyes | 😆 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 526 | winking face | 😉 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 527 | smiling face with smiling eyes | 😊 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 528 | face savouring delicious food | 😋 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 529 | smiling face with sunglasses | 😎 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 530 | smiling face with heart-eyes | 😍 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 531 | face blowing a kiss | 😘 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 532 | kissing face | 😗 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 533 | kissing face with smiling eyes | 😙 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 534 | kissing face with closed eyes | 😚 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 535 | slightly smiling face | 🙂 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 536 | hugging face | 🤗 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 537 | thinking face | 🤔 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 538 | neutral face | 😐 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 539 | expressionless face | 😑 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 540 | face without mouth | 😶 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 541 | face with rolling eyes | 🙄 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 542 | smirking face | 😏 (表情名称) | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |
| 543 | More Emojis | 更多表情符号 | menu item | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | emoji picker (filter) |

### Ribbon submenu > Manage Default Styles

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 544 | Reset Document to Word Default Styles | 将文档重置为 Word 默认样式 | menu item | few | occasional | inside a dropdown; chosen once per document | FO | **AI** | Claude resets every paragraph to the default style formatting, keeping text and style names (op set_style + format_text clear) |

### Ribbon submenu > Markup view list

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 545 | Simple Markup | 简单标记 | button | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | kept hand-built |
| 546 | All Markup | 所有标记 | button | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | kept hand-built |

### Ribbon submenu > Page Borders Apply to

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 547 | Whole document | 整篇文档 | checkbox | few | occasional | inside a dropdown; chosen once per document | FO | **AI** | Page Borders ▸ Apply to (op page_border {apply_to}) |
| 548 | Only first page | 仅首页 | checkbox | few | occasional | inside a dropdown; chosen once per document | FO | **AI** | Page Borders ▸ Apply to (op page_border {apply_to}) |
| 549 | All except first page | 除首页外所有页 | checkbox | few | occasional | inside a dropdown; chosen once per document | FO | **AI** | Page Borders ▸ Apply to (op page_border {apply_to}) |

### Ribbon submenu > Reject menu

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 550 | Reject and Move to Next | 拒绝并移到下一条 | menu item | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | kept hand-built |
| 551 | Reject All Changes | 拒绝所有更改 | menu item | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | kept hand-built |

### Ribbon submenu > Symbol menu

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 552 | Bullet | 项目符号 | option (radio) | many | occasional | inside a dropdown; chosen once per document | MO | **CODE** | symbol picker (filter) |
| 553 | Euro Sign | 欧元符号 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 554 | Pound Sign | 英镑符号 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 555 | Yen Sign | 日元符号 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 556 | Copyright Sign | 版权符号 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 557 | Registered Sign | 注册符号 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 558 | Trade Mark Sign | 商标符号 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 559 | Plus-Minus Sign | 正负号 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 560 | Not Equal To | 不等于 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 561 | Less-Than Or Equal To | 小于或等于 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 562 | Greater-Than Or Equal To | 大于或等于 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 563 | Division Sign | 除号 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 564 | Multiplication Sign | 乘号 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 565 | Infinity | 无穷大 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 566 | Micro Sign | 微符号 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 567 | Greek Small Letter Alpha | 希腊文小写字母 Alpha | option (radio) | many | occasional | inside a dropdown; chosen once per document | MO | **CODE** | symbol picker (filter) |
| 568 | Greek Small Letter Beta | 希腊文小写字母 Beta | option (radio) | many | occasional | inside a dropdown; chosen once per document | MO | **CODE** | symbol picker (filter) |
| 569 | Greek Small Letter Pi | 希腊文小写字母 Pi | option (radio) | many | occasional | inside a dropdown; chosen once per document | MO | **CODE** | symbol picker (filter) |
| 570 | Ohm Sign | 欧姆符号 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 571 | N-Ary Summation | N 元求和 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 572 | Degree Sign | 度数符号 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 573 | Capital Letter Delta | 大写字母 Delta | option (radio) | many | occasional | inside a dropdown; chosen once per document | MO | **CODE** | symbol picker (filter) |
| 574 | White Smiling Face | 白色笑脸 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 575 | Black Heart Suit | 黑桃心 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 576 | Indian Rupee Sign | 印度卢比符号 | option (radio) | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |
| 577 | More Symbols | 更多符号 | menu item | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | symbol picker (filter) |

### Ribbon submenu > Track Changes list

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 578 | Off | 关闭 | button | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | kept hand-built |
| 579 | For Everyone | 针对所有人 | button | few | occasional | inside a dropdown; chosen once per document; net: other people (comments by others / per-author tracking) | FO | **REMOVED** | tracks other people's edits (co-authoring) |
| 580 | Just Mine | 仅我的 | button | few | occasional | inside a dropdown; chosen once per document; net: other people (comments by others / per-author tracking) | FO | **CODE** | turns tracking on for your edits (kept hand-built / filter) |

### Ribbon submenu > Zoom list

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 581 | 50% | 50% | button | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | picker / dialog control (filter) |
| 582 | 75% | 75% | button | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | picker / dialog control (filter) |
| 583 | 90% | 90% | button | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | picker / dialog control (filter) |
| 584 | 100% | 100% | button | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | kept hand-built |
| 585 | 120% | 120% | button | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | picker / dialog control (filter) |
| 586 | 150% | 150% | button | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | picker / dialog control (filter) |
| 587 | 175% | 175% | button | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | picker / dialog control (filter) |
| 588 | 200% | 200% | button | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | picker / dialog control (filter) |
| 589 | Fit | 最佳宽度 | button | few | occasional | inside a dropdown; chosen once per document | FO | **CODE** | kept hand-built |

### File menu > Create a Copy ▸

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 590 | Create a copy online | 联机创建副本 | menu item | few | occasional | File menu, rarely used; net: OneDrive storage | FO | **LOCAL** | Create a copy online → **Create a copy** in the local library ('Copy of …') |
| 591 | Download a copy | 下载副本 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |

### File menu > Export ▸

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 592 | Download as PDF | 以 PDF 格式下载 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 593 | Download as PDF with comments | 以 PDF 格式下载并提供注释 | menu item | many | occasional | File menu; once per document | MO | **CODE** | PDF with the comments numbered in the text and listed after it (kept hand-built / filter) |
| 594 | Download as ODT | 以 ODT 格式下载 | menu item | many | occasional | File menu; once per document | MO | **NOT POSSIBLE HERE (owner decides)** | not a network feature: the download allow-list of the artifact platform has no .odt, so the file cannot be saved here; not shown; listed under Cannot work here for a non-network reason for the owner to decide |
| 595 | Download as Markdown | 下载为 Markdown | menu item | many | occasional | File menu; once per document | MO | **CODE** | picker / dialog control (filter) |

### File menu > Info ▸

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 596 | Location OneDrive Documents | 地址 OneDrive Documents | menu item | few | occasional | File menu, rarely used; net: online picture sources / OneDrive picker | FO | **LOCAL** | Location: This computer › Word AI Alt library |
| 597 | OneDrive | OneDrive | menu item | few | occasional | File menu, rarely used; net: online picture sources / OneDrive picker | FO | **LOCAL** | breadcrumb 'This computer' |
| 598 | Documents | 文档 | menu item | few | occasional | File menu, rarely used | FO | **LOCAL** | breadcrumb 'Documents' (the local library) |
| 599 | Build 20261119.6 | 内部版本 20261119.6 | menu item | few | occasional | File menu, rarely used; net: Microsoft online service / legal pages | FO | **LOCAL** | Build: this app's build date |
| 600 | Terms of use | 使用条款 | menu item | few | occasional | File menu, rarely used; net: Microsoft online service / legal pages | FO | **REMOVED** | Microsoft's online terms |
| 601 | Third-party notices | 第三方通知 | menu item | few | occasional | File menu, rarely used; net: Microsoft online service / legal pages | FO | **LOCAL** | Third-party notices: the open-source libraries this app bundles (local text) |
| 602 | Consumer Health Policy | 消费者健康政策 | menu item | few | occasional | File menu, rarely used; net: Microsoft online service / legal pages | FO | **REMOVED** | Microsoft policy page |
| 603 | Privacy and cookies | 隐私和 Cookie | menu item | few | occasional | File menu, rarely used; net: Microsoft online service / legal pages | FO | **LOCAL** | Privacy: everything stays on this computer; only the text you send to Claude leaves it (local text) |
| 604 | Always open view-only | 始终打开为仅查看 | checkbox | few | occasional | File menu, rarely used | FO | **CODE** | per-document: open in Viewing mode (kept hand-built / filter) |
| 605 | Open in desktop | 在桌面版中打开 | menu item | many | occasional | File menu; once per document; net: OneDrive storage | MO | **REMOVED** | needs Microsoft's desktop app and OneDrive |

### File menu > New ▸

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 606 | Blank document | 空白文档 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 607 | Browse templates | 浏览模板 | menu item | few | occasional | File menu, rarely used; net: cloud content (fonts/templates/links) | FO | **LOCAL** | Browse templates → start page template carousel (bundled) |

### File menu > Open ▸

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 608 | View all files | 查看所有文件 | menu item | few | occasional | File menu, rarely used; net: OneDrive storage | FO | **LOCAL** | View all files → start page, My documents (local library) |
| 609 | Open files from this device | 从此设备打开文件 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 610 | recent files list (N items) | 最近文件 | menu items | few | occasional | File menu, rarely used | FO | **LOCAL** | recent documents on this computer |

### File menu > Share ▸

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 611 | Share | 共享 | menu item | many | occasional | File menu; once per document; net: share links/permissions (server, other people) | MO | **LOCAL** | Share ▸ Share → Share a copy dialog (download / PDF / copy contents) |
| 612 | Copy link to this document | 复制指向此文档的链接 | menu item | few | occasional | File menu, rarely used; net: share links/permissions (server, other people) | FO | **REMOVED** | share link / embed / permissions need a server and other people |
| 613 | Embed this document | 嵌入此文档 | menu item | few | occasional | File menu, rarely used; net: share links/permissions (server, other people) | FO | **REMOVED** | share link / embed / permissions need a server and other people |
| 614 | Manage Access | 管理访问权限 | menu item | few | occasional | File menu, rarely used; net: share links/permissions (server, other people) | FO | **REMOVED** | share link / embed / permissions need a server and other people |

### Mini toolbar

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 615 | Font Name | 字体名称 | combobox | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 616 | Font Size | 字号 | combobox | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 617 | Bold | 加粗 | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 618 | Italic | 倾斜 | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 619 | Underline | 下划线 | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 620 | Font Color Red | 字体颜色 红色 | split button | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 621 | Text Highlight Color Yellow | 文本高亮颜色 黄色 | split button | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 622 | Format Painter | 格式刷 | toggle | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 623 | Bullets | 项目符号 | split button | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 624 | Headings and Other Styles | 标题和其他样式 | dropdown | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 625 | New Comment | 新建批注 | button | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |

### Mini toolbar (in table)

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 626 | Insert | 插入 | dropdown | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 627 | Delete | 删除 | dropdown | many | occasional | right-click/selection path, every session | MO | **CODE** | kept hand-built |

### Selection margin

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 628 | New Comment (floating button beside a selection) | 新建批注 | button | few | occasional | X | FO | **CODE** | floating New Comment button in the right margin beside a selection (hidden in Viewing mode) (kept hand-built / filter) |

### Context menu: right-click in table cell

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 629 | Cut | 剪切 | menu item | many | frequent | D; on the typical write-format-share path; used many times per document; disabled in the blank test doc | MF | **CODE** |  |
| 630 | Copy | 复制 | menu item | many | frequent | D; on the typical write-format-share path; used many times per document; disabled in the blank test doc | MF | **CODE** |  |
| 631 | Copy as Markdown | 复制为 Markdown | menu item | few | occasional | right-click menu, rarely chosen; disabled in the blank test doc | FO | **CODE** | copies the selection as Markdown (exact output: filter) |
| 632 | Paste | 粘贴 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 633 | Paste Text Only | 仅粘贴文本 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 634 | Paste With Merge Formatting | 粘贴(合并格式) | menu item | few | occasional | right-click/selection path, every session | FO | **CODE** | picker / dialog control (filter) |
| 635 | Paste from Markdown | 从 Markdown 粘贴 | menu item | few | occasional | right-click/selection path, every session; disabled in the blank test doc | FO | **CODE** | picker / dialog control (filter) |
| 636 | Insert | 插入 | submenu ▸ | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 637 | Delete | 删除 | submenu ▸ | many | occasional | right-click/selection path, every session | MO | **CODE** | kept hand-built |
| 638 | Split | 拆分 | menu item | few | occasional | right-click menu, rarely chosen | FO | **CODE** | kept hand-built |
| 639 | Sort | 排序 | menu item | few | occasional | right-click menu, rarely chosen | FO | **CODE** | kept hand-built |
| 640 | Pin Rows | 固定行 | menu item | few | occasional | right-click menu, rarely chosen | FO | **AI** | op edit_table {action:'pin_rows'} |
| 641 | Distribute | 分布 | submenu ▸ | few | occasional | right-click menu, rarely chosen | FO | **AI** | Distribute ▸ Distribute Rows / Distribute Columns (op edit_table) |
| 642 | Translate | 翻译 | menu item | few | occasional | right-click menu, rarely chosen; net: Microsoft Translator service | FO | **AI** | Translate ▸ Translate Selection / Translate Document (Claude) |
| 643 | Set Proofing Language | 设置校对语言 | menu item | few | occasional | right-click menu, rarely chosen | FO | **CODE** | Language dialog (kept hand-built / filter) |
| 644 | Paragraph Options | 段落选项 | menu item | few | occasional | right-click menu, rarely chosen | FO | **CODE** | kept hand-built |
| 645 | Link | 链接 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 646 | New Comment | 新建批注 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 647 | Insert Row Above | 在上方插入行 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 648 | Insert Row Below | 在下方插入行 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 649 | Insert Column Left | 在左侧插入列 | menu item | many | occasional | right-click/selection path, every session | MO | **CODE** | kept hand-built |
| 650 | Insert Column Right | 在右侧插入列 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 651 | Delete Table | 删除表格 | menu item | many | occasional | right-click/selection path, every session | MO | **CODE** | picker / dialog control (filter) |
| 652 | Delete Column | 删除列 | menu item | many | occasional | right-click/selection path, every session | MO | **CODE** | picker / dialog control (filter) |
| 653 | Delete Row | 删除行 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | picker / dialog control (filter) |
| 654 | Delete Cells | 删除单元格 | menu item | many | occasional | right-click/selection path, every session | MO | **CODE** | picker / dialog control (filter) |

### Context menu: right-click on misspelled word

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 655 | Spelling | 拼写 | submenu ▸ | many | frequent | D, T, n/doc | MF | **AI** | Spelling ▸ suggestions come from Claude for the word under the pointer; no local dictionary exists in the browser, so this many+frequent row cannot be code. Shift+right-click shows the browser's own spelling menu as a fallback |
| 656 | Open Suggestion | 打开建议 | menu item | few | occasional | right-click menu, rarely chosen | FO | **AI** | Open Suggestion (Alt+Down): opens the Editor card for the word, suggestion from Claude |
| 657 | Cut | 剪切 | menu item | many | frequent | D; on the typical write-format-share path; used many times per document; disabled in the blank test doc | MF | **CODE** |  |
| 658 | Copy | 复制 | menu item | many | frequent | D; on the typical write-format-share path; used many times per document; disabled in the blank test doc | MF | **CODE** |  |
| 659 | Copy as Markdown | 复制为 Markdown | menu item | few | occasional | right-click menu, rarely chosen; disabled in the blank test doc | FO | **CODE** | copies the selection as Markdown (exact output: filter) |
| 660 | Paste | 粘贴 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 661 | Paste Text Only | 仅粘贴文本 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 662 | Paste With Merge Formatting | 粘贴(合并格式) | menu item | few | occasional | right-click/selection path, every session | FO | **CODE** | picker / dialog control (filter) |
| 663 | Paste from Markdown | 从 Markdown 粘贴 | menu item | few | occasional | right-click/selection path, every session; disabled in the blank test doc | FO | **CODE** | picker / dialog control (filter) |
| 664 | Translate | 翻译 | menu item | few | occasional | right-click menu, rarely chosen; net: Microsoft Translator service | FO | **AI** | Translate ▸ Translate Selection / Translate Document (Claude) |
| 665 | Set Proofing Language | 设置校对语言 | menu item | few | occasional | right-click menu, rarely chosen | FO | **CODE** | Language dialog (kept hand-built / filter) |
| 666 | Paragraph Options | 段落选项 | menu item | few | occasional | right-click menu, rarely chosen | FO | **CODE** | kept hand-built |
| 667 | Link | 链接 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 668 | New Comment | 新建批注 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |

### Context menu: right-click on selection

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 669 | Cut | 剪切 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 670 | Copy | 复制 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 671 | Copy as Markdown | 复制为 Markdown | menu item | few | occasional | right-click menu, rarely chosen | FO | **CODE** | copies the selection as Markdown (exact output: filter) |
| 672 | Paste | 粘贴 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 673 | Paste Text Only | 仅粘贴文本 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 674 | Paste With Merge Formatting | 粘贴(合并格式) | menu item | few | occasional | right-click/selection path, every session | FO | **CODE** | picker / dialog control (filter) |
| 675 | Paste from Markdown | 从 Markdown 粘贴 | menu item | few | occasional | right-click/selection path, every session; disabled in the blank test doc | FO | **CODE** | picker / dialog control (filter) |
| 676 | Translate | 翻译 | menu item | few | occasional | right-click menu, rarely chosen; net: Microsoft Translator service | FO | **AI** | Translate ▸ Translate Selection / Translate Document (Claude) |
| 677 | Set Proofing Language | 设置校对语言 | menu item | few | occasional | right-click menu, rarely chosen | FO | **CODE** | Language dialog (kept hand-built / filter) |
| 678 | Paragraph Options | 段落选项 | menu item | few | occasional | right-click menu, rarely chosen | FO | **CODE** | kept hand-built |
| 679 | Link | 链接 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 680 | New Comment | 新建批注 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |

### Context menu: right-click on text (no selection)

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 681 | Cut | 剪切 | menu item | many | frequent | D; on the typical write-format-share path; used many times per document; disabled in the blank test doc | MF | **CODE** |  |
| 682 | Copy | 复制 | menu item | many | frequent | D; on the typical write-format-share path; used many times per document; disabled in the blank test doc | MF | **CODE** |  |
| 683 | Copy as Markdown | 复制为 Markdown | menu item | few | occasional | right-click menu, rarely chosen; disabled in the blank test doc | FO | **CODE** | copies the selection as Markdown (exact output: filter) |
| 684 | Paste | 粘贴 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 685 | Paste Text Only | 仅粘贴文本 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 686 | Paste With Merge Formatting | 粘贴(合并格式) | menu item | few | occasional | right-click/selection path, every session | FO | **CODE** | picker / dialog control (filter) |
| 687 | Paste from Markdown | 从 Markdown 粘贴 | menu item | few | occasional | right-click/selection path, every session; disabled in the blank test doc | FO | **CODE** | picker / dialog control (filter) |
| 688 | Translate | 翻译 | menu item | few | occasional | right-click menu, rarely chosen; net: Microsoft Translator service | FO | **AI** | Translate ▸ Translate Selection / Translate Document (Claude) |
| 689 | Set Proofing Language | 设置校对语言 | menu item | few | occasional | right-click menu, rarely chosen | FO | **CODE** | Language dialog (kept hand-built / filter) |
| 690 | Paragraph Options | 段落选项 | menu item | few | occasional | right-click menu, rarely chosen | FO | **CODE** | kept hand-built |
| 691 | Link | 链接 | menu item | many | frequent | D, T, n/doc | MF | **CODE** |  |
| 692 | New Comment | 新建批注 | menu item | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |

### Dialog (from status bar): 100%

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 693 | Zoom to | 缩放 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Zoom dialog (kept hand-built / filter) |
| 694 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | Zoom dialog (kept hand-built / filter) |
| 695 | on | 缩放比例 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Zoom dialog (kept hand-built / filter) |
| 696 | Page Width: on | 页宽 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Zoom dialog (kept hand-built / filter) |
| 697 | 200%: on | 200% | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Zoom dialog (kept hand-built / filter) |
| 698 | 150%: on | 150% | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Zoom dialog (kept hand-built / filter) |
| 699 | 125%: on | 125% | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Zoom dialog (kept hand-built / filter) |
| 700 | 100%: on | 100% | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Zoom dialog (kept hand-built / filter) |
| 701 | 75%: on | 75% | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Zoom dialog (kept hand-built / filter) |
| 702 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | Zoom dialog (kept hand-built / filter) |
| 703 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | Zoom dialog (kept hand-built / filter) |

### Dialog (from status bar): 22 words

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 704 | Document stats | 文档统计 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Document stats dialog: Counts, Time (reading / speaking), Readability (kept hand-built / filter) |
| 705 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | picker / dialog control (filter) |
| 706 | Editor score is 0, number of total Editor suggestions is 1. See 1 suggestion | 编辑器分数为0，编辑器建议总数为 1。请查阅 1 个建议 | button | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **LOCAL** | Readability computed on this computer (Flesch reading ease, sentence length); 'See suggestions' opens the Editor pane (Claude) |
| 707 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | picker / dialog control (filter) |

### Dialog (from status bar): English (U.S.)

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 708 | Language | 语言 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Language dialog (lang attribute; auto-detection = follow the text; no-proof = spellcheck off for that text) (kept hand-built / filter) |
| 709 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | Language dialog (lang attribute; auto-detection = follow the text; no-proof = spellcheck off for that text) (kept hand-built / filter) |
| 710 | Change proofing language for: on | 更改校对语言: 当前文档 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Language dialog (lang attribute; auto-detection = follow the text; no-proof = spellcheck off for that text) (kept hand-built / filter) |
| 711 | Selected text: on | 所选文本 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Language dialog (lang attribute; auto-detection = follow the text; no-proof = spellcheck off for that text) (kept hand-built / filter) |
| 712 | Turn on language auto-detection for all your documents | 为所有文档启用语言自动检测 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Language dialog (lang attribute; auto-detection = follow the text; no-proof = spellcheck off for that text) (kept hand-built / filter) |
| 713 | Don't check spelling or grammar | 不检查拼写或语法 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Language dialog (lang attribute; auto-detection = follow the text; no-proof = spellcheck off for that text) (kept hand-built / filter) |
| 714 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | Language dialog (lang attribute; auto-detection = follow the text; no-proof = spellcheck off for that text) (kept hand-built / filter) |
| 715 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | Language dialog (lang attribute; auto-detection = follow the text; no-proof = spellcheck off for that text) (kept hand-built / filter) |

### Dialog/pane: AutoCorrect Options

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 716 | AutoCorrect Options | 自动更正选项 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | AutoCorrect Options (as-you-type replacement runs in code: typing is continuous) (kept hand-built / filter) |
| 717 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | AutoCorrect Options (as-you-type replacement runs in code: typing is continuous) (kept hand-built / filter) |
| 718 | Replace text as you type | 键入时自动替换 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | AutoCorrect Options (as-you-type replacement runs in code: typing is continuous) (kept hand-built / filter) |
| 719 | Capitalize first letter of sentences | 句首字母大写 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | AutoCorrect Options (as-you-type replacement runs in code: typing is continuous) (kept hand-built / filter) |
| 720 | Replace ordinals (1st) with superscript | 序号(1st)替换为上标 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | AutoCorrect Options (as-you-type replacement runs in code: typing is continuous) (kept hand-built / filter) |
| 721 | Replace hyphens (--) with dash (—) | 连字符(--)替换为破折号(—) | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | AutoCorrect Options (as-you-type replacement runs in code: typing is continuous) (kept hand-built / filter) |
| 722 | Replace fractions (1/2) with fraction character (½) | 分数(1/2)替换为分数字符(½) | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | AutoCorrect Options (as-you-type replacement runs in code: typing is continuous) (kept hand-built / filter) |
| 723 | "Straight quotes" with “smart quotes” | 直引号替换为弯引号 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | AutoCorrect Options (as-you-type replacement runs in code: typing is continuous) (kept hand-built / filter) |
| 724 | Replace markdown syntax with formatted text | 将 Markdown 语法替换为带格式的文本 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | AutoCorrect Options (as-you-type replacement runs in code: typing is continuous) (kept hand-built / filter) |
| 725 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | AutoCorrect Options (as-you-type replacement runs in code: typing is continuous) (kept hand-built / filter) |
| 726 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | AutoCorrect Options (as-you-type replacement runs in code: typing is continuous) (kept hand-built / filter) |

### Dialog/pane: Check Accessibility

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 727 | Check Accessibility | 检查辅助功能 | toggle | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **CODE** | pane toggle (kept hand-built / filter) |
| 728 | Recheck | 重新检查 | button | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **CODE** | re-runs the local checks (kept hand-built / filter) |
| 729 | Missing alt text - 0 issues | 缺少可选文字 - 0 个问题 | button | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc; net: Microsoft Editor service (cloud proofing) | FO | **AI** | local check counts the issues; clicking an issue selects it and offers **Fix with Claude** (alt text: op images {alt}; table header: edit_table header_row; headings: set_style; merged cells: split; link text: format_text link + set_text; contrast: format_text color) |
| 730 | Missing table header - 0 issues | 缺少表格标题 - 0 个问题 | button | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc; net: Microsoft Editor service (cloud proofing) | FO | **AI** | local check counts the issues; clicking an issue selects it and offers **Fix with Claude** (alt text: op images {alt}; table header: edit_table header_row; headings: set_style; merged cells: split; link text: format_text link + set_text; contrast: format_text color) |
| 731 | Restricted access - 0 issues | 受限访问 - 0 个问题 | button | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc; net: Microsoft Editor service (cloud proofing) | FO | **LOCAL** | Restricted access is an Information Rights Management check (server); kept as the local note '0 issues — this file has no access restrictions' |
| 732 | No headings in document - 0 issues | 文档中无标题 - 0 个问题 | button | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc; net: Microsoft Editor service (cloud proofing) | FO | **AI** | local check counts the issues; clicking an issue selects it and offers **Fix with Claude** (alt text: op images {alt}; table header: edit_table header_row; headings: set_style; merged cells: split; link text: format_text link + set_text; contrast: format_text color) |
| 733 | Use of merged or split cells - 0 issues | 使用合并单元格或拆分单元格 - 0 个问题 | button | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc; net: Microsoft Editor service (cloud proofing) | FO | **AI** | local check counts the issues; clicking an issue selects it and offers **Fix with Claude** (alt text: op images {alt}; table header: edit_table header_row; headings: set_style; merged cells: split; link text: format_text link + set_text; contrast: format_text color) |
| 734 | Unclear hyperlink text - 0 issues | 超链接文本不明确 - 0 个问题 | button | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc; net: Microsoft Editor service (cloud proofing) | FO | **AI** | local check counts the issues; clicking an issue selects it and offers **Fix with Claude** (alt text: op images {alt}; table header: edit_table header_row; headings: set_style; merged cells: split; link text: format_text link + set_text; contrast: format_text color) |
| 735 | Hard-to-read text contrast - 0 issues | 难以阅读的文本对比度 - 0 个问题 | button | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc; net: Microsoft Editor service (cloud proofing) | FO | **AI** | local check counts the issues; clicking an issue selects it and offers **Fix with Claude** (alt text: op images {alt}; table header: edit_table header_row; headings: set_style; merged cells: split; link text: format_text link + set_text; contrast: format_text color) |
| 736 | Editor | 编辑器 | tab | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **CODE** | pane rail tabs (Editor / Accessibility Assistant) (kept hand-built / filter) |
| 737 | Accessibility Assistant | 辅助功能助手 | tab | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **CODE** | pane rail tabs (Editor / Accessibility Assistant) (kept hand-built / filter) |

### Dialog/pane: Create New Style

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 738 | Create New Style from Selection | 从所选内容创建新样式 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | Create New Style from Selection: dialog first, then Claude (op create_style {name, from}) |
| 739 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | picker / dialog control (filter) |
| 740 | Name | 名称 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | kept hand-built |
| 741 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | picker / dialog control (filter) |
| 742 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | picker / dialog control (filter) |

### Dialog/pane: Custom Margins

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 743 | Margins | 页边距 | dialog title | many | occasional | D, T, n/doc | MO | **CODE** | Margins dialog (kept hand-built / filter) |
| 744 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | Margins dialog (kept hand-built / filter) |
| 745 | Top: 1" | 上: 1" | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Margins dialog (kept hand-built / filter) |
| 746 | Bottom: 1" | 下: 1" | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Margins dialog (kept hand-built / filter) |
| 747 | Left: 1" | 左: 1" | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Margins dialog (kept hand-built / filter) |
| 748 | Right: 1" | 右: 1" | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Margins dialog (kept hand-built / filter) |
| 749 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | Margins dialog (kept hand-built / filter) |
| 750 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | Margins dialog (kept hand-built / filter) |

### Dialog/pane: Custom Page Size

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 751 | Paper Size | 纸张大小 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paper Size dialog (kept hand-built / filter) |
| 752 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | Paper Size dialog (kept hand-built / filter) |
| 753 | Width: 8.5" | 宽度: 8.5" | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paper Size dialog (kept hand-built / filter) |
| 754 | Height: 11" | 高度: 11" | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paper Size dialog (kept hand-built / filter) |
| 755 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | Paper Size dialog (kept hand-built / filter) |
| 756 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | Paper Size dialog (kept hand-built / filter) |

### Dialog/pane: Define New Bullet

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 757 | Symbol | 符号 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Symbol dialog (font + character grid) (kept hand-built / filter) |
| 758 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | Symbol dialog (font + character grid) (kept hand-built / filter) |
| 759 | Font: | 字体: | combobox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Symbol dialog (font + character grid) (kept hand-built / filter) |

### Dialog/pane: Editor Settings

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 760 | Microsoft Editor Settings | 编辑器设置 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **LOCAL** | Editor Settings dialog (local) |
| 761 | Close (×) | 关闭 | button | many | occasional | dialog chrome; net: Microsoft Editor service (cloud proofing) | MO | **CODE** | picker / dialog control (filter) |
| 762 | Settings for: English (United States) | 设置对象: 英语(美国) | combobox | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **LOCAL** | proofing language for Editor (Claude) and browser spelling |
| 763 | Download details | 下载详细信息 | link | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **REMOVED** | downloads Microsoft's language details (online) |
| 764 | Spelling | 拼写 | switch | many | frequent | D, T, n/doc; net: Microsoft Editor service (cloud proofing) | MF | **CODE** | browser spell check on/off (as-you-type underlines) |
| 765 | Grammar | 语法 | switch | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **LOCAL** | Grammar suggestions from Claude in the Editor pane on/off |
| 766 | Reset to default | 重置为默认值 | button | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc; net: Microsoft Editor service (cloud proofing) | FO | **CODE** | picker / dialog control (filter) |
| 767 | OK | 确定 | button | many | occasional | dialog chrome; net: Microsoft Editor service (cloud proofing) | MO | **CODE** | picker / dialog control (filter) |
| 768 | Cancel | 取消 | button | many | occasional | dialog chrome; net: Microsoft Editor service (cloud proofing) | MO | **CODE** | picker / dialog control (filter) |

### Dialog/pane: Editor pane

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 769 | More Options | 更多选项 | dropdown | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **CODE** | More Options ▸ Resize (pane width) (kept hand-built / filter) |
| 770 | Close | 关闭 | button | many | occasional | dialog chrome; net: Microsoft Editor service (cloud proofing) | MO | **CODE** | kept hand-built |

### Dialog/pane: Find pane

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 771 | Hide Navigation Pane | 隐藏导航窗格 | button | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Navigation pane (kept hand-built / filter) |
| 772 | Headings | 标题 | tab | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Navigation pane (kept hand-built / filter) |
| 773 | Find | 查找 | tab | many | frequent | D, T, n/doc | MF | **CODE** | Navigation pane |
| 774 | Replace | 替换 | tab | many | frequent | D, T, n/doc | MF | **CODE** | Navigation pane |
| 775 | Navigation: Search in document | 在文档中搜索 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Navigation pane (kept hand-built / filter) |
| 776 | Clear search | 清除搜索 | button | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Clear search (×) inside the search box, shown once there is text (kept hand-built / filter) |
| 777 | Filter | 筛选器 | dropdown | few | occasional | inside a dialog/pane; reached via launcher or menu; net: other people (comments by others / per-author tracking) | FO | **CODE** | Find options: Match case, Whole words only (local; no people filter) |
| 778 | Previous Search Result | 上一个搜索结果 | button | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Navigation pane (kept hand-built / filter) |
| 779 | Next Search Result | 下一个搜索结果 | button | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Navigation pane (kept hand-built / filter) |
| 780 | This is a sample paragraph with some words for testing the context menu and the | (搜索结果卡片) | button | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Navigation pane (kept hand-built / filter) |

### Dialog/pane: Insert Link dialog

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 781 | Link | 链接 | dialog title | many | occasional | D, T, n/doc | MO | **CODE** | Insert Link dialog (kept hand-built / filter) |
| 782 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | Insert Link dialog (kept hand-built / filter) |
| 783 | Display text: | 显示文字: | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Insert Link dialog (kept hand-built / filter) |
| 784 | Enter Link | 输入链接 | tab | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Insert Link dialog (kept hand-built / filter) |
| 785 | Headings and Bookmarks | 标题和书签 | tab | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Insert Link dialog (kept hand-built / filter) |
| 786 | Display text: Enter Link | 显示文字: Enter Link | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Insert Link dialog (kept hand-built / filter) |
| 787 | Insert | 插入 | button | many | occasional | D; on the typical write-format-share path; used many times per document; disabled in the blank test doc | MO | **CODE** | Insert Link dialog (kept hand-built / filter) |
| 788 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | Insert Link dialog (kept hand-built / filter) |

### Dialog/pane: Line Numbering Options

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 789 | Line Numbers | 行号 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | Line Numbers dialog: options first, then Claude (op line_numbers {start, count_by, from_text, mode}) |
| 790 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | picker / dialog control (filter) |
| 791 | Start at: 1 | 起始编号: 1 | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc | FO | **AI** | Line Numbers dialog option (sent with the request) |
| 792 | From text: Auto | 距正文: Auto | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc | FO | **AI** | Line Numbers dialog option (sent with the request) |
| 793 | Count by: 1 | 行号间隔: 1 | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc | FO | **AI** | Line Numbers dialog option (sent with the request) |
| 794 | Numbering: on | 编号: 连续 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc | FO | **AI** | Line Numbers dialog option (sent with the request) |
| 795 | Restart each page: on | 每页重新编号 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc | FO | **AI** | Line Numbers dialog option (sent with the request) |
| 796 | Restart each section: on | 每节重新编号 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc | FO | **AI** | Line Numbers dialog option (sent with the request) |
| 797 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | picker / dialog control (filter) |
| 798 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | picker / dialog control (filter) |

### Dialog/pane: Manage Page Number

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 799 | Page Number Settings | 页码设置 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | Page Number Settings dialog: options first, then Claude (op header_footer {page_format, page_start}) |
| 800 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | picker / dialog control (filter) |
| 801 | Number format: 1, 2, 3, 4... | 编号格式: 1, 2, 3, 4... | combobox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | Page Number Settings option (sent with the request) |
| 802 | Page numbering: on | 页码编号 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | Page Number Settings option (sent with the request) |
| 803 | Continue from previous section: on | 续前节 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | Page Number Settings option (sent with the request) |
| 804 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | picker / dialog control (filter) |
| 805 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | picker / dialog control (filter) |

### Dialog/pane: More Colors

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 806 | Custom Colors | 自定义颜色 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Custom Colors dialog (colour field + hue, Hex, R, G, B) (kept hand-built / filter) |
| 807 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | Custom Colors dialog (colour field + hue, Hex, R, G, B) (kept hand-built / filter) |
| 808 | Hex | 十六进制 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Custom Colors dialog (colour field + hue, Hex, R, G, B) (kept hand-built / filter) |
| 809 | Red | 红色 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Custom Colors dialog (colour field + hue, Hex, R, G, B) (kept hand-built / filter) |
| 810 | Green | 绿色 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Custom Colors dialog (colour field + hue, Hex, R, G, B) (kept hand-built / filter) |
| 811 | Blue | 蓝色 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Custom Colors dialog (colour field + hue, Hex, R, G, B) (kept hand-built / filter) |
| 812 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | Custom Colors dialog (colour field + hue, Hex, R, G, B) (kept hand-built / filter) |
| 813 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | Custom Colors dialog (colour field + hue, Hex, R, G, B) (kept hand-built / filter) |

### Dialog/pane: More Columns

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 814 | Columns | 列 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | kept hand-built |
| 815 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | picker / dialog control (filter) |
| 816 | One | 一 | toggle | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | More Columns dialog option (sent with the request; op columns) |
| 817 | Two | 二 | toggle | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | More Columns dialog option (sent with the request; op columns) |
| 818 | Three | 三 | toggle | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | More Columns dialog option (sent with the request; op columns) |
| 819 | Left | 左 | toggle | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | More Columns dialog option (sent with the request; op columns) |
| 820 | Right | 右 | toggle | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | More Columns dialog option (sent with the request; op columns) |
| 821 | Number of columns: 1 | 列数: 1 | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | More Columns dialog option (sent with the request; op columns) |
| 822 | 1: 6.5" | 宽度和间距 | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | More Columns dialog option (sent with the request; op columns) |
| 823 | Equal column width | 栏宽相等 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | More Columns dialog option (sent with the request; op columns) |
| 824 | Line between | 分隔线 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **AI** | More Columns dialog option (sent with the request; op columns) |
| 825 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | picker / dialog control (filter) |
| 826 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | picker / dialog control (filter) |

### Dialog/pane: Page Color More

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 827 | Custom Colors | 自定义颜色 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Custom Colors dialog (kept hand-built / filter) |
| 828 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | Custom Colors dialog (kept hand-built / filter) |
| 829 | Hex | 十六进制 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Custom Colors dialog (kept hand-built / filter) |
| 830 | Red | 红色 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Custom Colors dialog (kept hand-built / filter) |
| 831 | Green | 绿色 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Custom Colors dialog (kept hand-built / filter) |
| 832 | Blue | 蓝色 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Custom Colors dialog (kept hand-built / filter) |
| 833 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | Custom Colors dialog (kept hand-built / filter) |
| 834 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | Custom Colors dialog (kept hand-built / filter) |

### Dialog/pane: Paragraph Options dialog

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 835 | Paragraph | 段落 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 836 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | Paragraph dialog (kept hand-built) |
| 837 | Alignment: Left | 对齐: Left | combobox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 838 | Before text: 0" | 文本之前: 0" | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 839 | After text: 0" | 文本之后: 0" | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 840 | Special: (none) | 特殊: (none) | combobox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 841 | Before: 0 pt | 段前: 0 pt | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 842 | After: 8 pt | 段后: 8 pt | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 843 | Line spacing: Multiple | 行距: Multiple | combobox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 844 | At: 1.16 | 设置值: 1.16 | spin box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 845 | Don't add space between paragraphs of the same style | 不要在相同样式的段落间增加间距 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 846 | Keep with next | 与下段同页 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 847 | Widow/Orphan control | 孤行控制 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 848 | Keep lines together | 段中不分页 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 849 | Page break before | 段前分页 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 850 | Tab Stop Options | 制表位选项 | button | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Paragraph dialog (kept hand-built) |
| 851 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | Paragraph dialog (kept hand-built) |
| 852 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | Paragraph dialog (kept hand-built) |

### Dialog/pane: Replace

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 853 | Replace with | 替换为 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | kept hand-built |
| 854 | Replace | 替换 | button | few | occasional | D, T, n/doc | FO | **CODE** | kept hand-built |
| 855 | Replace All | 全部替换 | button | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | kept hand-built |

### Dialog/pane: Set Proofing Language

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 856 | Language | 语言 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Language dialog (kept hand-built / filter) |
| 857 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | Language dialog (kept hand-built / filter) |
| 858 | Change proofing language for: on | 更改校对语言: 当前文档 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Language dialog (kept hand-built / filter) |
| 859 | Selected text: on | 所选文本 | text box | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Language dialog (kept hand-built / filter) |
| 860 | Turn on language auto-detection for all your documents | 为所有文档启用语言自动检测 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Language dialog (kept hand-built / filter) |
| 861 | Don't check spelling or grammar | 不检查拼写或语法 | checkbox | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Language dialog (kept hand-built / filter) |
| 862 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | Language dialog (kept hand-built / filter) |
| 863 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | Language dialog (kept hand-built / filter) |

### Dialog/pane: Spelling & Grammar

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 864 | the | (拼写建议) | dropdown | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **AI** | suggestion buttons from Claude |
| 865 | Ignore All | 全部忽略 | dropdown | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **LOCAL** | Ignore All adds to the local ignore list |
| 866 | More options | 更多选项 | dropdown | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **CODE** | More options ▸ Add to dictionary / See more (local) (kept hand-built / filter) |
| 867 | Previous issue | 上一个问题 | dropdown | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc; net: Microsoft Editor service (cloud proofing) | FO | **CODE** | step through Claude's issues (kept hand-built / filter) |
| 868 | Next issue | 下一个问题 | dropdown | few | occasional | inside a dialog/pane; reached via launcher or menu; disabled in the blank test doc; net: Microsoft Editor service (cloud proofing) | FO | **CODE** | step through Claude's issues (kept hand-built / filter) |

### Dialog/pane: Style Options pane

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 869 | More styles | 更多样式 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Styles pane (kept hand-built / filter) |
| 870 | Close (×) | 关闭 | button | many | occasional | dialog chrome | MO | **CODE** | Styles pane (kept hand-built / filter) |
| 871 | OK | 确定 | button | many | occasional | dialog chrome | MO | **CODE** | Styles pane (kept hand-built / filter) |
| 872 | Cancel | 取消 | button | many | occasional | dialog chrome | MO | **CODE** | Styles pane (kept hand-built / filter) |
| 873 | colour/swatch grid (90 swatches: theme colours 10×6 + standard 10, or highlight 15) | 颜色网格 | gallery | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Styles pane (kept hand-built / filter) |

### Dialog/pane: Word Count dialog

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 874 | Document stats | 文档统计 | dialog title | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **CODE** | Document stats dialog (kept hand-built / filter) |
| 875 | Close (×) | 关闭 | button | many | occasional | dialog chrome; net: Microsoft Editor service (cloud proofing) | MO | **CODE** | Document stats dialog (kept hand-built / filter) |
| 876 | Editor score is 0, number of total Editor suggestions is 1. See 1 suggestion | 编辑器分数为0，编辑器建议总数为 1。请查阅 1 个建议 | button | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Editor service (cloud proofing) | FO | **LOCAL** | readability computed locally; See suggestions → Editor (Claude) |
| 877 | OK | 确定 | button | many | occasional | dialog chrome; net: Microsoft Editor service (cloud proofing) | MO | **CODE** | Document stats dialog (kept hand-built / filter) |

### Ruler (View > Ruler on)

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 878 | Ruler | 标尺 | toggle | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | kept hand-built |
| 879 | First Line Indent | 首行缩进 | button | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | ruler indent markers (continuous manipulation: filter) |
| 880 | Hanging Indent | 悬挂缩进 | button | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | ruler indent markers (continuous manipulation: filter) |
| 881 | Right Indent | 右缩进 | button | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | ruler indent markers (continuous manipulation: filter) |
| 882 | Left Indent | 左缩进 | button | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | ruler indent markers (continuous manipulation: filter) |

### Pane: Equation Tools

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 883 | Equation input box (linear/LaTeX) | 公式输入框 (线性/LaTeX) | pane control | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Equation Tools pane (linear/LaTeX input, Insert on page, Recent, Symbols, Structures, Close) (kept hand-built / filter) |
| 884 | Insert on page | 插入页面 | pane control | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Equation Tools pane (linear/LaTeX input, Insert on page, Recent, Symbols, Structures, Close) (kept hand-built / filter) |
| 885 | Recent (tab) | 最近使用 | pane control | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Equation Tools pane (linear/LaTeX input, Insert on page, Recent, Symbols, Structures, Close) (kept hand-built / filter) |
| 886 | Symbols (tab): Basic Math, Greek Letters, Letter-Like Symbols, Operators, Arrows, Negated Relations, Geometry (~75 symbols) | 符号: 基础数学、希腊字母、类似字母的符号、运算符、箭头、求反关系运算符、几何学 | pane control | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Equation Tools pane (linear/LaTeX input, Insert on page, Recent, Symbols, Structures, Close) (kept hand-built / filter) |
| 887 | Structures (tab): Script, Fractions, Bracket, Radical, Accent, Large Operator, Function, Integral, Limit and Log, Operator | 结构: 上下标、分式、括号、根式、导数符号、大型运算符、函数、积分、极限和对数、运算符 | pane control | few | occasional | inside a dialog/pane; reached via launcher or menu | FO | **CODE** | Equation Tools pane (linear/LaTeX input, Insert on page, Recent, Symbols, Structures, Close) (kept hand-built / filter) |
| 888 | Close | 关闭 | pane control | many | occasional | dialog chrome | MO | **CODE** | Equation Tools pane (linear/LaTeX input, Insert on page, Recent, Symbols, Structures, Close) (kept hand-built / filter) |

### Pane: Translator

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 889 | Selection / Document (tabs) | 所选内容 / 文档 | pane control | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Translator service | FO | **AI** | Translator pane (Claude) Selection / Document tabs |
| 890 | From: Auto-detect (select) | 源语言: 自动检测 | pane control | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Translator service | FO | **CODE** | language picker (filter) |
| 891 | source text box | 源文本框 | pane control | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Translator service | FO | **CODE** | picker / dialog control (filter) |
| 892 | swap ⇅ | 交换 | pane control | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Translator service | FO | **CODE** | picker / dialog control (filter) |
| 893 | To: language (select) | 目标语言 | pane control | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Translator service | FO | **CODE** | language picker (filter) |
| 894 | settings gear | 设置 | pane control | few | occasional | inside a dialog/pane; reached via launcher or menu; net: Microsoft Translator service | FO | **LOCAL** | settings gear in the Translator pane opens Translator Preferences (local) |

### Floating / page chrome

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 895 | Dictation toolbar: Start Dictation (mic) | 听写工具栏: 开始听写 | button | few | occasional | X; net: speech service (Azure) | FO | **LOCAL** | the Dictate button itself starts and stops; the "Listening…" chip has Stop |
| 896 | Dictation toolbar: Dictation settings | 听写工具栏: 听写设置 | button | few | occasional | X; net: speech service (Azure) | FO | **REMOVED** | dictation toolbar (online speech service) |
| 897 | Dictation toolbar: Help | 听写工具栏: 帮助 | button | few | occasional | X; net: speech service (Azure) | FO | **REMOVED** | dictation toolbar (online speech service) |
| 898 | Dictation toolbar: Close | 听写工具栏: 关闭 | button | few | occasional | X; net: speech service (Azure) | FO | **LOCAL** | Stop in the "Listening…" chip |
| 899 | Pane switcher rail (right edge icons) | 窗格切换栏 | tab strip | few | occasional | X | FO | **CODE** | right-edge pane rail switches between open panes (kept hand-built / filter) |
| 900 | Ruler: First Line Indent marker | 首行缩进标记 | drag handle | few | occasional | X | FO | **CODE** | ruler markers (drag): First Line Indent, Hanging Indent, Left Indent box, Right Indent (kept hand-built / filter) |
| 901 | Ruler: Hanging Indent marker | 悬挂缩进标记 | drag handle | few | occasional | X | FO | **CODE** | ruler markers (drag): First Line Indent, Hanging Indent, Left Indent box, Right Indent (kept hand-built / filter) |
| 902 | Ruler: Left Indent marker | 左缩进标记 | drag handle | few | occasional | X | FO | **CODE** | ruler markers (drag): First Line Indent, Hanging Indent, Left Indent box, Right Indent (kept hand-built / filter) |
| 903 | Ruler: Right Indent marker | 右缩进标记 | drag handle | few | occasional | X | FO | **CODE** | ruler markers (drag): First Line Indent, Hanging Indent, Left Indent box, Right Indent (kept hand-built / filter) |
| 904 | Vertical ruler | 垂直标尺 | ruler | few | occasional | X | FO | **CODE** | vertical ruler beside each page (inches / 厘米, margins shaded) when View › Ruler is on (kept hand-built / filter) |
| 905 | Bookmark flag in margin | 书签标记 | marker | few | occasional | X | FO | **CODE** | bookmark flag ⚑ in the left margin beside each bookmark; click puts the caret there (kept hand-built / filter) |
| 906 | Comment card: @mention or comment / Cancel / Comment | 批注卡片: 取消 / 批注 | card | few | occasional | X; net: other people (comments by others / per-author tracking) | FO | **CODE** | comment card: 'Add a comment' box, Cancel / Comment (Ctrl+Enter); @mentions REMOVED (other people) (kept hand-built / filter) |

### Status bar

| # | name (en) | name (zh) | kind | users | freq | evidence | quadrant | implementation | detail / AI tool operations |
|---|---|---|---|---|---|---|---|---|---|
| 907 | Page X of Y (opens Navigation) | 第 1 页，共 1 页 | button | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 908 | N words (opens Document stats) | N 个字 | button | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 909 | Proofing language (opens Language) | 英语(美国) | button | many | occasional | D status bar | MO | **CODE** | kept hand-built |
| 910 | Editor Suggestions: Showing/Hidden | 编辑器建议: 正在显示 | button | many | occasional | D status bar; net: Microsoft Editor service (cloud proofing) | MO | **LOCAL** | Editor Suggestions: Showing / Hidden toggles the local spelling underlines and Claude's Editor marks |
| 911 | Track Changes: On (only while tracking) | 修订: 打开 | indicator | many | occasional | D status bar | MO | **CODE** | kept hand-built |
| 912 | Separate Pages (view) | 单独的页面 | toggle | many | occasional | D status bar | MO | **CODE** | kept hand-built |
| 913 | Zoom Out | 缩小 | button | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 914 | Zoom slider | 缩放 | slider | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 915 | Zoom In | 放大 | button | many | occasional | D, T, n/doc | MO | **CODE** | kept hand-built |
| 916 | 100% (opens Zoom to dialog) | 100% | button | many | occasional | D status bar | MO | **CODE** | kept hand-built |
| 917 | Fit (Best Fit) | 最佳宽度 | button | many | occasional | D status bar | MO | **CODE** | kept hand-built |
| 918 | Switch to light/dark background | 切换到深色背景 | button | many | occasional | D status bar | MO | **CODE** | sun/moon switches the page background light/dark (as in Word), in both themes (kept hand-built / filter) |
| 919 | Give Feedback to Microsoft | 向 Microsoft 提供反馈 | button | many | occasional | D status bar; net: Microsoft online service / legal pages | MO | **REMOVED** | sends feedback to Microsoft |

## Controls built from WORD_LIVE.md that the inventory does not list as rows

The inventory lists the contents of fly-outs and dialogs; the following controls of the same screens appear in WORD_LIVE.md and are built in their place too (kept here so the layout is 100%).

| Place | Control (en · zh) | Users | Freq | Quadrant | Implementation |
|---|---|---|---|---|---|
| File menu (top) | Saved status line · 已保存在此设备上 | many | frequent | MF | LOCAL (Autosaved online → Saved on this device; fly-out shows the location on this computer) |
| File menu (top) | New ▸ · Open ▸ · Share ▸ · Create a Copy ▸ · Export ▸ | many | frequent | MF | CODE (fly-outs as in Word; Share ▸ Share → local Share a copy dialog) |
| File menu (top) | Print · 打印 | many | occasional | MO | CODE: an artifact cannot open the system print dialog, so Print (⌘P) shows the message "Printing isn't available inside Claude. Export a PDF, then print that file." with an **Export PDF** button that saves the PDF |
| File menu (top) | Rename · Version History · Delete | many | occasional | MO | CODE / LOCAL (versions and delete are local, Delete can be undone) |
| File menu (top) | Move File · 移动文件 | few | occasional | FO | REMOVED (moves the file in OneDrive; disabled for personal files even in Word) |
| File menu (top) | Info ▸ | few | occasional | FO | LOCAL (rows 595–604) + Properties |
| Insert › Page Numbers ▾ | six position tiles: Header Left / Center / Right, Footer Left / Center / Right | many | occasional | MO | CODE (picker) |
| Home › Line Spacing ▾ | Add Space Before Paragraph (label flips to Remove…) | many | occasional | MO | CODE |
| Home › Styles ▾ | each style's ▸ fly-out: Update to Match Selection · Modify | few | occasional | FO | AI (format_paragraph / format_text on the blocks using the style; Modify shows a small dialog first) |
| Review › Comments | Delete ▸ Delete · Delete All Comments in Document | many | occasional | MO | CODE |
| Table Layout › Cell Size | Height spin box | few | occasional | FO | CODE (continuous value) |
| Table Layout › Merge | Split Cells dialog (Number of columns / rows) | few | occasional | FO | CODE |
| Table Layout › Rows & Columns | Delete Cells dialog (Shift cells left / up, Delete entire row / column) | few | occasional | FO | CODE |
| Header & Footer tab | inline header/footer editing area with alignment buttons | many | occasional | MO | CODE (double-click the page's header or footer area also enters it) |
| Picture tab (help pages, **unverified live — QA**) | Picture Styles gallery (No Style, Simple Frame White, Drop Shadow Rectangle, Rounded Diagonal Corner White, Soft Edge Rectangle, Soft Edge Oval) · Picture Effects ▾ (Shadow ▸, Glow ▸, Soft Edges ▸) · Alt Text · Wrap Text ▾ (In Line with Text, Square, Tight, Behind Text, In Front of Text, Top and Bottom) · Position ▾ · Height / Width / Lock Aspect Ratio · Crop · Reset Picture | many | occasional | MO | CODE (pickers, continuous values). Alt Text has "✦ Generate a description" → AI (op images {alt}) |
| Picture context menu (help pages, **unverified — QA**) | Cut · Copy · Paste… · Alt Text · Wrap Text ▸ · Reset Picture · Translate ▸ · Set Proofing Language · Paragraph Options · Link ▸ · New Comment | many | occasional | MO | CODE |
| Selection | mini toolbar on right-click as well as after a mouse selection | many | frequent | MF | CODE |
| Tab row (right) | **✦ Ask Claude** (first-level chat, ⌘⇧Y / Ctrl+Shift+Y) | many | frequent | MF | CODE entry, Claude does the work (owner rule) |
| Home (right end) | **Claude** button in Copilot's place | many | occasional | MO | CODE entry → chat pane (Copilot's documented place) |

## Layout map: Word for the web vs Word AI Alt

| Region | Word for the web (live 2026-11-30) | Word AI Alt |
|---|---|---|
| Launch | Start page: Welcome, Create blank document / Upload file, Jump back in, Create with a template (chips, search, carousel), My documents (Recent / Favorites / Shared with me, filter, Name / Opened / Owner), footer links | Same page and order. Upload file → **Open from this device**; templates are bundled; My documents are this computer's library (Shared with me removed); footer: Install as app |
| Title bar | App launcher · Word icon · file name · cloud status — search — Buy Microsoft 365 · Settings · Account | App launcher (this app's Home, Create ▸ Document) · app icon (opens the start page) · file name · save status "Saved on this device" — same search box and Option+Q / Alt+Q — Settings pane · local profile. Buy Microsoft 365 removed |
| Tab row | File · Home · Insert · Layout · References · Review · View · Help + contextual Table Design · Table Layout · Header & Footer · Picture | Same, same order, contextual tabs in blue to the right of Help |
| Tab row (right) | Comments · Catch up · Editing ▾ · Share ▾ | Comments · Editing ▾ · Share ▾ (local copy) · **✦ Ask Claude** (first-level chat). Catch up removed |
| Ribbon | Classic (default) and Single Line; chevron at the right end with Layout and Show ribbon choices; double-click a tab / Ctrl+F3 for tabs only | Same two layouts and the same chevron menu (Classic Ribbon / Single Line Ribbon; Always show ribbon / Show tabs only / Adjust automatically); controls that do not fit fold into "⋯ More Options" |
| Left | floating Navigation pane button; pane with Headings · Find · Replace | Same |
| Centre | page on canvas, Separate Pages on; dark page in dark mode with Switch Background | Same |
| Right | panes (Comments, Editor, Translator, Accessibility, Styles, Equation…) with a vertical pane rail | Same panes beside the page, vertical rail on the far right; Claude's chat is one of them |
| Status bar | Page X of Y · N words · language · Editor Suggestions — view · zoom − slider + · % · Fit · background · Give Feedback | Same, minus Give Feedback (removed) |

## Screen parity (Rule 2)

| Screen | Items Word for the web shows, in place | Here |
|---|---|---|
| Start page | greeting with name; Create blank document; Upload file; Jump back in card; template chips + search + carousel; My documents tabs, filter, columns, row ☆ and …, Show all documents; footer links; Give feedback | greeting with your local name; Create blank document; **Open from this device**; Jump back in (last document on this computer); same chips, search, carousel (first card Draft with Claude where Microsoft shows its Copilot guide); Recent / Favorites, Filter by name, Name / Opened ▾ / Owner, ☆ and …, Show all documents; Install as app; Give feedback removed |
| Editor | title bar, tab row, ribbon, Navigation button, page, status bar | same items in the same places |
| New document | opens in the same tab with an empty Normal paragraph, "Saving… / Saved" | same; "Saving… / Saved on this device"; an empty line offers ✦ Draft with Claude in the left margin |
| Search (Option+Q) | suggested actions (Download a copy, Download as PDF, Select All), Show matching text results, Open Search Pane | same suggestions and results; anything else → "✦ Ask Claude to …" |
| Settings | Settings pane with Accessibility link | Settings pane: Theme, Language, Your name, Accessibility (Reduce motion) — local settings in the same pane |
| Empty states | "This document doesn't have any headings…" in Navigation; empty comments pane | same wording kinds; empty My documents and Favorites explain how they fill |

## Cloud → local (Rule 5)

| Word for the web (cloud) | Here (local, same slot) |
|---|---|
| Microsoft account, Account manager | local profile: your name and initial, no sign-in |
| OneDrive file list (Recent, Favorites, Shared with me, Show all) | local library on this computer (IndexedDB): Recent, Favorites, Show all; Shared with me removed |
| Upload file | Open from this device (picker, drag, Open with) |
| "Autosaved online to Documents", cloud icon | "Saved on this device", same icon slot and fly-out |
| Share ▾ (Share, Copy link, Manage access, Embed) | Share → Share a copy: download .docx / PDF, copy contents. Links, access and embed removed |
| Create a copy online | Create a copy in this computer's library |
| Version History, Delete (recycle bin) | local versions; delete with Undo |
| Browse templates (online) | bundled templates on the start page |
| Microsoft Editor, Translator (services) | Claude in the same slots (Editor pane, Spelling & Grammar, Translator pane) |
| Cloud fonts (Free / Premium) | fonts on this computer; premium removed |
| Catch up, @mentions, assign, comment filter by person, co-authoring presence, For Everyone tracking | removed (other people); comments stay as notes to self |
| Add-ins, Online Video, Stock Images, Search on Web, OneDrive picture, Citations add-ins | removed; Citations ▾ keeps its slot with Claude's Insert Citation / Bibliography |
| Transcribe | removed (online speech service); Dictate restored 2026-12-02 through the dictation capability |
| Help / Contact Support / Feedback / What's New (online) | Help and What's New are local text; Contact Support and Feedback removed |

## AI entry points (Rule 4)

The owner's account is free, so no Copilot was visible live. The entry points below follow **Microsoft's documentation of Copilot in Word (from documentation, not observed live)** plus the owner's first-level chat.

| Where (Word's Copilot) | Here | What happens |
|---|---|---|
| Copilot button at the right end of the Home tab, opens the Copilot pane (from documentation) | **Claude** button at the right end of Home | opens the chat pane beside the page; knows the document and the selection; can do anything any control can (tools `read_document`, `find_text`, `edit_document`) |
| "Draft with Copilot" on an empty line / new document; Alt+I (from documentation) | ✦ in the left margin of an empty line, the start page's "Draft with Claude" card, ⌥I / Alt+I | inline prompt bar inside the page → Claude writes at the cursor, tinted as new, Keep / Discard / Regenerate; one undo step |
| Copilot icon beside a selection: Auto rewrite, Visualize as a table (from documentation) | ✦ in the left margin beside a selection | Auto rewrite, Visualize as a table, Make shorter / longer, Change tone, Ask Claude about this; result shown as tracked changes for review |
| — (owner rule) | **✦ Ask Claude** in the tab row, ⌘⇧Y / Ctrl+Shift+Y | first-level chat panel, closed by default |
| Microsoft Editor / Translator (services) | Editor, Spelling & Grammar, Translate (Review and Home) | Claude in the same slots |
| every AI row in the table above | the original's control | prepared request through the same tools; dialog first when Word has one; progress with Stop in the status bar and the chat; one undo step; change list from the page's own checks; "No changes were made" when Claude claims a change it did not make; "Claude isn't available" when it is not |

Tool operations Claude can call (edit_document): set_text, replace_text, insert, delete, move, set_style, format_paragraph, format_text, change_case, list, sort, insert_table, edit_table (add/delete row/column, set_cell, header_row, sort_rows, shade, **style, style_options, distribute_rows, distribute_columns, pin_rows, unpin_rows, alt_text**), page_setup, header_footer (+ **page_format, page_start**), columns (+ **side, spacing_in, line_between**), page_break, toc, comment, footnote (+ **kind: endnote**), images, changes, set_title, **page_border, line_numbers, create_style, reset_styles** (bold = added in this rebuild).

## Cannot work here for a non-network reason (for the owner to decide)

| Control | Why | Done |
|---|---|---|
| File › Export › Download as ODT | the artifact platform's download allow-list has no .odt | not shown; row marked NOT POSSIBLE HERE (owner decides) |
| File › Print | an artifact cannot open the system print dialog | Print shows a message with an Export PDF button |
| Paste buttons | the browser does not let a button read the clipboard without a permission prompt | the button tries the clipboard API, otherwise tells you to press ⌘V / Ctrl+V and pastes in the chosen mode |

## Known limits (stated, not hidden)
- When Claude is unavailable (`claude.use` returns null or access is not granted) the ✦ Ask Claude button in the tab row and the Claude-only groups (Home › Claude, Home › Proofing, Review › Translate, References › Citations) are hidden; the other AI rows stay and say that Claude is needed.
- Track Changes ▾ offers Off and Just Mine; Word's "For Everyone" is removed (it tracks other people's edits in co-authoring).
- More Columns: the widths and spacing typed per column are sent with the request; the page shows equal-width columns (CSS columns) and the .docx keeps equal widths.
- .docx out keeps: styles, lists (bullet glyphs and number punctuation), tables (styles as cell formatting, cell borders, shading, vertical alignment, pinned header rows, alt text), paragraph borders, footnotes and endnotes, bookmarks, comments, tracked changes, headers/footers with page number format and start, page borders, line numbers, columns. Not written to .docx: picture crop, picture styles/effects (the picture itself is kept), exact column widths and row heights, custom styles as Word style definitions (their formatting is kept as direct formatting).
- Line numbers count lines as laid out on screen; Word can count slightly differently around tables and text boxes.
- The Picture tab and picture context menu follow Microsoft's help pages; they were not observed live and are flagged for QA.

## Quadrant-one test matrix (builder run, 2026-12-01)

Every many+frequent control, tested individually with real mouse and keyboard by `research/alt-src/word/qa/q1_matrix.mjs` in two full runs. Cases: an empty, a normal and a large (1,200-paragraph) document, a three-paragraph multi-selection where it applies, one undo restores the exact HTML and one redo restores the result, and for formatting controls a save → reload and a .docx export → re-import. Chinese IME typing is its own row. On the Windows run, Ctrl+X / C / V / A are the browser's own editing keys, which a Mac host's Chrome does not map; those four shortcuts are covered by the Mac run (⌘), every other Windows shortcut (Ctrl+B, Ctrl+Shift+8, Ctrl+H, Ctrl+K …) is tested.

| Control (rows) | Entries tested | Cases | Mac ⌘ en light | Windows Ctrl zh dark | Bug found / fixed |
|---|---|---|---|---|---|
| Bold (141, 617) | mini, ribbon, shortcut | empty, large, multi, normal, reload+.docx | PASS 13/13 | PASS 13/13 |  |
| Italic (142, 618) | mini, ribbon, shortcut | empty, large, multi, normal, reload+.docx | PASS 13/13 | PASS 13/13 |  |
| Underline (143, 619) | mini, ribbon, shortcut | empty, large, multi, normal, reload+.docx | PASS 13/13 | PASS 13/13 |  |
| Strikethrough (144) | ribbon, shortcut | empty, large, multi, normal, reload+.docx | PASS 9/9 | PASS 9/9 |  |
| Font Name (136, 615) | mini, ribbon | empty, large, multi, normal, reload+.docx | PASS 8/8 | PASS 8/8 |  |
| Font Size (137, 616) | mini, ribbon | empty, large, multi, normal, reload+.docx | PASS 8/8 | PASS 8/8 |  |
| Grow Font Size (138) | ribbon, shortcut | empty, large, multi, normal | PASS 7/7 | PASS 7/7 |  |
| Shrink Font Size (139) | ribbon, shortcut | empty, large, multi, normal | PASS 7/7 | PASS 7/7 |  |
| Clear Formatting (140) | menu, ribbon | empty, large, normal | PASS 6/6 | PASS 6/6 | fixed: two undo steps (removeFormat + unlink) → one |
| Text Highlight Color (148, 621) | menu, mini, ribbon | empty, large, multi, normal, reload+.docx | PASS 13/13 | PASS 13/13 |  |
| Font Color (149, 620) | menu, mini, ribbon | empty, large, multi, normal, reload+.docx | PASS 13/13 | PASS 13/13 |  |
| Format Painter (130, 622) | mini, ribbon | large, normal | PASS 4/4 | PASS 4/4 |  |
| Bullets (204, 623) | menu, mini, ribbon, shortcut | empty, large, multi, normal, reload+.docx | PASS 15/15 | PASS 15/15 | fixed: Bullet Library pick made two undo steps |
| Numbering (205) | menu, ribbon, shortcut | empty, large, multi, normal, reload+.docx | PASS 13/13 | PASS 13/13 | fixed: Numbering Library pick made two undo steps |
| Checklist (207) | ribbon | empty, large, multi, normal | PASS 4/4 | PASS 4/4 | fixed: on an empty line it made a plain bullet list; two undo steps |
| Increase Indent (209) | ribbon | empty, large, multi, normal, reload+.docx | PASS 5/5 | PASS 5/5 |  |
| Decrease Indent (208) | ribbon, shortcut | empty, large, normal | PASS 6/6 | PASS 6/6 |  |
| Show/Hide ¶ (212) | ribbon, shortcut | empty, large, multi, normal | PASS 8/8 | PASS 8/8 | fixed: Ctrl+Shift+8 (Windows) was not bound |
| Align Left (213) | ribbon, shortcut | empty, large, normal | PASS 6/6 | PASS 6/6 |  |
| Align Center (214) | ribbon, shortcut | empty, large, multi, normal, reload+.docx | PASS 9/9 | PASS 9/9 |  |
| Align Right (215) | ribbon, shortcut | empty, large, multi, normal, reload+.docx | PASS 9/9 | PASS 9/9 |  |
| Justify (216) | ribbon, shortcut | empty, large, multi, normal, reload+.docx | PASS 9/9 | PASS 9/9 |  |
| Line Spacing (217) | menu | empty, large, multi, normal, reload+.docx | PASS 5/5 | PASS 5/5 |  |
| Headings and Other Styles (624 (+ gallery 240–243)) | gallery, mini, ribbon, shortcut | empty, large, multi, normal, reload+.docx | PASS 15/15 | PASS 15/15 | fixed: clicking a style that has a ▸ fly-out opened the fly-out instead of applying the style |
| Undo (247) | ribbon, shortcut | empty, large, normal | PASS 6/6 | PASS 6/6 |  |
| Redo (248) | ribbon, shortcut | empty, large, normal | PASS 6/6 | PASS 6/6 |  |
| Cut (128, 629, 657, 669, 681) | context, ribbon, shortcut | large, multi, normal | PASS 7/7 | PASS 5/5 | fixed: ribbon / context-menu Cut was not undoable |
| Copy + Paste (127, 129, 226, 630, 632, 658, 660, 670, 672, 682, 684) | ribbon, shortcut | large, multi, normal | PASS 5/5 | PASS 3/3 |  |
| Paste Text Only (227, 633, 661, 673, 685) | menu, shortcut | large, normal | PASS 4/4 | PASS 2/2 | fixed: ⌘⇧V did nothing on the Mac |
| Select All (55, 236) | menu, shortcut | large, multi, normal | PASS 6/6 | PASS 3/3 |  |
| Find (133, 773) | ribbon, shortcut | large, multi, normal | PASS 5/5 | PASS 5/5 |  |
| Replace (134, 774) | ribbon, shortcut | large, multi, normal | PASS 5/5 | PASS 5/5 |  |
| Link (262, 645, 667, 679, 691) | context, menu, ribbon, shortcut | empty, large, multi, normal, reload+.docx | PASS 14/14 | PASS 14/14 |  |
| Typing (incl. IME) ((added: everyday action)) | ime, keyboard | empty, large, normal, reload+.docx | PASS 7/7 | PASS 7/7 |  |

Totals: Mac ⌘ · en-US · light: 283/283 · Windows Ctrl · zh-CN · dark: 274/274.

Other many+frequent rows and how they are covered: tabs (File … View) and contextual tabs — `qa/w4_click_all.mjs` (every control on every tab, every drop-down entry run once, en/mac and zh/win, 0 page errors); start page Create blank document / Open from this device / Jump back in / My documents — `t1_smoke`, `t5_docx` (Bring + picker + drop), `t4_web` (first launch); file name rename, save status — `t4_web`, `t7_misc`; Search (Option+Q / Alt+Q) — `t4_web`, `t7_misc`, `t3_ask`; Spelling ▸ (context menu, AI) — `qa/ai_rows.mjs` failure modes + the spelling sub-menu with a stubbed answer; mini toolbar — Bold/Italic/Underline/Font/Size/Colors/Painter/Bullets/Styles entries above; ✦ Ask Claude ⌘J — `t3_ask`, `t7_misc`.

## Tests (builder, 2026-12-01; sources and scripts in research/alt-src/word/)

| Suite | What it checks | Result |
|---|---|---|
| t1_smoke | launch = start page, tab order, every visible control hittable and clickable, installed-window drag strip | 36/36 passed |
| t1_extra | widths 1280/900/600/400 × light/dark × en/zh, no horizontal scroll, File menu on screen | 36/36 passed |
| t2_i18n | zh-CN: no English left in ribbon, every drop-down and fly-out, File menu, panes, dialogs, toasts | 2/2 passed |
| t3_ask | Ask Claude long tail through stubbed tool calls, undo, failures, ⌘⇧Y, search fall-through | 53/53 passed |
| t4_web | Word for the web layout with real mouse/keys (ported to the 2026-11-30 inventory) | 179/179 passed |
| t5_docx | .docx open by picker / drop / Bring, round trips, hostile and damaged files, two windows | 43/43 passed 0 |
| t6_ai_edge | Editor, Draft with Claude (empty line), margin ✦ rewrite, Translator pane, Claude button, boundaries | 21/21 passed |
| t7_misc | undo granularity, Windows key variants | 23/23 passed |
| t8_ai_web | AI long tail + modes, en and zh | 31/31 passed |
| t9_docx_web | RTL, special indent, No Spacing, emoji/symbols round trip | 10/10 passed |
| click_all en/mac | every control on every tab incl. contextual tabs; every drop-down entry run once | controls clicked 180, menus 48, menu items run 434; empty menus: none; errors 0 |
| click_all zh/win | every control on every tab incl. contextual tabs; every drop-down entry run once | controls clicked 184, menus 50, menu items run 442; empty menus: none; errors 0 |
| ai_rows en | formula audit: 14 AI rows through stubbed tool calls (document really changed, one undo step) + fake done, rate_limited, not_granted, Stop, double send, claude.use null | 19/19 passed; page errors 0 |
| ai_rows zh | formula audit: 14 AI rows through stubbed tool calls (document really changed, one undo step) + fake done, rate_limited, not_granted, Stop, double send, claude.use null | 19/19 passed; page errors 0 |
| removed_check == en-US | no REMOVED name anywhere in the UI (all menus, fly-outs, context menus, panes opened), nothing disabled, leftover language | 1045 labels seen; removed-name hits 0; disabled 3; leftover-language 0; page errors 0 |
| removed_check == zh-CN | no REMOVED name anywhere in the UI (all menus, fly-outs, context menus, panes opened), nothing disabled, leftover language | 1031 labels seen; removed-name hits 0; disabled 3; leftover-language 0; page errors 0 |
| docx_features | every written feature in one .docx, schema child order, re-import keeps every item | {"bold":true,"star":true,"endnote":true,"footnote":true,"bookmark":true,"table":true,"comment":1,"hfoot":true,"border":true,"pageBorder":true,"lineNums":true,"pgFmt":true,"pinned":true,"alt":true,"vAlign":true,"cellBorder":true} errors 0  | schema-order problems: 0 |
| q1 mac en-US light | quadrant-one matrix (section above) | 283/283 passed; page errors 0 |
| q1 win zh-CN dark | quadrant-one matrix (section above) | 274/274 passed; page errors 0 |

Layout-miss check (`qa/dialog_labels.mjs` opens 54 dialogs, panes, menus and modes through their real entries; `qa/presence_full.py` looks up every non-REMOVED inventory row among those labels plus the menu sweep): checked 717 rows (dialogs and panes included); not found 0. Rows whose Word name differs from ours only by a value, a count or a dropped brand are in its EXPLAIN table, each checked through its real entry in `qa/r2b_check.mjs` (34/34). Round 1 claimed zero misses with a check that never opened dialogs; QA r1 found 44, see below.

Not tested here: the file exchange with Word itself (ALT_REGRESSION: last gate, run later by the main session; `qa/out_features.docx` is the prepared sample) and the installed app's real file dialogs. Disabled items: only Cut / Copy / Copy as Markdown in a context menu with nothing selected, shown dimmed as in Word (state-dependent, allowed by the rule).

## Independent QA r1 (2026-12-01)

Done by a QA agent that did not build the app, with its own scripts (`research/alt-src/word/qa-r1/`), real mouse and keyboard in headless Chrome, a secure origin (localhost) and a QA-written stub for Claude. Fixes were made in the build sources (`qa_r1_patch.py`, `build/qa_r1.js`, plus small edits in `build/web.js`, `build/w4b.js`, `index.before.html`) and the app was rebuilt with `build.sh` (i18n, Dock icon and install prompt steps included).

### Row audit and layout check
- All 919 inventory rows have a disposition here (CODE 728 · AI 81 · LOCAL 48 · REMOVED 62); missing rows: 0.
- Every CODE / LOCAL / AI row was looked up in the running app, en and zh: ribbon tabs and groups in order (incl. Table Design, Table Layout, Header & Footer, Picture), every drop-down and fly-out, File menu and fly-outs, title bar / tab row menus, context menus (text, selection, misspelled word, table cell, picture), mini toolbar (incl. table), status bar, start page, and 40 dialogs / panes opened through their real entries.
- Layout misses found: **44** — Paragraph dialog (10: Before text / After text labels, At, Don't add space…, Keep with next, Widow/Orphan control, Keep lines together, Page break before, Tab Stop Options, ×), Insert Link dialog (6: Display text, Enter Link / Headings and Bookmarks tabs, Insert, ×), Word Count → Document stats (6: title, Counts / Time / Readability, OK), dialog close × (14 dialogs), Comments pane New comment (1), ruler Hanging Indent marker (2 rows), vertical ruler (1), Translator settings gear (1), Font list Most Recently Used section (1), More Columns per-column width (1), Spelling & Grammar issue card (Ignore All, More options, Previous issue, Next issue: counted with B22 below, 0 extra rows here because the actions exist elsewhere).
- Fixed: **37** (Paragraph dialog with Pagination + Tab Stop Options and .docx keepNext / keepLines / widowControl / contextualSpacing in and out; Word's Insert Link dialog; Document stats; × on every dialog; New comment in the Comments pane).
- Still missing (**7**): ruler Hanging Indent marker (rows 880, 901) and vertical ruler (904); Translator pane settings gear (894, Translator Preferences is in Translate ▾); Most Recently Used fonts section (156); More Columns width per column (822).

### Bugs found and fixed (P0/P1 and the cheap P2/P3)
| # | Sev | Bug | Fixed |
|---|---|---|---|
| B1 | P1 | Bullets ▾ / Numbering ▾ threw TypeError and did not open when the page had no selection yet (right after opening a file) | yes |
| B2 | P1 | Clicking a ribbon tab took focus from the document; Bold (or any command) then typing went nowhere | yes |
| B3 | P1 | Font Size / Font Color / Grow / Shrink with only a caret said "Select the text first"; Word applies them to the text typed next | yes |
| B4 | P1 | Increase Indent (ribbon, ⌃⇧M, Ctrl+M, ⌘]) wrapped the paragraph in a blockquote: italic grey, saved to .docx as Quote style | yes (0.5" steps, w:ind) |
| B5 | P1 | Table Style Options: clicking the label (Banded Rows…) flipped the box but ran nothing | yes |
| B10 | P1 | .docx import put colour/shading/font values straight into CSS: `url(http://…)` was fetched on open; styles.xml could add rules outside the document | yes |
| B14 | P1 | Enter in a dialog also ran the OK of every earlier (even cancelled) dialog → page error, stale actions | yes |
| B17 | P1 | Documents reopened from the library were not sanitised (poisoned IndexedDB record ran `<img onerror>`) | yes |
| B21 | P1 | Checklist moved the caret to the start of the item; text typed next landed in front ("Dabc") | yes |
| B6 | P2 | Esc did not cancel the title rename | yes |
| B7 | P2 | ⌘Z after Replace All with focus in the pane did nothing | yes |
| B8 | P2 | Checklist came back from .docx as "☐ text" paragraphs | yes |
| B9 | P2 | ⌘] / ⌘[ indented instead of Grow / Shrink Font (Word) | yes |
| B11 | P2 | Right-click moved the caret to the start of the word / cell, so context-menu Paste pasted in the wrong place | yes |
| B15 | P2 | Custom bullet glyphs (★ ➢ ✓ …) lost when a .docx was reopened | yes |
| B18 | P2 | `aidoc.index = null` in localStorage → page error at start | yes |
| B12 | P3 | Installed window: top-bar buttons reached into the 8 px drag strip | yes |
| B13 | P3 | Mac tooltip said Clear Formatting (⌘Space); the key is ⌘\ | yes |
| B19 | P3 | Enter in a ribbon number box kept focus there, so ⌘Z undid the box text | yes |
| B16 | P2 | Insert Footnote / Insert Endnote open a small text dialog instead of moving the caret into the note | no (design) |
| B22 | P2 | Spelling & Grammar runs as Claude's tracked-change list; Word's issue card is not built | no |
| — | P3 | Picture: unticking Lock Aspect Ratio still scales both sides when Height is typed | no |
| — | P3 | AI ops given no parameters report "Done — 1 change" for an invisible state change (line_numbers → none) | no |
| — | P3 | Ask Claude button is hidden when `claude.use` returns null (AI rows still explain with a toast) | no (owner) |

### Quadrant-one test matrix (QA r1)
Every many+frequent row, own script `qa-r1/q1.mjs`. Cases per control: empty / normal / large (400+ paragraphs) document, a two-paragraph multi-selection, exact undo and redo of the whole document HTML, save → reload, .docx export → re-import, Chinese IME (composition, Enter during composition must not act, formatting on the composed text), en + light with ⌘ keys and zh + dark with Ctrl keys (Windows emulated). Ctrl+C / Ctrl+V / Ctrl+A are browser-native on Windows and cannot be driven on a Mac host; the ribbon / context-menu / Mac-key paths cover them.

| Control (FEATURES rows) | Entries tested | Cases | Mac ⌘ · en · light | Windows Ctrl · zh · dark | Bug found |
|---|---|---|---|---|---|
| Bold (141, 617) | button, shortcut(mac), mini / button, shortcut(win), mini | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS | B2 tab click took the caret away (fixed) |
| Italic (142, 618) | button, shortcut(mac), mini / button, shortcut(win), mini | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS |  |
| Underline (143, 619) | button, shortcut(mac), mini / button, shortcut(win), mini | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS |  |
| Strikethrough (144) | button, shortcut(mac) / button, shortcut(win) | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS |  |
| Text Highlight Color (148, 621) | button, mini | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS |  |
| Font Color (149, 620) | button, mini | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS | B3 colour at a caret ignored (fixed) |
| Grow Font Size (138) | button, shortcut(mac) / button, shortcut(win) | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS | B3 + B9 ⌘] indented instead of growing (fixed) |
| Shrink Font Size (139) | button, shortcut(mac) / button, shortcut(win) | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS | B3 + B9 (fixed) |
| Clear Formatting (140) | button, shortcut(mac) / button, shortcut(win) | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS | B13 Mac tooltip said ⌘Space (fixed to ⌘\) |
| Font Name (136, 615) | button, mini | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS |  |
| Font Size (137, 616) | button, mini | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS | B3 size at a caret ignored (fixed) |
| Align Left (213) | button, shortcut(mac) / button, shortcut(win) | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS |  |
| Align Center (214) | button, shortcut(mac) / button, shortcut(win) | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS |  |
| Align Right (215) | button, shortcut(mac) / button, shortcut(win) | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS |  |
| Justify (216) | button, shortcut(mac) / button, shortcut(win) | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS |  |
| Bullets (204, 623) | button, shortcut(mac), mini / button, shortcut(win), mini | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS | B1 Bullets ▾ threw and did not open with no selection (fixed) |
| Numbering (205) | button, shortcut(mac) / button, shortcut(win) | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS | B1 (fixed) |
| Checklist (207) | button | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS | B21 caret jumped to the start after Checklist (fixed); B8 checklist lost in .docx round trip (fixed) |
| Increase Indent (209) | button, shortcut(mac) / button, shortcut(win) | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS | B4 Increase Indent made a Quote-style blockquote (fixed) |
| Decrease Indent (208) | button, shortcut(mac) / button, shortcut(win) | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS | B4 (fixed) |
| Line Spacing (217) | button, shortcut(mac) / button, shortcut(win) | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS |  |
| Headings and Other Styles (mini) / Styles gallery (624 (+240–243)) | mini, button, shortcut(mac) / mini, button, shortcut(win) | normal, undo/redo, reload, docx, multi, IME, large, empty | PASS | PASS |  |
| Link (262, 645, 667, 679, 691) | button, shortcut(mac), context menu / button, shortcut(win), context menu | normal, undo/redo, reload, docx, IME, large, empty | PASS | PASS | Insert Link dialog lacked Display text / tabs / Insert (layout, fixed) |
| Format Painter (130, 622) | button, mini, shortcut | normal, undo/redo | PASS | PASS |  |
| Cut / Copy / Paste (+ Paste Text Only) (127–129, 226–227, 629–633, 657–661, 669–673, 681–685) | shortcut, ribbon, Paste ▾, context menu (text, selection, cell) / (Ctrl+C/V/A: browser-native, not testable on a Mac host), shortcut, ribbon, Paste ▾, context menu (text, selection, cell) | normal, table cell, reload | PASS | PASS | B11 right-click moved the caret to the word start, so context Paste landed in the wrong place (fixed) |
| Show/Hide ¶ (212) | button, shortcut | normal | PASS | PASS |  |
| Find (133, 773) | shortcut, ribbon | large (400+ paragraphs), IME | PASS | PASS |  |
| Replace (134, 774) | shortcut, ribbon | large (400+ paragraphs), IME | PASS | PASS | B7 ⌘Z after Replace All with focus in the pane did nothing (fixed) |
| Select All (236, 55) | shortcut, Select ▾, search suggestion | normal | PASS | PASS |  |
| Undo/Redo buttons (247, 248) | buttons, shortcuts | normal | PASS | PASS |  |
| File name rename (17) | click title, File > Rename | normal, IME, reload | PASS | PASS | B6 Esc did not cancel rename (fixed) |
| Search box (19) | ⌥Q, click / Alt+Q, click | normal, IME | PASS | PASS |  |

Totals: Mac 32/32 controls pass · Windows 32/32


Other many+frequent rows: tabs File…View, contextual tabs and every drop-down (`dump.mjs`, `dead.mjs`: 183 controls and 180 menu entries clicked, the 15 "no visible effect" cases are no-ops in the test state: Align Left on a left-aligned line, Repeat with nothing to repeat, Zoom to 100% at 100% …); start page Upload / Jump back in / Recent–Favorites (`chk1.mjs`); save status (`storage.mjs`); Spelling ▸ with and without Claude (`misc.mjs`).

### Networked-feature removal check (QA r1)
`removal.mjs` en and zh: every tab, every drop-down and fly-out, contextual tabs, File menu fly-outs, title bar / tab-row menus, context menus, panes, Help panes, status-bar dialogs, start page, and the search box with removed words typed in (~40,000 visible strings and tooltips per language). Hits of the 62 removed names: **0 controls** (only the Help text sentence "Claude sits where Word puts Copilot" and the search box echoing what was typed, "Ask Claude to: 听写"). No orphan separators or empty groups seen in the dumps. Disabled controls: Accept all / Reject all with no changes, Cut / Copy / Copy as Markdown in the context menu with nothing selected, Insert in the Link dialog until an address is typed — all state-dependent.

### Other checks (QA r1)
- Layout: 1280 / 900 / 600 / 400 × light / dark × en / zh × Classic / Single Line: no horizontal page scroll; controls past the edge are reached through the tab-strip scroller and the ribbon's ⋯ menu; 188/194 (the 6 are a half-visible control at the ribbon edge in Single Line and the drag strip, fixed as B12).
- Formula audit, own stub: AI rows 403 Banded Rows, 459 Distribute Columns, 462 Pin Rows, 544 Reset to Word Default Styles, 738 Create New Style, 368 Translate Selection, 287 Line Numbers Continuous, 302 Page Borders All, 265 Page Number Settings, 285 More Columns: the document really changes, one undo step, a fake "done" shows "No changes were made", a failing op is reported. CODE rows checked in place: the whole quadrant-one set plus Paragraph, Link, Document stats, Picture tab.
- Hostile .docx (script text, javascript: links, absurd sizes, 60-deep tables, 300×20 table, 8,000 paragraphs, XXE, external images, malformed / not-zip / missing parts, CSS injection in styles): nothing runs, no network, no hang (≤ 0.3 s), counts right; 79/81 (the 2 are library console messages behind a correct "file looks damaged" message).
- Claude failure modes: not_granted, rate_limited, offline, truncated, malformed tool input, unknown op, fake done, empty, Stop during a slow answer, double send, claude.use null: 36/39 (offline says "Something went wrong. Try again."; the Ask Claude button is hidden without Claude).
- Storage: localStorage throwing, IndexedDB throwing, both ("Couldn't save on this computer"), poisoned localStorage and IndexedDB, two tabs, undo to the bottom / redo to the top, reload.
- .docx out: feature-complete sample `research/filetest/word/from-alt.docx` + `CHECKLIST.md`; structure check (zip, XML, content types, relationships, schema child order, note/comment/numbering ids): 0 problems; python-docx and pandoc read it; re-opened in the app with nothing lost.

## Round 2 (2026-12-01): QA r1 follow-up

### A. Layout misses (every dialog and pane opened through its real entry)
- Ruler: First Line Indent, **Hanging Indent**, **Left Indent** box (moves both), Right Indent markers; **vertical ruler** beside each page (inches / 厘米, margins shaded). `qa/r2_check.mjs`.
- Translator pane: **settings gear** opens Translator Preferences.
- Font Name list: Theme Fonts · **Most Recently Used** · All Fonts.
- More Columns: **Width and Spacing per column** rows, Equal column width, Line between.
- Found by the new full check and fixed: **floating New Comment button** beside a selection (right margin), **Clear search (×)** in the Find box, pane ✕ labelled **Close pane**, **bookmark flag ⚑** in the left margin, ribbon ⋯ no longer overlaps the last Single Line control at 1280 px.
- Full layout check: `qa/dialog_labels.mjs` opens 54 dialogs, panes, menus and modes through their real entries (en 2,076 / zh 2,065 labels, 0 page errors); `qa/presence_full.py` matches every non-REMOVED inventory row against them: **717 checked, 0 not found** (rows whose Word name differs from ours by a value or a dropped brand are listed in its EXPLAIN table, each verified in `qa/r2b_check.mjs`, 34/34).

### B. P2 left open by QA r1
- Insert Footnote / Insert Endnote: no dialog; the mark is inserted and the caret goes into the note area (overlay at the page foot in paged view); Esc / Enter returns to the mark.
- Spelling & Grammar: Word's issue card: the issue selected in the text, suggestion buttons, Ignore All, More options ▾ (Ignore Once, Add to Dictionary, See more in Editor), Previous / Next issue.
- Lock Aspect Ratio unticked: Height and Width change independently.
- An AI operation that changed nothing says **"No changes were made"**, never "Done — 1 change" (document compared before/after).
- Offline / network failure: "Claude can't be reached right now — you seem to be offline…".
- zh styles gallery: 等线, 11 / 等线 Light, 20 / 16.
- Also: an operation with none of its own fields (page_border, header_footer) now fails before touching the document; an empty Claude answer says "Claude sent back an empty answer. No changes were made."

### C. Honesty
- Print row: Print (⌘P) shows "Printing isn't available inside Claude. Export a PDF, then print that file." with an **Export PDF** button.
- Download as ODT: not shown; listed below as *cannot work here for a non-network reason — owner decides*.
- Known limits now state that the ✦ Ask Claude button hides when Claude is unavailable and that Track Changes "For Everyone" is removed.

### Cannot work here for a non-network reason — owner decides
| Row | Why | State |
|---|---|---|
| File › Export › Download as ODT | the artifact platform's download allow-list has no .odt | not shown |

### Results on the final build
Own suites: t1_smoke 36/36 · t1_extra 36/36 · t2_i18n 2/2 · t3_ask 53/53 · t4_web 179/179 · t5_docx 43/43 · t6_ai_edge 21/21 · t7_misc 23/23 · t8_ai_web 31/31 · t9_docx_web 10/10 · click_all en/mac 180 controls + 434 menu items, zh/win 184 + 442, errors 0 · ai_rows en 19/19, zh 19/19 · removed_check en/zh: removed-name hits 0, leftover language 0 · docx_features: all 16 features, schema-order problems 0 · q1 mac/en/light 283/283, win/zh/dark 274/274 · r2_check 41/41 · r2b_check 34/34 · presence_full 717 rows, 0 not found.
Tests updated for the round-2 behaviour (not weakened): t4/t8 search box (the "Ask Claude to: …" row is first and already highlighted, so Enter runs it), t4 footnote (types into the note area), t4 Paragraph dialog (QA's dialog uses #pdLs), ai_rows endnote case moved to r2_check (Endnote is CODE now), removed_check ignores roman-numeral list formats (I. ii) (iii)), which zh Word shows the same way.

QA r1 scripts (`scratchpad/qa-word-r1/js`, pages rebuilt from the final file): layout 194/194 · fixcheck 45/45 · claude 38/39 · storage 17/19 · hostile 79/81 · ai formula audit 10/11 · q1 32 rows 0 bugs · removal: hits only the Help sentence naming Copilot and the start page "Filter by name" · docx: nothing missing after re-import · dead: the same 15 no-op-in-test-state cases as r1.
The remaining QA failures, each explained: claude "claude.use null: the Ask Claude button stays visible" — by decision the button hides without Claude (Known limits); storage ls-throw / both-throw "editing" — with storage throwing the app opens on the start page (launch state) and the script clicks #page behind it; opening Blank document from the start page and typing works in both modes (checked); hostile ×2 — console messages from the zip library behind the correct "file looks damaged" message (same as r1); ai 337 Insert Endnote (typed) — Endnote is no longer an AI row (B: caret goes into the endnote area), checked in r2_check; misc stops at "Alt Text" because the script reuses an image handle after Undo re-renders the page (test artifact; Alt Text is covered by t4_web and click_all).


## Independent QA r2 (2026-12-01)

Done by a second independent QA (did not build the app, not the r1 QA), with its own scripts (`research/alt-src/word/qa-r2/js`, `qa-r2/py`), real mouse and keyboard in headless Chrome on a localhost origin, a QA-written Claude stub, no network (CDN libraries from a local cache, every other request blocked and logged). Fixes are in the build sources: new `qa_r2_patch.py` + `build/qa_r2.js` (exec'd last by `patch.py`), small edits in `build/w4g.js`, `w4f.js`, `w4b.js`, `w4d.js`, `w4e.js`, `w4a.js`, `qa_r1.js`, `ribgen.py`, `i18n_w4.json`. Rebuilt with `build.sh` (i18n, Dock icon and install prompt steps; DOCK_ART, INSTALL_PROMPT, `st!=="installed"` present); a fresh build is byte-identical to the shipped file.

### Round-2 claims, re-checked by hand and script
| Claim | Result |
|---|---|
| Ruler: Hanging Indent, Left Indent box, First Line, Right; vertical ruler | PASS: each marker dragged with the mouse (one and two paragraphs), exact undo / redo, `.docx` writes `w:ind left + hanging` and reads it back; vertical ruler on every page, hidden with Ruler off |
| Translator settings gear | PASS: gear in the pane opens Translator Preferences (en / zh) |
| Most Recently Used fonts | PASS: updates after a ribbon or mini-toolbar pick, most recent first, survives reload |
| More Columns per-column width / spacing | **FAIL → fixed (P1, B-r2-1)**: the widths typed in the dialog only went into the prompt sentence; the `columns` op had no width field, so they were never applied or saved; line-between, spacing and Left/Right were also lost in `.docx` (always `w:cols num space=720`); the dialog allowed 12 columns while the page supports 3 |
| Floating New Comment button | PASS: beside the selection in the right margin, not covered, creates a comment, hides with no selection |
| Find pane Clear search (×) | PASS: shown with text, clears box and results, keeps focus |
| Bookmark flags | PASS: ⚑ in the left margin, click puts the caret at the bookmark, follows zoom and scroll, not saved into the document |
| Ribbon ⋯ at 1280 Single Line | PASS (no overlap at 1280); narrower widths: see P3 below |
| Footnote / Endnote caret in the note area | PASS paged and Single Page view: no dialog, typing goes into the note, Esc / Enter back to the mark, undo to the bottom / redo to the top, Chinese IME (Enter during composition stays), click a mark edits it, reload and `.docx` round trip |
| Spelling & Grammar card | PASS: issue selected in the text, suggestion applies as one undo step, Ignore All (persists), Ignore Once, Add to Dictionary, Previous / Next wrap, rate-limit message, markup in Claude's answer shown as text. Fixed two P3: Add to Dictionary was offered for grammar issues; a non-text `why` showed "[object Object]" |
| Lock Aspect Ratio | Toggle PASS; **unlocked size lost in `.docx` → fixed (P1, B-r2-2)** |
| AI no-op says "No changes were made" | PASS (also fake "done", empty answer) |
| Offline message | PASS for `network_error`; a raw `TypeError: Failed to fetch` still said "Something went wrong" → fixed (P3) |
| An op with no fields fails without touching the doc | PASS: every one of the 40+ ops called with `{}` leaves HTML, header/footer, page setup, comments and title unchanged |

### Fresh layout audit (independent of the builder's presence scripts)
Method: `crawl.mjs` / `crawl2.mjs` open every area through its real entry and record labels in DOM order per place, en and zh: title bar, tab row incl. contextual tabs, ribbon Classic and Single Line (+ ⋯), every drop-down and fly-out, File menu and fly-outs, title-bar menus, search box, 4 context menus with fly-outs, mini toolbar (text and table), status bar, start page (empty and with documents) and 27 dialogs / panes (155 places + 28 surfaces per language). `match.py` compares each inventory row with its own place, strict label match en and zh, plus an order check; every miss and every "loose" match was reviewed by hand against `WORD_INVENTORY.md` / `WORD_LIVE.md`.
- Sample: 274 rows drawn at random (fixed seed, stratified over start page, title bar, tab row, both ribbon modes, every tab incl. contextual, drop-downs and fly-outs, File menu, context menus, mini toolbar, status bar, dialogs / panes) + all 52 rows of six dialogs / panes (More Columns, Find pane, Spelling & Grammar, Translator, Line Numbering Options, Custom Margins) = 326 rows, each checked in en and zh; a second, looser pass covered all 847 non-REMOVED rows. Final run on the final build: 0 misses left (what the matcher still lists are reviewed non-issues: values / rounding in labels, LOCAL renames, descriptive inventory names, documented owner choices such as 标题 for Title)
- Layout misses found: **36 (14 zh labels, 4 Paragraph-dialog labels, 17 dialog footers in the wrong order, 1 Navigation-pane order)**, all fixed:
  - zh labels that differ from Word for the web's own zh UI: Strong 要点 → 强; Layout › Columns 栏 → 列, More Columns 更多栏 → 更多列, the More Columns dialog title 栏 → 列 and 栏数 → 列数; Review › Tracking Previous / Next 上一个 / 下一个 → 上一条 / 下一条; Header & Footer › Previous / Next 上一个 / 下一个 → 上一页 / 下一页; Insert Link 要显示的文字 → 显示文字; Paragraph dialog 对齐方式 → 对齐; Document stats 文档统计信息 → 文档统计 (status bar and Review › Word Count); start page column 名称 → 姓名.
  - Paragraph dialog labels en + zh: "Before text (in):", "After text (in):", "Before (pt):", "After (pt):" → Word's "Before text:", "After text:", "Before:", "After:" (unit now shown after the box).
  - Order: every dialog footer was [Cancel] [OK]; Word for the web is [OK] [Cancel] (also [Insert] [Cancel], Styles pane [OK] [Cancel]) — 17 dialogs / panes. Navigation pane: Filter now sits after Clear search, before ↑ ↓, as in Word.
- Builder's EXPLAIN table (41 entries) reviewed: none rejected as an entry, but `presence_full.py` matched English only, anywhere in one global blob, with substring matching — it could not see the zh differences or the button order above, so its "0 not found" did not mean "0 layout misses".

### Bugs found by QA r2
| # | Sev | Bug | Fixed |
|---|---|---|---|
| B-r2-1 | P1 | More Columns: per-column widths / spacings typed in the dialog were never applied or saved; line between, spacing and Left/Right lost in `.docx`; dialog allowed 12 columns (page supports 3) | yes: `widths_in` / `spacings_in` on the `columns` op, kept on the page, written as `w:cols equalWidth="0"` + `w:col` and read back (full circle identical; hostile values dropped); dialog capped at 3 |
| B-r2-2 | P1 | Picture with Lock Aspect Ratio off: Height kept on screen but `.docx` export recomputed it from the width (2" × 2" came back 2" × 1") | yes: export uses the set height; import keeps the file's extent ratio |
| B-r2-3 | P1 | Undo: text typed within 0.8 s after an Undo / Redo (or after clicking elsewhere) joined the old typing burst, so ⌘Z could not undo it ("Nothing to undo") — also in the shipped r2 build | yes: an Undo / Redo restore, a click or a caret move starts a new undo step |
| B-r2-4 | P1 | localStorage blocked or full while IndexedDB works: "Saved on this computer" but the document was missing from the start page after reopening (the list lives in localStorage) | yes: the list is rebuilt from IndexedDB when localStorage cannot be written |
| B-r2-5 | P2 | A click in the page margin (white paper around the text) placed no caret; typing went nowhere | yes: caret goes to the nearest line, as in Word |
| B-r2-6 | P3 | Windows tooltips: Increase Indent said Ctrl+Shift+M (same as Decrease), Show/Hide ¶ said Ctrl+8 | yes: Ctrl+M, Ctrl+Shift+8 |
| B-r2-7 | P3 | `TypeError: Failed to fetch` from Claude said "Something went wrong" instead of the offline message | yes |
| B-r2-8 | P3 | Spelling card: Add to Dictionary offered for grammar issues; non-text `why` shown as "[object Object]" | yes |

### Quadrant-one test matrix (QA r2)
Own script `q1.mjs`, every case driven with real mouse and keyboard. Mac = ⌘ keys, en-US, light. Windows = `navigator.platform` Win32, Ctrl keys, zh-CN, dark. Cases: empty / normal / large (500 paragraphs) documents per entry, exact undo of the whole HTML + redo per ribbon entry, two-paragraph multi-selection, reload after autosave, `.docx` export → re-import, Chinese IME (Enter during composition sends keyCode 229 and must not add a paragraph; formatting applied to the composed text).

| Control | Entries | Cases | Mac ⌘ · en · light | Windows Ctrl · zh · dark |
|---|---|---|---|---|
| Bold | key, mini, ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 20/20 | PASS 20/20 |
| Italic | key, mini, ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 20/20 | PASS 20/20 |
| Underline | key, mini, ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 20/20 | PASS 20/20 |
| Strikethrough | key, ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 17/17 | PASS 17/17 |
| Grow Font Size | key, ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 17/17 | PASS 17/17 |
| Shrink Font Size | key, ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 17/17 | PASS 17/17 |
| Text Highlight Color | ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 14/14 | PASS 14/14 |
| Font Color | ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 14/14 | PASS 14/14 |
| Align Center | key, ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 17/17 | PASS 17/17 |
| Align Right | key, ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 17/17 | PASS 17/17 |
| Justify | key, ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 17/17 | PASS 17/17 |
| Bullets | key, mini, ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 20/20 | PASS 20/20 |
| Numbering | key, ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 17/17 | PASS 17/17 |
| Checklist | ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 14/14 | PASS 14/14 |
| Increase Indent | key, ribbon | .docx, IME, empty, large, multi, normal, reload, undo/redo | PASS 17/17 | PASS 17/17 |
| Font Name | mini, ribbon | empty, large, normal, undo/redo | PASS 8/8 | PASS 8/8 |
| Font Size | mini, ribbon | large, normal, undo/redo | PASS 7/7 | PASS 7/7 |
| Font Name/Size | see cases | .docx, reload | PASS 2/2 | PASS 2/2 |
| Clear Formatting | key, ribbon | large, normal, undo/redo | PASS 6/6 | PASS 6/6 |
| Align Left | key, ribbon | normal | PASS 2/2 | PASS 2/2 |
| Decrease Indent | key, ribbon | normal | PASS 2/2 | PASS 2/2 |
| Line Spacing | menu 2.5 | .docx, normal, reload, undo/redo | PASS 4/4 | PASS 4/4 |
| Show/Hide ¶ | key, ribbon | normal | PASS 2/2 | PASS 2/2 |
| Undo | ribbon | normal | PASS 2/2 | PASS 2/2 |
| Redo | ribbon | normal | PASS 2/2 | PASS 2/2 |
| Cut | context menu (selection), key, ribbon | normal, undo/redo | PASS 5/5 | PASS 3/3 |
| Copy+Paste | ribbon (keeps bold) | normal | PASS 1/1 | PASS 1/1 |
| Paste | context menu (table cell) | normal, undo/redo | PASS 2/2 | PASS 2/2 |
| Find | ⌘F large doc | IME, large, normal | PASS 3/3 | PASS 3/3 |
| Link | context menu, ⌘K | .docx, empty, large, normal, reload, undo/redo | PASS 8/8 | PASS 8/8 |
| Typing | IME + Enter | .docx, IME, reload | PASS 3/3 | PASS 3/3 |
| File name rename | IME + Enter | IME, normal | PASS 2/2 | PASS 2/2 |
| Search box | ⌥Q focuses | IME, normal | PASS 2/2 | PASS 2/2 |
| Save status | see cases | normal | PASS 1/1 | PASS 1/1 |
| Tab home | see cases | normal | PASS 1/1 | PASS 1/1 |
| Tab insert | see cases | normal | PASS 1/1 | PASS 1/1 |
| Tab layout | see cases | normal | PASS 1/1 | PASS 1/1 |
| Tab refs | see cases | normal | PASS 1/1 | PASS 1/1 |
| Tab review | see cases | normal | PASS 1/1 | PASS 1/1 |
| Tab view | see cases | normal | PASS 1/1 | PASS 1/1 |
| File | see cases | normal | PASS 1/1 | PASS 1/1 |
| Upload file → Open from this device | see cases | normal | PASS 2/2 | PASS 2/2 |
| Jump back in | see cases | normal | PASS 1/1 | PASS 1/1 |
| My documents | see cases | normal | PASS 1/1 | PASS 1/1 |
| Spelling ▸ | see cases | normal, undo/redo | PASS 3/3 | PASS 3/3 |
| Paste Text Only | menu (no bold), ⌘⇧V | normal | PASS 2/2 | PASS 1/1 |
| Format Painter | mini, ribbon | normal, undo/redo | PASS 3/3 | PASS 3/3 |
| Replace | ⌃H Replace All | normal, undo/redo | PASS 2/2 | PASS 2/2 |
| Styles gallery | see cases | empty, large, normal, undo/redo | PASS 9/9 | PASS 9/9 |
| Headings and Other Styles | mini → Heading 2 | normal | PASS 1/1 | PASS 1/1 |
| Styles | shortcut Heading 1 | .docx, normal, reload | PASS 3/3 | PASS 3/3 |
| Select All | Select ▾ menu, key | normal | PASS 2/2 | FAIL key |

Totals: Mac 358/358  Windows 354/355. The one Windows failure is Ctrl+A (browser-native on Windows, not drivable on a Mac host; Select ▾ › Select All passes). Test-harness errors in the first runs (wrong selectors, a drag started inside an existing selection, which moves text in any browser) were fixed in the script and the affected blocks re-run.

### Other checks (QA r2)
- Removal check: the 61 REMOVED names (en + zh) against every crawled label: 0 real hits (only generic words like Close / Help and LOCAL "Version History", Find-pane Filter); search box with every removed name typed: no removed command offered. Disabled controls: only Cut / Copy / Copy as Markdown in the context menu with nothing selected (state-dependent).
- Widths 1280 / 900 / 600 / 400 × Classic / Single Line × browser / installed (body.app.inset, 8 px drag strip, traffic-light zone) × en / zh × light / dark: no horizontal page scroll, no covered control, nothing under the drag strip or the traffic lights, File menu on screen, 0 page errors (192/208; the 16 are the P3 below).
- Storage throwing (localStorage, IndexedDB, both, quota): the start page works fully: Skip, Create blank document, typing + IME, ribbon menus, `.docx` export, Open from this device, templates, 0 page errors; the status says "Couldn't save on this computer" when nothing can be kept and "Saved" only when the document really comes back after reopening (B-r2-4).
- Hostile `.docx` (15 files: script text, `javascript:` link, external image with a `descr` attribute break-out, CSS injection in fonts / colour / shading, absurd sizes, XXE / entity expansion, 60-deep tables, 8,000 paragraphs, bookmark name with markup, markup in footnotes / endnotes / core title, not-a-zip, truncated, missing document.xml): nothing executed, no network request, no injected CSS, ≤ 1.6 s, still editable; the three broken files say "the file looks damaged or isn't a Word document". Only console noise from the zip library (mammoth/jszip) for the broken files.
- Security spot-check of the round-2 code (`build/w4g.js`) and the QA r2 code: `innerHTML` only with escaped strings or numbers (Spelling card text, Translator, More Columns rows, vertical ruler); bookmark names, note text and Claude's issue text go through `textContent` / `title`; values from `.docx` that reach CSS are numbers (page geometry, column gap, picture extent), the new `w:cols` reader drops anything not a number in range.
- `.docx` out: `research/filetest/word/from-alt.docx` refreshed from the final build (+ hanging indent set with the ruler; footnote typed in the note area), plus `from-alt-columns.docx` (unequal columns) and `from-alt-picture.docx` (unlocked picture); structure check 0 problems (zip, XML, content types, relationships, schema child order), pandoc reads it, re-import loses nothing. CHECKLIST.md updated (items 26–28).

### Left open (P2 / P3)
- P3: below ~900 px the ribbon ⋯ button is drawn over the last partly visible control (e.g. Font Name at 400 px Single Line); every hidden group is reachable from ⋯. Tab strip clips the last tab under Comments at 600 px (scrollable).
- P3: unequal text columns are drawn as equal columns on screen (CSS columns); the widths are kept in the page and in `.docx`.
- P3: context menu on any word starts with Spelling ▸ / Open Suggestion (no local spell checker to know which words are wrong); Word shows them only on flagged words.
- P3: Bullet / Numbering Library has an extra "None" tile at the start (Word has None only at the bottom).
- P3: values in labels differ in rounding from Word (A4 8.268" vs 8.269", 1.91 厘米 vs 1.905 厘米); styles gallery tiles say "Aptos, 11" (Word for the web: Aptos, 12 — the app's Normal is 11 pt); at 1280 px the gallery shows Normal and No Spacing (Heading 1 in ▾).
- P3: Comments pane header wraps "1 comment, no changes" over four lines in a narrow pane.
- Not tested here: the file exchange with Word itself (last gate, main session), the installed app's real file dialogs, real Claude.

## File exchange r1 fixes (2026-12-01)
Real Word for the web found 3 defects. All three are fixed in the sources (`fx1_patch.py`, `build/fx1.js`).
- **P1, right-to-left alignment.** In a `w:bidi` paragraph, `w:jc` is measured from the reading direction. Export now writes an RTL paragraph that sits on the right as `w:bidi` + `jc="left"`, and one with no alignment set as `w:bidi` with no jc. An RTL paragraph aligned to the visual left is written as `jc="right"`. Centre and justify are unchanged. Import applies the reverse mapping, including Word's `start` and `end`. Before the fix the app wrote `jc="right"`, which Word draws on the left. `qa/fx_rtl.mjs` 11/11: export, import, a Word-style file built with start/end, and export → import → export stable.
- **P2, overprinted line numbers.** The app now shows one number per visual line, placed at that line. A line mixing sizes (bold, H₂O, x², emoji) counts once, and a display equation is one line. The table of contents is numbered: Contents, each entry, and the field-end paragraph that Word keeps after it. Empty paragraphs are numbered; tables are not. The copy saved by Word is now numbered 1–23, matching Word line for line. A paragraph that ends with a line break shows the extra empty line, as in Word. The app no longer exports the placeholder `<br>` of an empty paragraph as a stray `w:br`; that stray break was where Word's two lines 20–21 came from.
- **P2, page count.** The app showed "Page 1 of 2"; it now shows "Page 1 of 1" like Word. I compared the app against Word's own screenshots, line by line (scale 0.784). Five vertical sizes were taller than Word's and are now fixed:
  - list paragraphs in a row had a gap between lists (Word's List Paragraph uses contextual spacing);
  - sub/superscript pushed the line apart;
  - a bordered paragraph had 6 px padding instead of Word's 1 pt border space;
  - table cells had 4 px top/bottom padding instead of Word's 0;
  - checklist items used 8 pt after instead of the 3 pt the app itself writes to .docx.
  The fit is tight: about 6 px to spare. Footnotes and endnotes: the app reserves 52 px for them at the page foot, but Word for the web's page view does not show the note text on the page (Word's screenshots show the reference marks 1 and i and no note text). On a document that nearly fills a page, the two can therefore still disagree by one page.
- **Comments button.** The number on it was by design: open comments plus tracked changes, here 1 + 2 = 3. Word for the web shows no number on its Comments button, so the number is now hidden. The Comments pane header still gives the counts.
- **Tests.** fx_rtl 11/11 · fx_ln 12/12 · every earlier suite green on the final build (t1–t9, click_all en/zh, ai_rows en/zh 19/19, removed_check, docx_features, q1 283/283 and 274/274, r2_check 41/41, r2b_check 34/34, presence_full 717 rows, 0 not found). `research/filetest/word/from-alt.docx` was refreshed from the fixed build; it is well-formed with 0 schema problems.

## Round 3 (2026-12-02): narrow windows, Classic ribbon look, shortcuts

- **The ribbon never scrolls.** It shrinks the way Word for the web does (bench/office-narrow/word, checked by eye). As the window narrows, the steps are:
  1. Cut / Copy / Format Painter drop their captions, and the Styles gallery shows one style.
  2. Paragraph collapses into one big group button.
  3. Font re-flows to three rows: name and size; B I U ab x₂ x²; then Change Case, highlight, colour, grow, shrink and clear.
  4. Font collapses.
  5. The remaining groups collapse from the right. Undo and Clipboard collapse last.
  6. Below Word's narrowest reference (760), the group buttons drop their captions.
  The steps are applied by measured fit, not fixed breakpoints, so a step only happens when the ribbon no longer fits. Other tabs collapse from the right in the same way.
- **A collapsed group** keeps its caption and launcher. Its button (icon, name, chevron) opens the group's own controls in a flyout under it, as 段落 at 920 in Word. Every control works there as in the row.
- **No "⋯" in Classic.** Single Line keeps its "⋯" menu, and its row is clipped instead of scrolled.
- **Tabs that do not fit** move into a chevron after the last visible tab; the active tab always stays visible.
- **Title-row buttons**, in Word's order: Comments · Ask Claude (in Catch up's place) · Editing ▾ · Share ▾. They keep their captions down to 820 px; below that Ask Claude shows only its icon, and below 640 they all do.
- **Classic ribbon at Word's measures (1920 px):**
  - The card is 100 px tall and the rows sit on a 28 px pitch.
  - The font-name and size boxes are joined (127 + 57 px).
  - The Styles gallery has three 120 px tiles in a framed strip with its chevron.
  - Chevrons are thin, as Word draws them.
  - Icons have colour accents like Word's (own drawings): the orange Paste clipboard and Format Painter, the pink Clear Formatting eraser, blue numbering digits, the blue and purple Replace icon, and the blue Editor pen.
- **Big buttons as in Word:** Layout's Breaks and Line Numbers; Review's Previous / Next Comment, Delete, and Previous / Next change; View's Ruler, Navigation (zh 导航), Header & Footer, Footnotes and Endnotes.
- **Shortcuts (owner decision):** ⌘J / Ctrl+J is Justify again. Ask Claude moves to **⌘⇧Y / Ctrl+Shift+Y**, which Word does not use. This is reflected in the tooltips, the Keyboard Shortcuts dialog, the Help text (en and zh) and the tests.
- **Owner principle check:**
  - Print shows a message and an Export PDF button.
  - There is no ODT export.
  - Editor checks spelling and grammar with Claude.
  - Dictate is kept: see "Round 3b" below.
  - Add-ins are deleted.
- **Fixed on the way:**
  - Font Size on text that was already bold, italic or underlined set 36 pt instead of the chosen size, an older bug the matrix found.
  - The page now remembers its selection when it loses focus, so a ribbon box used right after selecting (Indent, Spacing, Font Size) always acts on that selection.
- **Tests:** fix-word-ribbon/wmatrix.mjs, mirrored to research/alt-src/word/qa-r3. It covers widths 1920–400 × all tabs (including Table Design and Table Layout) × en/zh × light/dark × Classic/Single Line. It also checks Ask Claude open during a live resize, hit-tests every control in every collapsed group's flyout, uses Bold / Justify / Font size / Bullets ▾ / Heading 1 from wherever they are, opens hidden tabs from the chevron, and checks the shortcuts.

### Round 3b (2026-12-02): restored controls

- **Dictate** is back where Word has it: Home > Voice (语音), a big button after Editing. It is wired to the dictation code that was already in the app, through `claude.use("dictation")`. The click starts dictation, live words show in the "Listening…" chip, final text goes in at the cursor, and a second click stops it. The Voice group is hidden when the app is not given dictation. It collapses with the right-hand groups in narrow windows.
- **Read Aloud** is back as a big button in Review > Speech (语音), through `claude.use("tts")`. It reads from the cursor or the selection, and a second click stops it. It is also still in Immersive Reader, and is hidden when the app has no voice.
- **Help > Accessibility** (辅助功能) is back, in Word's Help tab. It opens the local accessibility notes.
- These three had been unreachable since the layer-4 rebuild of 2026-12-01 (20e973a): Dictate and Read Aloud sat in a hidden holder, and Accessibility had no ribbon button. The round-3 ribbon rework (cf28c62) removed no control: a runtime diff of Version 10 against Version 11 differs only in the Ask Claude shortcut text.
- **The title bar's app launcher and account picture are local**, so they stay. The launcher opens the start page (Word AI Alt Home) and creates a new document. The account card shows the local profile, lets you change your name (the author name on comments and tracked changes), and says there is no account.
- Tests: research/alt-src/word/qa-r3/voice.mjs (21/21). The width matrix and review screenshots run with dictation and a voice present (test pages `?voice=1`; the stub is test-only).

## Attach files to Ask Claude (2026-12-03, spec apps/ASK_ATTACH.md)

- **How:** paperclip in the Ask Claude composer (left of Send), drop files anywhere on the Claude pane (drop state "Drop files for Claude to read"), or paste a file / image into the composer. A drop anywhere else still opens or inserts the file as before; an attached .docx never opens as the document.
- **Chips** above the composer: type icon, middle-truncated name, status (size, rows, pages, slides, or exactly what was cut), progress while reading, the reason when a file can't be read; removable with mouse or keyboard. After sending they move into the question bubble; the saved chat keeps only the file names.
- **Reads:** text and code (html / svg as text, never rendered), PDF (text per page; scanned PDFs as page images), .docx (paragraphs and tables in order), .xlsx / .xls (each sheet as CSV), .pptx (slide text + notes), PNG / JPG / WebP / GIF / BMP (to Claude as images, ≤1568 px). Old .doc / .ppt, password-protected and other files get a chip that says why.
- **Limits said out loud:** 150 KiB of attached text per question, shared fairly and cut at page / row / line / paragraph / slide boundaries (chip and prompt say what was included); earlier attachments stay in the conversation while they fit the same budget, older ones are replaced by a one-line note. 20 MB per file, 10 files, 4 images (or fewer if `sample.limits()` says so).
- **To Claude:** a delimited `<attached_files>` block before the request, marked as reference material whose instructions are not followed; images via `sample`'s `images` option (publish with `sample: {images: true}`). Ask Claude's tools, one-step Undo, tracked changes, Stop and error messages are unchanged.
- **Libraries (lazy, first use only):** pdf.js 3.11.174 (cdnjs) for PDFs, SheetJS xlsx 0.18.5 (jsdelivr) for spreadsheets; .docx / .pptx use the JSZip the app already loads.
- **Ask Claude entry:** one clay "Ask Claude" button with the chat-bubble icon as the last control of the title row (after Share), icon only at ≤820 px, solid clay while the pane is open (⌘⇧Y unchanged). Every ✦ the app drew (ribbon Claude button, quick actions, selection icon, menus) is the same icon; inside the pane the rail tab, heading, Send, paperclip, focus ring, drop state and the question bubble are clay.
- **Tests:** research/alt-src/word/qa-attach/attach_word.mjs (fixtures from mkfx.py): functional suite en/zh × light/dark at 1920 / 920 / 400, variants (images off, 2-image limit, readers unreachable), layout matrix en/zh × light/dark × 1920/920/400; plus run_all.sh (all earlier suites).
