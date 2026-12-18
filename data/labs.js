/* 自动生成，请勿手改。来源 tools/source/*.json → python tools/build_ir.py */
window.EXAM_BIG = {
 "updated": "2026-12-18",
 "title": "考试大题",
 "intro": "对应期末的简答题（4×10=40 分）与综合应用题（1×30 分，通常四问、四问侧重不同）。先自己写要点或检索式，再展开参考答案对照；不会的标记出来回章节精读补。",
 "groups": [
  {
   "id": "apply",
   "kind": "code",
   "title": "综合应用题 · 四问式",
   "short": "综合应用",
   "desc": "按 30 分综合题练：每题四问，侧重通常依次为 ①概念与检索词/检索式 ②数据库字段与语法对比 ③查全查准/引文追踪 ④文献著录或 EndNote 处理。先写出自己的检索式和要点，再对照参考答案。",
   "items": [
    {
     "id": "big-A1",
     "title": "企业数字化转型的文献检索与著录",
     "ask": "课题：企业数字化转型的驱动因素与绩效影响。请回答四问：① 划分检索概念块，给出中文同义词和相关词；② 在 CNKI 专业检索中写出检索式（限 2018—2024 年、中文核心期刊），并说明各字段；③ 若检出结果过多，给出至少 3 条缩小范围、提高查准率的措施并改写检索式；④ 从结果中取一篇期刊论文，按 GB/T 7714-2015 写文末著录，并说明如何在 EndNote 里实现「正文前 1 位作者+等、文末前 3 位作者+，等.」。",
     "points": [
      "①概念块+同义词 OR",
      "②CNKI 字段：SU%/TI/KY/LY/YE",
      "③缩检：AND/NOT/字段/年限/核心",
      "④著录模板+Author Lists 分开设置"
     ],
     "answer": "① 概念块：企业（企业/公司/组织）、数字化转型（数字化转型/数字化/数字技术/数字经济）、驱动因素与绩效（驱动因素/影响因素/绩效/创新）。同义词用 OR，块间用 AND；不要漏「数字化转型」的英文 digital transformation。\n② CNKI 专业检索式示例：(SU%=数字化转型 AND SU%=企业) AND (SU%=驱动因素 OR SU%=绩效 OR SU%=影响因素) AND YE BETWEEN ('2018','2024')。说明：SU%= 主题相关匹配；YE 出版年；核心期刊可在高级检索「来源类别」勾选北大核心/CSSCI（专业检索不直接勾，可回车高级检索限定）。高级检索等价：主题=数字化转型；主题=企业；主题=绩效/驱动因素；时间 2018—2024；来源类别=北大核心/CSSCI。\n③ 缩检：限定篇名/关键词（TI=数字化转型 AND KY=企业）；增加 AND 具体对象（如「绩效」）；用 NOT 排除无关（如 NOT SU%=政务）；缩短年限（2022—2024）；限定核心期刊/文献类型；用双引号锁短语、用更专指词。改写示例：(TI=数字化转型 AND SU%=企业 AND SU%=绩效) NOT SU%=政务 AND YE BETWEEN ('2022','2024')。\n④ 著录示例（按模板）：作者. 题名[J]. 刊名, 年, 卷(期): 起止页码. （例：张三, 李四, 王五. 企业数字化转型的驱动因素研究[J]. 管理世界, 2023, 39(5): 1-20.）EndNote：Tools → Output Styles → Edit 样式；Citations → Author Lists 设「If 3 or more authors, list first 1 + 等」；Bibliography → Author Lists 设「If 3 or more authors, list first 3 + , 等.」；保存后在 Word 点 Update Citations and Bibliography。",
     "note": "四问分别考：检索词设计 → CNKI 专业检索字段/年份 → 扩缩检/查准率 → 著录与 EndNote Author Lists；注意正文和文末 Author Lists 是两处不同节点。"
    },
    {
     "id": "big-A2",
     "title": "人工智能在高等教育中的应用（中文+英文检索）",
     "ask": "课题：人工智能在高等教育中的应用。四问：① 写出中英文检索词（含同义词、英文截词）；② 分别写出 CNKI 与 WOS 检索式（限 2019 年以后），并对比两库字段代码；③ 解释 WOS 中 TS=(\"artificial intelligence\") 与 TS=(artificial intelligence) 的区别，以及 CNKI 的 TI=人工智能 与 TI%人工智能 的区别；④ 找到一篇高被引论文后，如何用引文法由远及近、由近及远继续找文献？参考文献与施引文献各指什么？",
     "points": [
      "①同义词/截词",
      "②CNKI: SU%= / YE; WOS: TS= / PY / 引号",
      "③引号锁短语 vs 默认词形还原；=完整包含 vs %分词",
      "④施引文献（由远及近）/参考文献（由近及远）+引文索引"
     ],
     "answer": "① 中文：人工智能/智能技术/AI/机器学习/深度学习；高等教育/高校/大学/教育/教学/学习。英文：artificial intelligence / AI / machine learning / deep learning；higher education / university / college / education / teaching / learning；可用截词 educat*、learn*、intelligen* 等（WOS 的 * 截词）。\n② CNKI：(SU%=人工智能 OR SU%=AI OR SU%=机器学习 OR SU%=深度学习) AND (SU%=高等教育 OR SU%=高校 OR SU%=教学) AND YE>=2019。WOS：TS=(\"artificial intelligence\" OR AI OR \"machine learning\" OR \"deep learning\") AND TS=(\"higher education\" OR university OR college OR teaching OR education) AND PY=(\"2019-2026\")（PY 区间按实际写，WOS 与另一字段用 AND 连接）。字段对照：CNKI 主题 SU ↔ WOS 主题 TS；来源 LY ↔ SO；年 YE ↔ PY；关键词 KY ↔ AK；摘要同为 AB；篇名同为 TI。WOS TS 覆盖标题、摘要、作者关键词、Keywords Plus。\n③ WOS：TS=(\"artificial intelligence\") 双引号锁定精确短语并关闭词形还原/同义扩展，结果较精准；TS=(artificial intelligence) 不加引号，默认启用词形还原和拆词/同义词扩展，可能命中 intelligence、intelligent 变形或分散词，结果更宽。CNKI：TI=人工智能 要求标题完整包含这一词串（不拆分）；TI%人工智能 分词模糊匹配（词可任意顺序/间隔），结果更宽更杂。\n④ 由远及近（找施引文献）：查该高被引论文被哪些文献引用过，了解后续研究与最新进展；依靠引文索引 SCI/SSCI/A&HCI、CSCD、CSSCI（WOS 的 Times Cited / Citing Articles）。由近及远（找参考文献）：查该论文引用了哪些文献及这些文献的参考文献（越查越旧），适合历史/背景，起点选综述/评论/高质量专著。参考文献=被引文献（目标文献引用的，向过去）；施引文献=引用了目标文献的（向未来）。",
     "note": "四问覆盖：检索词准备 → 两库句法对照 → 精确/模糊机制 → 引文追踪。WOS 没有 =/% 运算符，靠引号；TS 比 TI 宽。"
    },
    {
     "id": "big-A3",
     "title": "文献类型、标识与各类型著录格式",
     "ask": "四问：① 按加工程度说明一次、二次、三次文献并各举 2 例（综述、维基百科属于哪类？）；② 写出 PPT 十种主要文献类型标识及少见扩展；判断：会议论文出版后的析出文献、网页电子公告、在线发表期刊论文分别用什么标识；③ 写出图书、期刊、学位论文、会议论文、网络文献的著录格式并各举一例；④ 说明 /OL 什么时候加、怎么加，标准文献 GB/GB/T/GB/Z 如何区别？",
     "points": [
      "①一次/二次/三次+例子",
      "②M J C D P DB R N S EB + 少见 A G CP CM DS Z; C; EB/OL; J/OL",
      "③五种格式模板",
      "④/OL 看引用版本；GB 强制/GB/T 推荐/GB/Z 指导性"
     ],
     "answer": "① 一次文献：作者原始研究成果，如期刊论文原始正文、专利说明书、学位论文、科技报告；二次文献：对一次文献加工整序的检索工具，如目录、题录、索引、文摘；三次文献：在二次文献基础上综合评述与工具书，如综述、述评、年鉴、手册、百科全书（维基百科属三次文献）。注意：文摘=二次，综述/维基百科=三次（若课程有把综述放二次/三次边界，按老师口径说明）。\n② 十种：M 图书、J 期刊、C 会议、D 学位论文、P 专利、DB 数据库、R 报告、N 报纸、S 标准、EB 电子公告；少见扩展：A 档案、G 汇编、CP 计算机程序、CM 舆图、DS 数据集、Z 其他。会议论文出版后的析出文献仍用 [C]（写作 [C]//）；网页电子公告 [EB/OL]；在线发表期刊论文 [J/OL]。\n③ 图书：[序号] 主要责任者. 书名[M]. 出版地: 出版社, 出版年: 引文页码.（例：黄敏学. 网络营销[M]. 武汉: 武汉大学出版社, 2000: 36-48.）\n期刊：作者. 题名[J]. 刊名, 年, 卷(期): 起止页码.（例：陈劲, 杨硕, 吴善超. 科技创新人才能力的动态演变及国际比较研究[J]. 科学学研究, 2023, 41(6): 1096-1105.）\n学位论文：作者. 题名[D]. 保存地: 授予单位, 年.（例：黄颖. 基于专利文献的技术演化路径识别方法研究[D]. 北京: 北京理工大学, 2019.）\n会议论文：作者. 题名[C]//编者. 文集名. 出版地: 出版者, 年: 起止页码.\n网络文献：作者. 题名[EB/OL]. (更新日期)[引用日期]. URL.\n④ /OL 用于从网络获取的电子版/在线资源：网页/电子公告 [EB/OL]、在线期刊 [J/OL]、联机数据库 [DB/OL]；引用纸本不加（如纸本图书 [M]）。载体标识还有 CD、MT、DK；加在文献类型标识后用斜杠。GB 强制性国家标准、GB/T 推荐性国家标准、GB/Z 国家标准化技术指导性文件；标准的审批级别另分国际/国家/部颁/企业。",
     "note": "基础送分题：十种标识 M J C D P DB R N S EB 必须默写；[J] 前不加点；[J]/[C] 后有点再接来源；会议析出用 //；/OL 看实际获取版本。"
    },
    {
     "id": "big-A4",
     "title": "专利检索、IPC 分类与 EndNote 格式修改",
     "ask": "四问：① 专利检索常用哪些字段？德温特中 TS、AU、PN、IP、AN、AC 各表示什么？② 解析 IPC 分类号 A47L1/06 和 A21B1/00 的级别与含义，写出 A–H 八个部；③ 按 GB/T 7714-2015 著录一条专利（申请人张三，专利《一种智能节电器》，专利号 202310123456.7，2024-06-01 公告）；④ PPT 作业：某学位论文被写成「郭俊芳. 基于语义挖掘…[D], 2016.」缺所在地与授予单位，中文文献又出现 et al，如何用 EndNote 修正并更新到 Word？",
     "points": [
      "①德温特字段",
      "②IPC 五级/A–H",
      "③专利格式 [P]",
      "④Reference Type→Thesis+字段；Author Lists 等；Update"
     ],
     "answer": "① 专利常用字段：主题、专利发明人、专利权人、分类代码（IPC/德温特分类号）、专利号、申请/公开日期等。德温特：TS=主题（含专利名称和摘要）、AU=发明人（Inventor）、PN=专利号、IP=国际专利分类号（IPC）、AN=专利权人名称、AC=专利权人代码（另有 AD 申请详情、GA 入藏登记号等）。专利权人代码后缀：ABCD-C 标准公司、ABCD-N 非标准、ABCD-R 前苏联机构、ABCD-I 个人。\n② A47L1/06：A=部（人类生活必需）、A47=大类（部+两位数字）、A47L=小类（大类+大写字母）、1/06=小组（斜线后非 00 且至少两位数字）；A21B1/00：A=部、A21=大类、A21B=小类、1/00=大组（斜线后为 00）。八个部：A 人类生活必需；B 作业；运输；C 化学；冶金；D 纺织；造纸；E 固定建筑物；F 机械工程；照明；加热；武器；爆破；G 物理；H 电学。\n③ 张三. 一种智能节电器: 202310123456.7[P]. 2024-06-01.\n④ 学位论文：在 EndNote 选中该条 → Reference Type 改为 Thesis → 补填 Place Published（北京）与 University（北京理工大学）、Year（2016）→ 保存；中文文献 et al：确认条目作者录全，使用 Chinese Std GBT7714 (numeric) 样式，并在 Bibliography → Author Lists 将缩写词设为「, 等.」（正文对应 Citations → Author Lists 也检查）；最后在 Word 的 EndNote 选项卡点 Update Citations and Bibliography 刷新，得到「郭俊芳. 基于语义挖掘的技术创新路径分析与评价方法研究[D]. 北京: 北京理工大学, 2016.」与「周源, 刘怀兰, 廖岭, 等. …」。",
     "note": "专利三要素：题名: 专利号[P]. 日期；IPC 大组 /00、小组非00至少两位；EndNote 是两个层面：文献字段→参考类型/字段，输出样式→Bibliography/Author Lists。"
    },
    {
     "id": "big-A5",
     "title": "选题、检索方法与文献综述",
     "ask": "四问：① 按 PPT 说明毕业设计选题的完整过程，范文参考有什么禁忌？② 常规法有哪三种？各自适合什么情况？③ 引文法「由远及近」「由近及远」分别查什么、依赖哪些工具、优缺点是什么？交替法是什么？④ 结合 PPT 例一/例二，说明文献综述如何组织材料与写述评（如何指出不足并引出本研究）。",
     "points": [
      "①选题范围→文献检索→具体题目→范文（不能同题）→发现问题→形成内容",
      "②顺查/倒查/时间抽样",
      "③施引文献 vs 参考文献；引文索引；越查越旧",
      "④主题/时间或分类组织；有述有评；不足→空白→本文"
     ],
     "answer": "① 选题范围（宽泛领域/关键词）→ 文献检索（知网、CSSCI 等）→ 具体题目 → 范文参考 → 发现问题形成题目 → 结合范文形成研究内容；范文参考绝对不能是同一题目下的范文（避免重复/抄袭），学的是结构写法；文献检索得到的材料也就是文献综述章节内容。\n② 常规法：顺查法（从某概念提出时间起过去到现在逐年查，系统性强、费时，如小世界网络 1998/无标度网络 2000）；倒查法（从现在向过去回溯，重视新信息，可按信息量要求随时停止，适合写论文找参考文献）；时间抽样法（抽关键期/鼎盛期，如 2003 SARS 研究集中爆发）。\n③ 由远及近：查到种子论文被哪些文献引用（施引文献），了解后人评论/后续研究/最新进展，被引次数越多通常越重要；依靠引文索引 SCI/SSCI/A&HCI、CSCD、CSSCI（WOS Times Cited/Citing Articles）。由近及远：查种子论文参考了哪些文献及参考文献的参考文献（回溯），适合历史研究/背景；缺点是越查越旧、越来越偏离当前专题，起点最好选综述、评论或高质量专著。交替法=常规法找一批文献 + 引文法追溯，交替进行。\n④ 组织：按主题/时间脉络（例一：Mansfield 概率模型→Romeo 扩展→Rose & Joskow 三种模型→Kerr & Newell 政策工具）或按类别（例二：显性政策响应/隐性政策响应→动机/国际比较）；述评：评价已有研究贡献与不足，指出研究空白并引出本文目的。如例二述评指出现有政策路径研究多从政策要素/整个产业过程出发，缺乏微观思考、宏观路径不利于实施 → 引出引入并改进社会结构矩阵、用互惠性传导、有向图展示路径的探索性研究。综述要「有述有评」，不是罗列文献。",
     "note": "这题把第6章整成四问：流程 → 常规法 → 引文法/交替法 → 综述述评；答「由远及近=施引文献/向未来，由近及远=参考文献/向过去」是核心区分。"
    },
    {
     "id": "big-A6",
     "title": "EndNote 格式修改与 Word 排版",
     "ask": "四问：① 在 EndNote 中想把正文引用显示成「前 1 位作者 + 等」、文末显示「前 3 位作者 + ，等.」，分别在 Output Style 的哪个节点改？② Author Lists 与 Author Name 有什么区别？Template、Sort Order 各管什么？③ PPT 作业中：中文文献出现 et al、作者只列 1 位、学位论文缺「北京: 北京理工大学」、文末「等/et al」混排，分别如何修？④ 在 Word 中怎样一键切换引用样式（如顺序编码制→著者-出版年制）和一键更新？两者区别是什么？",
     "points": [
      "①Citations → Author Lists / Bibliography → Author Lists",
      "②名单人数/省略词 vs 姓名格式；模板/排序",
      "③Reference Type/字段；补作者；缩写词；样式语言",
      "④Select Another Style vs Update Citations and Bibliography"
     ],
     "answer": "① 正文：Tools → Output Styles → Edit 样式 → Citations → Author Lists，设「If 3 or more authors, list the first 1 author(s) and abbreviate with: 等」；文末：Bibliography → Author Lists，设「If 3 or more authors, list the first 3 author(s) and abbreviate with: , 等.」。两处分开，保存样式。\n② Author Lists 控制作者列表显示人数与省略词（等/et al）及分隔符；Author Name 控制作者姓名格式（姓前名后、名缩写、大小写等），不控制人数。Templates 控制「引用/各类型文献的模板内容与标点」（正文引用模板如 [Bibliography Number]/Author(Year)，文末按 Reference Type 的模板）；Sort Order 控制排序（正文括号内多篇文献的排列顺序、文末列表顺序）。\n③ 中文文献 et al：检查是否用了英文样式/Author Lists 缩写词为 et al，改用中文 GBT7714 样式并把缩写词改为「, 等.」；作者只列 1 位：检查 EndNote 条目作者字段是否录全（只有 1 位时样式无法输出前 3 位），补全作者；学位论文缺所在地/单位：把该条 Reference Type 改为 Thesis，填 Place Published=北京、University=北京理工大学、Year=2016；等/et al 混排：中英文文献应使用各自样式/缩写词，不要把「, et al.」留在中文文献，统一中文样式/Author Lists。\n④ 一键切换样式：Word 的 EndNote 选项卡 → Style/样式下拉 → Select Another Style… 选 Chinese Std GBT7714 (numeric) 或 (author-year)；一键更新：EndNote 选项卡 → Update Citations and Bibliography。区别：切换样式是换一整套输出格式（数字角标 ↔ 作者-年份等），更新是按当前样式重新生成正文引文与文末参考文献（修改库或样式后刷新）。",
     "note": "★ 易混：Citations 和 Bibliography 各自有 Author Lists（正文/文末可不同）；Author Name≠Author Lists；Select Another Style=换样式，Update=刷新。"
    },
    {
     "id": "big-A7",
     "title": "检索策略：短视频使用与学习效率",
     "ask": "课题：大学生短视频使用与学习效率的关系。四问：① 画出概念块（至少 3 个）并列出同义词、英文词与可用的截词；② 写出 CNKI 专业检索式（篇名含短视频，主题不含游戏，出版年 2020—2025）；③ 写出 WOS 等价检索式（用 TS/TI/PY、精确短语和必要括号）；④ 初检得到 5000 条，如何缩小范围提高查准率？若只得到 2 条又如何扩大提高查全率？至少各给 3 条措施。",
     "points": [
      "①概念块/同义词/截词",
      "②TI=短视频 NOT SU%=游戏 AND YE BETWEEN",
      "③TS=(\"short video\" OR ...) NOT TS=(game) AND PY=...",
      "④缩检/扩检+查全查准公式"
     ],
     "answer": "① 概念块：短视频（短视频/抖音/快手/短视频平台；short video / TikTok / Douyin / short-form video）；大学生（大学生/本科生/高校学生/青年学生；college student* / undergraduate* / university student*）；学习效率（学习效率/学业成绩/学习投入/注意力；learning efficiency / academic performance / learning outcome / attention）。英文截词：student*、video*、learn*。\n② CNKI 专业检索：TTI=短视频 NOT SU%=游戏 AND YE BETWEEN ('2020','2025')\n（即 TI=短视频（篇名完整包含）NOT SU%=游戏（排除主题相关游戏）AND YE BETWEEN ('2020','2025')；若加「大学生/学习效率」可：(TI=短视频 AND (SU%=大学生 OR SU%=高校学生) AND (SU%=学习效率 OR SU%=学业成绩)) NOT SU%=游戏 AND YE BETWEEN ('2020','2025')）。\n③ WOS：(TI=(\"short video\" OR \"short-form video\" OR TikTok OR Douyin) NOT TS=(game OR gaming)) AND TS=(\"college student*\" OR undergraduate* OR \"university student*\") AND TS=(\"learning efficiency\" OR \"academic performance\" OR \"learning outcome\" OR attention) AND PY=(2020-2025)。注意精确短语用双引号，* 截词，NOT 排除主题游戏，PY 用区间且与其他条件 AND 连接。\n④ 缩检（提高查准率）：减少同义词/相关词，尤其「短视频」只保留核心词；增加 AND 限定（大学生、学习效率）；字段限定为 TI/SU/KY，用引号锁短语；用 NOT 排除无关（游戏、营销）；缩短年限、限定核心期刊/文献类型；精确匹配替代模糊、收紧 NEAR、用截词更谨慎。扩检（提高查全率）：增加同义词/英文缩写并用 OR 连接；用上位词/相关概念（如「社交媒体使用」「媒介使用」）；放宽年限/文献类型/来源类别；去掉 NOT 或减少 AND；增加截词 *、用模糊匹配；去字段限制、改主题 SU/TS 或全文。查全率 R=检出相关/全部相关；查准率 P=检出相关/检出总数；两者通常相互制约，按需求平衡。",
     "note": "四问依次：检索词 → CNKI 特殊语法（TI=… NOT SU%=… AND YE BETWEEN）→ WOS 特殊语法（TS/TI/PY/引号）→ 扩缩检与查全查准。"
    },
    {
     "id": "big-A8",
     "title": "CNKI 与 WOS 的字段与匹配全面对比",
     "ask": "四问：① 分别写出 CNKI 与 WOS 的主题、篇名、作者、来源、出版年、关键词、摘要、ISSN、DOI 字段代码对照；② CNKI 的 =、%、%= 各是什么意思？WOS 有没有「精确/模糊」运算符？WOS 精确短语怎么表示？③ 解释 TI=数据挖掘 与 TI%数据挖掘、AU=陈劲 与 AU%陈劲 的结果差异，说明为什么长文本与短字段规则不同；④ WOS 的 TS 与 TI 有什么区别？什么时候用 TS、什么时候用 TI？",
     "points": [
      "①对照表",
      "②CNKI =/%/%=；WOS 无，靠引号+词形还原",
      "③长字段完整包含/分词；短字段完全相等/包含",
      "④TS 宽（题录+摘要+关键词+KP），TI 精准"
     ],
     "answer": "① 对照：主题 CNKI SU ↔ WOS TS；篇名 TI ↔ TI；作者 AU ↔ AU；来源/刊名 LY（旧 JN）↔ SO；出版年 YE ↔ PY；关键词 KY ↔ AK（WOS 另有 KP=Keywords Plus）；摘要 AB ↔ AB；ISSN SN ↔ IS；DOI DOI ↔ DO。\n② CNKI：= 对短字段（KY/AU/LY 等）是完全相等/精确，对长文本（TI/AB/FT/RF）是完整包含（不拆词）；% 对短字段是包含（子串），对长文本是分词模糊匹配（词可任意顺序/间隔）；%= 是相关匹配，主题 SU 推荐使用（SU%=）。WOS：没有 CNKI 这种 =/% 精确/模糊运算符；默认开启词形还原、词干提取（mouse 命中 mice、color 命中 colour）；精确短语用英文双引号 \"...\" 锁定（同时关闭词形还原/同义扩展）；另有 Exact Search 开关、* 截词、? 单字符通配、NEAR/n 位置算符。\n③ TI=数据挖掘：标题必须完整包含整串「数据挖掘」（不拆分），精确、结果少；TI%数据挖掘：对「数据挖掘」分词后模糊匹配（数据、挖掘可分散、任意顺序），结果多而杂。AU=陈劲：作者名正好是「陈劲」，精确；AU%陈劲：作者名包含「陈劲」，可命中「陈劲松」等。规律：长文本 TI/AB/FT/RF 内容长、需要控制短语完整性 → =完整包含、%分词；短字段 KY/AU/LY/FU/CLC 本身就是规范词/值 → =完全相等、%子串包含。\n④ TS（Topic）覆盖标题、摘要、作者关键词、Keywords Plus，查全率高、适合主题调研；TI 只查标题，查准率高但易漏检；主题探索/系统检索用 TS，已知精确题名、专指概念或提高查准率时用 TI。",
     "note": "把最常考的「字段对照 + 匹配运算符差异 + TI vs TI% / AU vs AU% + TS vs TI」浓缩在一题；缩写：CNKI 来源 LY（JN）、WOS 来源 SO；CNKI * 是一框式逻辑与，WOS * 是截词。"
    }
   ]
  },
  {
   "id": "qa",
   "kind": "qa",
   "title": "简答题专项 · 4×10",
   "short": "简答题",
   "desc": "简答题 4 道×10 分：按要点分条作答。先自己列关键词，再展开参考答案对照，漏掉的要点补进笔记。",
   "items": [
    {
     "id": "big-Q1",
     "title": "文献的定义、三要素与类型划分",
     "ask": "简述文献的定义及三要素，并按载体形式、加工程度、出版形式三类划分文献类型。",
     "answer": "文献：记录有知识的一切载体。三要素=知识+载体+记录方式：有知识内容；有记录知识的物质载体（纸张、感光材料、磁性材料等）；有保存和传递知识的记录方式（文字、图形、符号、视频、声频等）。按载体形式：印刷型、缩微型、声像型、电子型。按加工程度：一次文献（原始文献：期刊论文原始正文、专利说明书、学位论文、科技报告）、二次文献（目录、题录、索引、文摘）、三次文献（综述、述评、年鉴、手册、百科全书、维基百科）。按出版形式：图书、期刊、会议论文、学位论文、专利、科技报告、标准文献、报纸、产品资料、科技档案。",
     "note": "三要素写全；三维度不能串（图书/期刊是出版形式不是载体形式）。"
    },
    {
     "id": "big-Q2",
     "title": "十种主要文献类型标识与少见扩展",
     "ask": "写出 PPT 十种主要文献类型标识（含英文/对应中文），补充至少 3 种少见类型标识和 4 种载体标识。",
     "answer": "十种：M 图书（Manuscript）、J 期刊（Journal）、C 会议（Conference）、D 学位论文（Dissertation）、P 专利（Patent）、DB 数据库（Database）、R 报告（Reporter）、N 报纸（Newspaper）、S 标准（Standard）、EB 电子公告（Electronic bulletin）。少见扩展（任写 3）：A 档案、G 汇编、CP 计算机程序、CM 舆图、DS 数据集、Z 其他。载体标识：OL 联机网络、CD 光盘、MT 磁带、DK 磁盘。例：[EB/OL]、[J/OL]、[DB/OL]、[M/CD]。",
     "note": "10 个必默写；会议论文出版析出仍 C；别把专利 P 和标准 S 写反。"
    },
    {
     "id": "big-Q3",
     "title": "核心期刊与七大遴选体系",
     "ask": "什么是核心期刊？国内七大核心期刊遴选体系有哪些？重点记住哪两个？",
     "answer": "核心期刊：某学科（或领域）中发文较多、使用率（含被引率、摘转率和流通率）较高、学术影响较大的期刊。七大体系：①北京大学图书馆《中文核心期刊要目总览》（北大核心）②南京大学《中文社会科学引文索引》CSSCI（南大核心）③中国科学技术信息研究所《中国科技论文统计源期刊》CSTPCD ④中国社会科学院文献信息中心《中国人文社会科学核心期刊》CHSSCD ⑤中国科学院文献情报中心《中国科学引文数据库》CSCD ⑥武汉大学《中国核心期刊目录》RCCSE ⑦中国知网《中国引文数据库》CCD。重点：北大核心、南大核心 CSSCI。",
     "note": "CSSCI 别与 CSCD 混：CSSCI 南大（社科），CSCD 中科院（科学引文）。"
    },
    {
     "id": "big-Q4",
     "title": "ISBN / ISSN / DOI 对比",
     "ask": "指出 ISBN、ISSN、DOI 各标识什么对象；说明 10 位与 13 位 ISBN 的构成；DOI 的格式特点。",
     "answer": "对象：ISBN 国际标准书号→图书/版本；ISSN 国际标准连续出版物编号→期刊、报纸等连续出版物；DOI 数字对象标识符→具体内容对象（论文、数据集等）并提供持久链接。10 位 ISBN（2007 年前）：国别语种识别代码—出版社号—书序号—校验码四段，用「-」相连，如 7-5383-0276-X。13 位 ISBN（2007 年 1 月起）：采用 EAN，在 10 位 ISBN 前加 978 或 979 前缀，中间与原前九位相同，最后一位是新校验码，如 978-7-307-20589-5。DOI：以 10 开头，前缀与后缀以斜线分隔（10.xxxx/xxxx），如 10.1111/dome.12082；并非所有文章都有 DOI，无 DOI 可用持久 URL；APA 7 常写 https://doi.org/10.xxxx/xxxx。",
     "note": "ISBN 图书、ISSN 期刊、DOI 内容对象；13 位=978/979+原前9位+新校验位。"
    },
    {
     "id": "big-Q5",
     "title": "GB/GB/T/GB/Z 与 /OL 的用法",
     "ask": "说明 GB、GB/T、GB/Z 的区别；网络文献什么时候加 /OL、加在哪里、怎么著录？",
     "answer": "GB=强制性国家标准代号；GB/T=推荐性国家标准代号；GB/Z=国家标准化技术指导性文件（指导性技术文件）。三者都是我国国家标准体系代号，约束力不同。另：标准按审批机构级别分国际标准、国家标准、部颁标准、企业标准四级，别和 GB/GB/T/GB/Z 混。网络文献：当引用的是从网络获取的电子版/在线资源时，在文献类型标识后用斜杠加载体标识 /OL：网页/电子公告 [EB/OL]、在线期刊 [J/OL]、联机数据库 [DB/OL]；引用纸本不加（[M]）。著录格式：[序号] 主要责任者. 题名[文献类型标识/OL]. (更新或修改日期)[引用日期]. 获取和访问路径。例：国务院. …[EB/OL]. (2016-07-28)[2023-09-14]. http://www.gov.cn/…。在线发表：[J/OL] + DOI/URL + 引用日期。",
     "note": "★ /OL 看实际引用版本，不是「有网络版就加」；网络文献三件套：日期(更新)+[引用日期]+URL。"
    },
    {
     "id": "big-Q6",
     "title": "图书/期刊/学位论文著录格式与作者规则",
     "ask": "写出图书、期刊论文、学位论文的文末著录格式并各举一例；说明责任者的著录规则（数量、中文/英文省略词、英文姓名写法）。",
     "answer": "图书：[序号] 主要责任者. 书名[M]. 出版地: 出版社, 出版年: 引文页码.（整本不写页码）例：黄敏学. 网络营销[M]. 武汉: 武汉大学出版社, 2000: 36-48.\n期刊：[序号] 主要责任者. 题名[J]. 刊物名称, 出版年, 卷(期): 起止页码. 例：陈劲, 杨硕, 吴善超. 科技创新人才能力的动态演变及国际比较研究[J]. 科学学研究, 2023, 41(6): 1096-1105.\n学位论文：[序号] 主要责任者. 题名[D]. 保存地: 授予单位, 年份. 例：黄颖. 基于专利文献的技术演化路径识别方法研究[D]. 北京: 北京理工大学, 2019.\n作者规则：≤3 个全部录入；超过 3 个只录前 3 个，中文后加「，等」，英文后加「, et al」；中文文献不用 et al、英文文献不用「等」；欧美著者姓前名后，名可缩写且省略缩写点（Wang X、Porter A L）；标点上题名后直接跟 [类型]（J 前没有点），[J] 后加句点再接刊名。",
     "note": "模板四段；页码可选（图书整本不写）；3 位以上前 3+等/et al；英文姓前名后无缩写点；J 前无点。"
    },
    {
     "id": "big-Q7",
     "title": "会议论文、网络文献、在线发表期刊的著录",
     "ask": "分别写出会议论文析出文献、网络电子公告、在线发表（优先出版）期刊论文的著录格式和标识。",
     "answer": "会议论文析出：[序号] 主要责任者. 题名[C]//编者. 文集名. 出版地: 出版者, 出版年: 起止页码. 例：宋晓舒, 程东明. 传统图书馆和数字图书馆[C]//图书情报工作杂志社. 图书馆学情报学研究论文选. 北京: 科学技术文献出版社, 2002: 1-2. 会议论文即使后来结集出版仍是 C。\n网络电子公告：[序号] 主要责任者. 题名[EB/OL]. (更新或修改日期)[引用日期]. 获取和访问路径.\n在线发表（优先出版）期刊：[序号] 主要责任者. 题名[J/OL]. 期刊名, 年[引用日期]. DOI 或 URL. （有正式卷期后按卷期页码著录，标 [J/OL] 或 [J]）。",
     "note": "会议析出用 [C]//；网页 [EB/OL]；在线发表是期刊 [J/OL] 不是 EB/OL。"
    },
    {
     "id": "big-Q8",
     "title": "检索式构成与逻辑算符",
     "ask": "检索式由什么构成？AND、OR、NOT 的作用是什么？以「计算机动画电影」为例写出中英文检索式并说明括号、截词、位置算符。",
     "answer": "检索式=检索词+连接组配符号；可具体写作「字段代码+匹配运算符+检索值」，各条件用逻辑算符连接。AND/*：两词同时出现，缩小范围；OR/+：任一出现，扩大范围，连接同义词/相关词；NOT/-：排除后面的词，缩小范围；括号决定优先级。中文检索式：(计算机 OR 电脑) AND (动画 OR 卡通) AND 电影。英文：computer* AND (animat* OR cartoon*) AND (movie* OR film* OR motion NEAR/4 picture*)。括号让同义词 OR 先算；computer*、animat* 截词覆盖词形；NEAR/4 限定 motion 与 picture* 距离小于 4 个词且不考虑顺序。",
     "note": "概念块内 OR、块间 AND；* 截词；NEAR/n 不计顺序；注意知网一框式 * 是 AND。"
    },
    {
     "id": "big-Q9",
     "title": "截词符、通配符、位置算符与短语检索",
     "ask": "说明截词符 *、通配符 ?、位置算符 NEAR/n 与 SAME 的作用，短语检索怎么写；不同数据库有什么差异？",
     "answer": "*（截词）：代表零个或多个字符，检索词尾/词根相同的词，如 comput*（compute/computed/computer/…），behavi*r（behaviour/behavior），提高查全率、防漏检。?（通配）：代表恰好一个字符，如 wom?n（woman/women）。NEAR/n（位置）：两词之间单词数小于 n，且不考虑两词先后顺序；NEAR/0 表示相邻；例 Beverage NEAR/5 bottle。SAME：在 WOS 地址检索中限定检索词出现在同一地址；在其他字段作用近似 AND。短语检索：用英文双引号 \"data mining\" 锁定完整短语；WOS 加引号同时关闭词形还原/同义扩展，NEAR 表达式中的短语也要加引号。差异：WOS 用 * 截词、? 通配；CNKI 一框式的 * 是逻辑「与」，CNKI 专业检索用 %（模糊）、%=（相关），不要套 WOS 语法。WOS 含 NEAR 的表达式不能同时用 AND。",
     "note": "NEAR/n 最大特点是不计顺序；NEAR/0 相邻；WOS * 截词 vs CNKI * 与。"
    },
    {
     "id": "big-Q10",
     "title": "结果过多/过少与查全率、查准率",
     "ask": "检索结果过多或过少的原因分别是什么？如何缩小/扩大范围？写出查全率、查准率公式并说明关系。",
     "answer": "过多原因：选用多义检索词；检索词太少；截词截得过短；未用短语 \"\"；该用 AND 用了 OR；匹配算符错误（相关/模糊/精确）。缩检（提查准）：专有词汇、减少同义词和相关词；增加 AND；NOT 排除；字段限定（题名/主题词）；缩短年限、限文献类型/语种/出版国；位置算符由松到紧、引号锁短语；精确匹配替代模糊。过少原因：拼写错误；漏掉重要同义词/近义词或隐含概念；检索词过于具体；AND 用太多；未用截词。扩检（提查全）：同义词/近义词用 OR；降低专业指代、加泛指词/上位词；减少年限/类型/语种等限制；删字段/位置限制；词干截词；模糊替代精确。公式：查全率 R=检出的相关文献数/全部相关文献数×100%；查准率 P=检出的相关文献数/检出文献总数×100%。关系：通常相互制约，一个提高往往另一个降低，需按检索目的平衡。",
     "note": "过多→缩检；过少→扩检；公式分母别写反；「减少同义词」是提查准不是扩检。"
    },
    {
     "id": "big-Q11",
     "title": "CNKI 与 WOS 字段代码及匹配差异",
     "ask": "写出 CNKI/WOS 主题、来源、年份、关键词等字段代码对照；说明两库精确/模糊匹配的差异。",
     "answer": "对照：主题 CNKI SU ↔ WOS TS；篇名 TI ↔ TI；作者 AU ↔ AU；摘要 AB ↔ AB；关键词 KY ↔ AK（WOS 另有 KP）；来源/刊名 LY（旧 JN）↔ SO；出版年 YE ↔ PY；机构 AF ↔ AD/OG；ISSN SN ↔ IS；DOI DOI ↔ DO。WOS 的 TS 覆盖标题、摘要、作者关键词、Keywords Plus；CNKI 的 SU 是主题项（按相关度，带主题扩展）。匹配：CNKI 专业检索有 =、%、%=——= 短字段完全相等/长文本完整包含；% 短字段包含/长文本分词模糊；%= 相关匹配（SU 推荐，SU%=）；一框式 * + - 分别是与/或/非。WOS 没有 =/% 精确/模糊运算符：默认做词干提取和词形还原，精确短语用英文双引号 \"\" 关闭词形扩展；支持 * 截词、? 单字符、NEAR/n、SAME；高级检索另有 Exact Search 开关。",
     "note": "必背 4 组：SU/TS、LY/SO、YE/PY、KY/AK；CNKI 匹配 =/%/%=，WOS 无靠引号。"
    },
    {
     "id": "big-Q12",
     "title": "精确/模糊匹配：长文本 vs 短字段",
     "ask": "CNKI 中 TI=数据挖掘 与 TI%数据挖掘 有什么区别？AU=陈劲 与 AU%陈劲 有什么区别？为什么主题只有相关度？WOS 又如何精确检索？",
     "answer": "TI 是长文本：TI=数据挖掘 要求篇名完整包含「数据挖掘」这个整体词串（不拆词），精确、结果少；TI%数据挖掘 将检索词分词后做模糊匹配（如含「数据」「挖掘」，顺序/间隔不限），结果多、查全高。AB、FT、RF 同理。AU 是短字段：AU=陈劲 要求作者名完全等于「陈劲」；AU%陈劲 表示包含「陈劲」（可命中陈劲松等）。KY、LY、FU、CLC 等短字段同样 = 完全相等、% 包含。主题 SU 采用相关度匹配（会做主题词/相关词扩展，新版知网高级检索中主题只提供相关度，专业检索推荐 SU%=），不是简单的精确/模糊二选一。WOS 默认启用词形还原/词干与英美拼写变体，精确短语加英文双引号 \"data mining\"（并关闭词形还原/同义扩展），没有 CNKI 式的 =/%。",
     "note": "长文本=完整包含/分词；短字段=完全相等/包含；SU %= 相关；WOS 引号精确。这是简答高频。"
    },
    {
     "id": "big-Q13",
     "title": "如何查找学位论文",
     "ask": "查找学位论文有哪些途径（至少 4–5 条）？中英文期刊来源分别有哪些主要平台？",
     "answer": "学位论文查找 5 条途径：① 北京工业大学图书馆；② 中国知网（CNKI 学位论文库）；③ 万方数据（学位论文库）；④ ProQuest（国外学位论文 PQDT）；⑤ EBSCO OpenDissertations（开放获取学位论文）。中文学位论文以知网、万方为主，外文可用 ProQuest、EBSCO OpenDissertations；还可用学校图书馆入口。中文期刊来源：中国知网、万方；英文期刊来源：Web of Science、ScienceDirect、Google Scholar 等。",
     "note": "5 条：北工大图书馆、知网、万方、ProQuest、EBSCO OpenDissertations。中英文期刊平台一并记。"
    },
    {
     "id": "big-Q14",
     "title": "专利著录与 IPC 分类结构",
     "ask": "专利文献的著录格式是什么？写出 IPC 的部、大类、小类、大组、小组表示方式及示例，并列出 A–H 八个部。",
     "answer": "专利著录：专利申请者或所有者. 专利题名: 专利号[P]. 公告日期或公开日期. 例：邓一刚. 全智能节电器: 200610171314.3[P]. 2006-12-13.\nIPC 结构：部= A–H 中的一个大写字母（部类名概括范围）；大类=部号+两位数字（如 A21）；小类=大类号+一个大写字母（如 A21B）；大组=小类号+1–3 位数字+\"/\"+\"00\"（如 A21B1/00）；小组=小类号+1–3 位数字+\"/\"+非 00 的至少两位数字（如 A47L1/06，前有至少一个圆点表层级）。完整分类号体现部、大类、小类、大组或小组，下一等级继承上一等级类号。八个部：A 人类生活必需；B 作业；运输；C 化学；冶金；D 纺织；造纸；E 固定建筑物；F 机械工程；照明；加热；武器；爆破；G 物理；H 电学。",
     "note": "大组 /00、小组 /非00至少两位；A47L1/06 是小组，A21B1/00 是大组；专利 [P] 格式。"
    },
    {
     "id": "big-Q15",
     "title": "EndNote：正文与文末作者数量分别在哪里改",
     "ask": "在 EndNote Output Style 中如何让正文引用显示作者「前 1 位+等」、文末参考文献显示「前 3 位+，等.」？Author Lists 与 Author Name 有什么区别？",
     "answer": "路径：Tools → Output Styles → Edit 打开所选样式。正文作者数量：Citations → Author Lists，设置 Abbreviated Author List「If 3 or more authors, list the first 1 author(s) and abbreviate with: 等」；文末作者数量：Bibliography → Author Lists，设置「If 3 or more authors, list the first 3 author(s) and abbreviate with: , 等.」。Citations 与 Bibliography 是两套分开的节点，改一处不会同时改另一边。Author Lists 控制显示几位作者与省略词（等/et al）及分隔符；Author Name 控制作者姓名格式（姓前名后、名缩写、大小写等），不控制人数。保存样式后在 Word 点 Update Citations and Bibliography 生效。",
     "note": "★ 两处 Author Lists：Citations（正文）vs Bibliography（文末）；Author Name≠Author Lists。"
    },
    {
     "id": "big-Q16",
     "title": "EndNote：Reference Type 与常见改错",
     "ask": "在 EndNote 中怎么改一条文献的 Reference Type？学位论文缺「所在地/授予单位」、中文文献出现 et al、作者不全应如何修？",
     "answer": "改单条文献类型：在文献库选中条目 → 编辑面板的 Reference Type 下拉框（Journal Article/Magazine Article/Thesis/Web Page/Patent/Report/Standard 等）→ 改为所需类型，可用字段随之变化。另：Output Style 的 Bibliography → Templates → Reference Types 按钮可切换「各类型模板」，那是改某类型文献的输出格式，不是改单条文献类型。\n学位论文缺所在地/单位：Reference Type 改为 Thesis，补填 Place Published（北京）、University（北京理工大学）、Year（2016）→ 保存 → Word 更新，得到「…[D]. 北京: 北京理工大学, 2016.」。\n中文文献 et al：用中文 GBT7714 样式，在 Bibliography → Author Lists 把缩写词改为「, 等.」，不要中英混排；作者不全/只列 1 位：检查记录里的作者字段是否录全（样式按前 3 位+等输出，记录不全无法输出）。\n以上修改后在 Word 的 EndNote 选项卡点 Update Citations and Bibliography 刷新。",
     "note": "Reference Type 是单条文献字段；Templates→Reference Types 是样式模板；改完一定 Word 一键更新。"
    },
    {
     "id": "big-Q17",
     "title": "EndNote：句首/句中、排序与 Word 一键操作",
     "ask": "EndNote + Word 中：句首「陈劲（2013）」与句中「（陈劲, 2013）」在哪里设置？同一括号内多篇文献顺序在哪里改？如何一键切换样式、一键更新？",
     "answer": "句首（作者在括号外）：Output Style → Citations → Templates 的 Citation - Author (Year) 模板（形如 Author(Year)）；句中（作者在括号内）：普通 Citation / Author-Year 模板（如（Author, Year））。同一括号内多篇引文的排列顺序：Citations → Sort Order（Same as bibliography / Author + Title / Author + Year + Title / Year + Author / Don't Sort / Other）。一键切换样式：Word 的 EndNote 选项卡 → Style/Select Another Style… → 选 Chinese Std GBT7714 (numeric) 或 (author-year) 等，全文引文和文末列表自动重排。一键更新：EndNote 选项卡 → Update Citations and Bibliography，在修改 EndNote 库或样式后刷新正文引文与文末参考文献；两者不同：切换是换整套样式，更新是按当前样式重排。",
     "note": "句首 Author(Year) / 句中 (Author, Year)；排序 Citations → Sort Order；切换 Select Another Style；更新 Update Citations and Bibliography。"
    },
    {
     "id": "big-Q18",
     "title": "引证关系与引文法",
     "ask": "解释目标文献、参考文献（被引文献）、施引文献、引文树、施引文献列表；引文法的「由远及近」「由近及远」分别怎么查、用什么工具？",
     "answer": "目标（种子）文献是检索起点。参考文献（被引文献，Cited References）：目标文献引用的文献，代表研究基础，向过去/向后追溯；对参考文献再查其参考文献，层层展开形成引文树（参考文献列表）。施引文献（Citing Articles）：引用了目标文献的文献，反映后续研究、评论和进展，向未来/向前追踪得到施引文献列表。由远及近的引文法：找种子文献被哪些文献引用过（初步前景），了解后人评价与最新进展，被引次数多通常越重要；依靠引文索引：Web of Science 的 SCI/SSCI/A&HCI、CSCD、CSSCI（WOS 用 Times Cited/Citing Articles 查看）。由近及远的引文法：查种子文献的参考文献及其参考文献（向过去回溯），适合历史研究/背景资料；缺点是越查越旧、可能偏离专题，起点选综述、评论或高质量专著。",
     "note": "方向别反：由远及近=施引文献/向未来；由近及远=参考文献/向过去/越查越旧。"
    },
    {
     "id": "big-Q19",
     "title": "常规法三种与交替法",
     "ask": "常规法包括哪三种？各自特点/例子是什么？交替法是什么？",
     "answer": "常规法直接通过目录、索引、词表检索信息，按时间分：顺查法（从过去某时间起往现在逐年逐月查，系统性强但费时，适合从概念提出起梳理发展脉络，如小世界网络 1998/无标度 2000）；倒查法（从现在向过去回溯，重视新信息，可按信息量要求随时终止，适合写论文查参考文献）；时间抽样法（只抽关键/鼎盛时期，利用事物发展不平衡性，如 2003 SARS 期间文献集中爆发）。交替法：常规法 + 引文法结合，先用常规检索工具找出一批有用文献，再利用这些文献所附的引文追溯，获得更多文献，交替进行。",
     "note": "常规法=顺查+倒查+时间抽样；交替法=常规+引文；顺查系统费时，倒查重新可停，时间抽样抓关键期。"
    },
    {
     "id": "big-Q20",
     "title": "选题过程与文献综述写法",
     "ask": "说明毕业设计选题过程；文献综述如何组织材料、如何写述评？结合 PPT 的例子说明。",
     "answer": "选题过程：选题范围（宽泛领域/关键词）→ 文献检索（知网、CSSCI 等）→ 具体题目 → 范文参考（绝对不能是同一题目下的范文）→ 发现问题、在此基础上形成题目 → 结合范文参考形成研究内容；检索所得也是文献综述章节材料。文献综述写法：按主题/时间脉络或按类别组织已有研究（例一：Mansfield 概率模型→Romeo 扩展→Rose & Joskow 三种模型→Kerr & Newell 政策工具；例二：企业政策显性响应/隐性响应→动机、国际比较）；然后述评：评价贡献、指出现有研究问题与不足（如例二指出缺少微观思考、宏观路径难实施），为本研究留下空间并引出研究目的（例二引出引入并改进社会结构矩阵、以互惠性传导、有向图展示政策响应路径的探索性研究）。要「有述有评」，不要简单罗列文献。",
     "note": "流程 6 步 + 范文不能同题；综述有述有评，落到不足→空白→本研究。"
    }
   ]
  }
 ],
 "syllabus": []
};
