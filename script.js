const QUESTIONS = [
  // 一、听力 第一部分 1-10
  { id: 1, section: "listening", part: "第一部分（第 1—19 题）", text: "1.", options: ["A 支付对象错误", "B 没和商家沟通", "C 二维码有问题", "D 不会用高科技"], answer: "C", exp: "女的说“商家的二维码出问题了”，直接说明了扫码支付失败的原因。" },
  { id: 2, section: "listening", part: "第一部分（第 1—19 题）", text: "2.", options: ["A 查高铁时间", "B 选飞机座位", "C 在酒店点餐", "D 订餐厅座位"], answer: "D", exp: "男的说“预订今晚酒店西餐厅的座位”，直接说明了他的目的。" },
  { id: 3, section: "listening", part: "第一部分（第 1—19 题）", text: "3.", options: ["A 政府公务员", "B 汽车工程师", "C 建筑设计师", "D 数据分析师"], answer: "B", exp: "男的说“想去车企做一名工程师”，可知他的职业选择是汽车工程师。" },
  { id: 4, section: "listening", part: "第一部分（第 1—19 题）", text: "4.", options: ["A 在家吃火锅", "B 要收拾家务", "C 去单位加班", "D 去超市买菜"], answer: "C", exp: "女的说明天“要加班”，直接说明明天要做的事。" },
  { id: 5, section: "listening", part: "第一部分（第 1—19 题）", text: "5.", options: ["A 获得了冠军", "B 有强大实力", "C 体力有优势", "D 发挥得很好"], answer: "B", exp: "男的认为北京队能获得冠军，因为“赛场上是靠实力说话的”。" },
  { id: 6, section: "listening", part: "第一部分（第 1—19 题）", text: "6.", options: ["A 一月", "B 四月", "C 七月", "D 十月"], answer: "A", exp: "关键信息是“冷空气”“强降雪”“路面会结冰”，北京一月是冬季。" },
  { id: 7, section: "listening", part: "第一部分（第 1—19 题）", text: "7.", options: ["A 下载手机应用", "B 连上网络充值", "C 开车去营业厅", "D 给客服打电话"], answer: "B", exp: "男的说要“连上Wi-Fi把钱充上”，即连上网络充值。" },
  { id: 8, section: "listening", part: "第一部分（第 1—19 题）", text: "8.", options: ["A 实验设计有失误", "B 产量预计不合理", "C 生产部门效率低", "D 设备软件有问题"], answer: "D", exp: "女的说“新设备软件存在问题”，导致无法长时间正常工作。" },
  { id: 9, section: "listening", part: "第一部分（第 1—19 题）", text: "9.", options: ["A 注意补充热量", "B 可以多吃蔬菜", "C 立即停止减肥", "D 加强体育锻炼"], answer: "B", exp: "男的说“可以多吃一些热量低但有营养的蔬菜”。" },
  { id: 10, section: "listening", part: "第一部分（第 1—19 题）", text: "10.", options: ["A 生日", "B 元旦", "C 中秋", "D 春节"], answer: "D", exp: "关键信息是“过年”“年夜饭”“饺子”“压岁钱”，指的是春节。" },

  // 一、听力 第一部分 11-19
  { id: 11, section: "listening", part: "第一部分（第 1—19 题）", text: "11.", options: ["A 一起去电视台看", "B 在学校集体观看", "C 回家守着电视看", "D 一起去电影院看"], answer: "C", exp: "女的说“放学就赶紧跑回家，和小伙伴们一起守着电视等它开播”。" },
  { id: 12, section: "listening", part: "第一部分（第 1—19 题）", text: "12.", options: ["A 音乐动画", "B 动画电影", "C 外国动画片", "D 中国经典动画片"], answer: "D", exp: "男的说小时候最爱看《葫芦兄弟》，“那可是经典动画片”。" },
  { id: 13, section: "listening", part: "第一部分（第 1—19 题）", text: "13.", options: ["A 资金不够充足", "B 缺少先进技术", "C 新产品利润低", "D 利益分配不公平"], answer: "A", exp: "男的说“资金比较紧张”，女的肯定了这个情况。" },
  { id: 14, section: "listening", part: "第一部分（第 1—19 题）", text: "14.", options: ["A 聘请高级人才", "B 投入更多资源", "C 与其他企业合作", "D 重视宣传和推广"], answer: "C", exp: "男的想“吸引其他企业投入资金，和他们联合起来”。" },
  { id: 15, section: "listening", part: "第一部分（第 1—19 题）", text: "15.", options: ["A 汉语词汇的结构和变化", "B 汉外词汇的联系和区别", "C 新词的产生和旧词的消失", "D 古代汉语词汇的基本特征"], answer: "A", exp: "讲座内容为“汉语词汇构成的知识和演变的理论”（构成=结构，演变=变化）。" },
  { id: 16, section: "listening", part: "第一部分（第 1—19 题）", text: "16.", options: ["A 批评", "B 称赞", "C 否定", "D 怀疑"], answer: "B", exp: "男的说讲座很有帮助，“真希望以后还有这样的讲座”，态度是称赞。" },
  { id: 17, section: "listening", part: "第一部分（第 1—19 题）", text: "17.", options: ["A 能完全代替人的工作", "B 在工业中使用成本低", "C 能促进生产效率提升", "D 很容易在企业中普及"], answer: "C", exp: "男的说很多企业靠机器人“大大提高了生产效率”。" },
  { id: 18, section: "listening", part: "第一部分（第 1—19 题）", text: "18.", options: ["A 大量的工业应用", "B 电脑技术的升级", "C 企业的资金投入", "D 政府的大力支持"], answer: "B", exp: "女的说“随着计算机技术的进步，机器人也跟着升级了”。" },
  { id: 19, section: "listening", part: "第一部分（第 1—19 题）", text: "19.", options: ["A 炒菜过于复杂", "B 机器人擅长创新", "C 机器人没有向妈妈学习", "D 机器人不擅长精细工作"], answer: "D", exp: "男的说“有些复杂、精细或者需要创造力的工作，机器人也不擅长”。" },

  // 一、听力 第二部分 20-35
  { id: 20, section: "listening", part: "第二部分（第 20—35 题）", text: "20.", options: ["A 读22遍课文", "B 把课文唱出来", "C 去老师办公室背", "D 边听歌曲边背诵"], answer: "B", exp: "王月“把课文编成歌曲”唱出来，效果每次都不错。" },
  { id: 21, section: "listening", part: "第二部分（第 20—35 题）", text: "21.", options: ["A 会编写歌曲", "B 把文章读熟", "C 开口大声读", "D 集中注意力"], answer: "B", exp: "丰子恺认为“把文章读熟后，自然就能背下来”。" },
  { id: 22, section: "listening", part: "第二部分（第 20—35 题）", text: "22.", options: ["A 家庭收入", "B 文化传统", "C 升学竞争", "D 国际交往"], answer: "B", exp: "短文举孔子“成于乐”的观点，说明中国人有重视音乐教育的文化传统。" },
  { id: 23, section: "listening", part: "第二部分（第 20—35 题）", text: "23.", options: ["A 对兴趣的理解", "B 对性格的培养", "C 对音乐的选择", "D 对花钱的认识"], answer: "C", exp: "中国家庭在音乐、体育和美术中优先选择音乐，与西方人不同。" },
  { id: 24, section: "listening", part: "第二部分（第 20—35 题）", text: "24.", options: ["A 幼儿阶段", "B 小学阶段", "C 中学阶段", "D 大学阶段"], answer: "A", exp: "短文最后说在孩子“幼儿阶段”，家长会选择对孩子进行音乐教育。" },
  { id: 25, section: "listening", part: "第二部分（第 20—35 题）", text: "25.", options: ["A 2.18亿人", "B 7.23亿人", "C 8.94亿人", "D 12.86亿人"], answer: "B", exp: "短文提到“性别结构方面，男性人口为7.23亿人”。" },
  { id: 26, section: "listening", part: "第二部分（第 20—35 题）", text: "26.", options: ["A 东部人口最多", "B 西部人口最少", "C 中部比西部人口多", "D 西部比东部人口多"], answer: "A", exp: "东部人口占比40%，中部26%，西部27%，东北7%，东部最多。" },
  { id: 27, section: "listening", part: "第二部分（第 20—35 题）", text: "27.", options: ["A 诗的数量大大增加", "B 诗的风格更加悲伤", "C 诗的创作加入新主题", "D 作诗的水平明显提高"], answer: "C", exp: "杜甫在成都写了“从来没有写过的主题”，即加入新主题。" },
  { id: 28, section: "listening", part: "第二部分（第 20—35 题）", text: "28.", options: ["A 夜里经常下雨", "B 人们不爱娱乐", "C 冬天气候温暖", "D 农业生产忙碌"], answer: "A", exp: "《春夜喜雨》记录了成都“夜里经常下雨”的特点。" },
  { id: 29, section: "listening", part: "第二部分（第 20—35 题）", text: "29.", options: ["A 杜甫的诗和他的思想", "B 中国南北方风俗不同", "C 工作和娱乐都很重要", "D 社会环境对创作的影响"], answer: "D", exp: "短文重在说明社会环境对艺术创作有基础性的影响。" },
  { id: 30, section: "listening", part: "第二部分（第 20—35 题）", text: "30.", options: ["A 防止口渴", "B 显示身份", "C 对交友有利", "D 追求独特风格"], answer: "B", exp: "学生把水杯当成了“一种身份的象征”。" },
  { id: 31, section: "listening", part: "第二部分（第 20—35 题）", text: "31.", options: ["A 可爱小巧", "B 结实耐用", "C 价格较高", "D 外形统一"], answer: "C", exp: "短文提到“一个杯子的售价相对来说还是比较高的”。" },
  { id: 32, section: "listening", part: "第二部分（第 20—35 题）", text: "32.", options: ["A 注重产品创新", "B 常做视频广告", "C 销售遇到阻碍", "D 不搞优惠活动"], answer: "A", exp: "制造商“不断推出”各种颜色和款式的水杯，说明注重产品创新。" },
  { id: 33, section: "listening", part: "第二部分（第 20—35 题）", text: "33.", options: ["A 一只羊", "B 两只羊", "C 三只羊", "D 一群羊"], answer: "B", exp: "第一天少了一只，第二天又少了一只，一共丢了两只羊。" },
  { id: 34, section: "listening", part: "第二部分（第 20—35 题）", text: "34.", options: ["A 点火把狼吓跑", "B 躲进羊圈抓狼", "C 及时修理羊圈", "D 守在洞口看羊"], answer: "C", exp: "邻居劝他“赶快把羊圈修一修”，即及时修理羊圈。" },
  { id: 35, section: "listening", part: "第二部分（第 20—35 题）", text: "35.", options: ["A 做事要考虑周到", "B 不要害怕做错事", "C 他人的意见都不对", "D 犯错后要立即改正"], answer: "D", exp: "“亡羊补牢”强调“只要及时改正，就不算晚”。" },

  // 二、阅读 第一部分 36-45
  { id: 36, section: "reading", part: "第一部分（第 36—45 题）", passageTitle: "第 36—38 题", passage: "<p>根据国家统计局的数据，2025年一季度，中国GDP同比增长5.4%，高于去年全年5%的增长速度，和去年四季度相比，也<u>&nbsp;36&nbsp;</u>了1.2%的环比增长。国际社会对于2025年中国一季度GDP的增长预期普遍在5.1%—5.2%之间，最终中国经济增长高于预期，为全年经济增长打下了一个不错的基础。</p><p><u>&nbsp;37&nbsp;</u>，中国经济增长速度突然开始放缓。去年第二和第三季度的GDP增速分别只有4.7%和4.6%，达到全年5%的增长目标面临<u>&nbsp;38&nbsp;</u>。在这样的背景下，中国开始加大经济刺激力度，进一步提高政策措施的针对性、有效性，最终完成了全年经济社会发展的目标任务。</p>", text: "36.", options: ["A 满足", "B 实现", "C 确认", "D 收集"], answer: "B", exp: "“实现”可以与“增长”搭配；“满足、确认、收集”不与“增长”搭配。" },
  { id: 37, section: "reading", part: "第一部分（第 36—45 题）", text: "37.", options: ["A 专家预计", "B 与世界各国相比", "C 去年二季度以来", "D 经济规律告诉我们"], answer: "C", exp: "下文回顾去年第二、第三季度的增速，以“去年二季度以来”起始最连贯。" },
  { id: 38, section: "reading", part: "第一部分（第 36—45 题）", text: "38.", options: ["A 挑战", "B 风险", "C 艰苦", "D 无奈"], answer: "A", exp: "“面临挑战”是常用动宾搭配，指达到目标有困难。" },

  { id: 39, section: "reading", part: "第一部分（第 36—45 题）", passageTitle: "第 39—41 题", passage: "<p>有的狗主人反映：“我的狗本来很乖，我也从来不惩罚它，但是狗突然有一天变得攻击性很强，我也不知道为什么。”这种情况应该如何解释呢？</p><p>动物行为专家指出，<u>&nbsp;39&nbsp;</u>。大部分主人的观察能力有限，也没有能力读出宠物的行为信号。要搞清楚狗狗行为变化的原因，需要观察宠物和主人的互动<u>&nbsp;40&nbsp;</u>，识别宠物传递的各种信号。动物的行为是不会说谎的，经过这样的观察，宠物行为变化问题的答案就出来了。接下来就需要进行环境管理，帮助宠物离开创伤性环境。如果宠物的情绪持续焦虑，可能要使用药物进行<u>&nbsp;41&nbsp;</u>。</p>", text: "39.", options: ["A 狗狗也有不同的性格特点", "B 也许狗狗的行为变化并不突然", "C 养狗会明显提升主人的幸福感", "D 惩罚狗会使宠物失去对主人的信任"], answer: "B", exp: "下文解释不是狗突然变了，而是主人观察能力有限，没读出信号。" },
  { id: 40, section: "reading", part: "第一部分（第 36—45 题）", text: "40.", options: ["A 款式", "B 样式", "C 仪式", "D 方式"], answer: "D", exp: "“互动方式”指的是宠物和主人的相处、交流方式。" },
  { id: 41, section: "reading", part: "第一部分（第 36—45 题）", text: "41.", options: ["A 奖励", "B 操作", "C 改善", "D 服用"], answer: "C", exp: "“使用药物进行改善”指的是改善宠物的焦虑情绪。" },

  { id: 42, section: "reading", part: "第一部分（第 36—45 题）", passageTitle: "第 42—45 题", passage: "<p>我在买东西时一般都会<u>&nbsp;42&nbsp;</u>挑选，看它们的质量如何、使用的材料对人体是否安全等等，除此之外还要考虑它的风格是否符合自己的品位：有的东西安全、耐用，价格也不贵，但如果有点儿“土”，<u>&nbsp;43&nbsp;</u>。因为我认为，选择时尚的产品可以显示一个人的文化品位，而文化品位在某种程度上是社会地位的标志。</p><p>正如美国记者大卫·马克斯在《地位与文化》一书中说的：“一个人的文化品位与他的社会地位相互关联……我们都<u>&nbsp;44&nbsp;</u>较高的地位，因为它能带来他人的尊重，让我们更快乐。地位最高的是名人、有权势的人，大多数人位于中间位置。”“人类还善于把任何小优势<u>&nbsp;45&nbsp;</u>为地位的标志。比如一口好牙，富人的嘴就是他们银行账户的窗户。”对此，你怎么看？</p>", text: "42.", options: ["A 反复", "B 再次", "C 重复", "D 总共"], answer: "A", exp: "“反复挑选”表示多次比较挑选。" },
  { id: 43, section: "reading", part: "第一部分（第 36—45 题）", text: "43.", options: ["A 我也并不在乎", "B 我就会考虑", "C 我也会放弃购买", "D 男性和女性的选择不同"], answer: "C", exp: "上文说注重品位，如果有点儿“土”，结论是也会放弃购买。" },
  { id: 44, section: "reading", part: "第一部分（第 36—45 题）", text: "44.", options: ["A 获得", "B 确保", "C 追求", "D 把握"], answer: "C", exp: "“追求较高的地位”表示人人都希望得到较高的社会地位。" },
  { id: 45, section: "reading", part: "第一部分（第 36—45 题）", text: "45.", options: ["A 交换", "B 转变", "C 延长", "D 扩大"], answer: "B", exp: "“把……转变为……”是固定搭配。" },

  // 二、阅读 第二部分 46-55
  { id: 46, section: "reading", part: "第二部分（第 46—55 题）", passageTitle: "第 46—50 题（排序）", passage: "<p>A 三江并流区域最窄处，澜沧江和金沙江之间仅仅相隔66公里，而怒江和澜沧江之间的距离更是只有18公里，三江并流仿佛三条巨龙并肩前行，却又不相交汇，这种自然景观在全世界范围内都极为少见。</p><p>B 三江并流，指的是金沙江、澜沧江和怒江这三条大江在云南省境内自北向南并行奔流了170多公里的壮丽景象。</p><p>C 除了生态多样性，三江并流区域还具有深厚的文化价值，是多个民族共同生活的家园，保留着丰富多彩的传统文化。其独特的自然景观和重要的文化意义，成为全人类共同的宝贵财富。</p><p>D 尽管其面积不到云南省面积的4.5%，仅占中国国土面积的0.2%，但这里却有着极为丰富的生物资源，包括中国20%以上的植物种类和25%以上的动物种类。</p><p>E 另外，三江并流区域，山高谷深，地形复杂多变，千万年来形成了相对隔绝的自然环境。</p>", text: "46. 第一句：", options: ["A", "B", "C", "D", "E"], answer: "B", exp: "正确顺序：B-A-E-D-C。B句首先引入主题并解释“三江并流”的定义。" },
  { id: 47, section: "reading", part: "第二部分（第 46—55 题）", text: "47. 第二句：", options: ["A", "B", "C", "D", "E"], answer: "A", exp: "正确顺序：B-A-E-D-C。A句紧接B句用数据描述三条江的最窄距离。" },
  { id: 48, section: "reading", part: "第二部分（第 46—55 题）", text: "48. 第三句：", options: ["A", "B", "C", "D", "E"], answer: "E", exp: "正确顺序：B-A-E-D-C。E句解释地形复杂、相对隔绝的环境，为D句铺垫。" },
  { id: 49, section: "reading", part: "第二部分（第 46—55 题）", text: "49. 第四句：", options: ["A", "B", "C", "D", "E"], answer: "D", exp: "正确顺序：B-A-E-D-C。D句说明丰富的生物多样性。" },
  { id: 50, section: "reading", part: "第二部分（第 46—55 题）", text: "50. 第五句：", options: ["A", "B", "C", "D", "E"], answer: "C", exp: "正确顺序：B-A-E-D-C。C句从生态多样性过渡到文化价值并总结全文。" },

  { id: 51, section: "reading", part: "第二部分（第 46—55 题）", passageTitle: "第 51—55 题（排序）", passage: "<p>A 唐伯虎学习十分刻苦，每天除了吃饭睡觉，几乎所有的时间都用在了练习绘画上。</p><p>B 唐伯虎是明朝（1368—1644）著名的画家、文学家。他从小就对绘画十分感兴趣，并展现出了极高的天赋。为了在绘画领域取得更高的成就，他决定拜沈周为师，学习绘画。</p><p>C 沈周对他进行了严格的训练，从基本的笔法、墨法到构图、色彩，都一一耐心指导。</p><p>D 从此，唐伯虎收起了骄傲之心，更加虚心学画。他不断研究绘画技巧，广泛吸收前人的经验，最终成为中国绘画史上的一代大师。他的作品风格独特，题材广泛，对后世绘画产生了深远影响。</p><p>E 经过一段时间的学习，唐伯虎觉得自己进步很大，有些骄傲起来。一天，沈周请他吃饭，让他去开窗户。唐伯虎伸手去推窗户，却发现那窗户竟然是老师画在墙上的。他立刻羞愧不已，意识到自己与老师相比还有很大的差距。</p>", text: "51. 第一句：", options: ["A", "B", "C", "D", "E"], answer: "B", exp: "正确顺序：B-C-A-E-D。B句介绍人物唐伯虎与拜师背景。" },
  { id: 52, section: "reading", part: "第二部分（第 46—55 题）", text: "52. 第二句：", options: ["A", "B", "C", "D", "E"], answer: "C", exp: "正确顺序：B-C-A-E-D。C句写沈周对唐伯虎进行严格训练。" },
  { id: 53, section: "reading", part: "第二部分（第 46—55 题）", text: "53. 第三句：", options: ["A", "B", "C", "D", "E"], answer: "A", exp: "正确顺序：B-C-A-E-D。A句描述唐伯虎刻苦练画。" },
  { id: 54, section: "reading", part: "第二部分（第 46—55 题）", text: "54. 第四句：", options: ["A", "B", "C", "D", "E"], answer: "E", exp: "正确顺序：B-C-A-E-D。E句出现转折，唐伯虎骄傲并受到老师教育。" },
  { id: 55, section: "reading", part: "第二部分（第 46—55 题）", text: "55. 第五句：", options: ["A", "B", "C", "D", "E"], answer: "D", exp: "正确顺序：B-C-A-E-D。D句写唐伯虎虚心改正并最终成为一代大师。" },

  // 二、阅读 第三部分 56-70
  { id: 56, section: "reading", part: "第三部分（第 56—70 题）", passageTitle: "第 56—58 题", passage: "<p>尼普曾经有过做明星的音乐梦想。高考前，他参加了全省的音乐统一考试，在2000多人中拿下了第二名的成绩，但音乐学院的学费让他为难了。考虑到弟弟妹妹还要上学，家里根本负担不起，他主动放弃了音乐梦，报考了广州的一所商学院，成了这个学校的第一批山区学生。</p><p>常年的艰苦生活在尼普的面容上留下了许多痕迹。第一次上课，同学们都以为他是老师。后来真正的老师进了教室，让每个学生用5分钟介绍自己和家乡，他热情洋溢地一口气说了近30分钟，听得老师和台下的同学们都张大了嘴，大家都被尼普对家乡的感情深深感动了。</p><p>四年的大学生活并不轻松，甚至困难重重。他所读的是电子商务专业，专业课上的很多名词他都听不太懂。到了英语课，他只认得个别单词，连张口都困难。经济上也是<u>囊中羞涩</u>。面对这些挑战，他没有退缩。课堂上他认真记录，课后反复查阅资料，向同学请教。为了提升英语水平，他坚持每天背诵单词和练习口语。同时，他利用课余时间从事兼职，既缓解了经济压力，也锻炼了自己。渐渐地，尼普的学习成绩变好了，整个人也变得更加自信开朗。</p>", text: "56. 尼普为什么没有上音乐学院？", options: ["A 支付不起学费", "B 他的年龄太大", "C 考试发挥不好", "D 想去广州上学"], answer: "A", exp: "第一段明确指出“音乐学院的学费让他为难了……家里根本负担不起”。" },
  { id: 57, section: "reading", part: "第三部分（第 56—70 题）", text: "57. 关于尼普，可以知道什么？", options: ["A 长相帅气", "B 热爱家乡", "C 有经济头脑", "D 想当电影明星"], answer: "B", exp: "第二段写他“热情洋溢地一口气说了近30分钟，大家都被尼普对家乡的感情深深感动了”。" },
  { id: 58, section: "reading", part: "第三部分（第 56—70 题）", text: "58. 第三段中的画线词语“囊中羞涩”的意思最可能是：", options: ["A 性格内向", "B 生活节俭", "C 语言能力差", "D 没什么钱"], answer: "D", exp: "结合下文“缓解了经济压力”，可知“囊中羞涩”是没什么钱的意思。" },

  { id: 59, section: "reading", part: "第三部分（第 56—70 题）", passageTitle: "第 59—62 题", passage: "<p>《数学的发现》一书中说，高中课堂上的学生，未来的职业可能有三类：数学家、用到数学的人、不用数学的人。第一类人包括物理学家、天文学家、某些领域的工程师，他们只占学生比例的1%，他们会用数学来思考。第二类是数学的应用者，而不是数学的生产者，这类人的占比为29%。第三类基本上不会用到超过小学水平的数学，70%的学生都属于这一类。老师要发现那1%，对29%的学生进行技术训练。而能把常识教好也不容易，这是为70%以后用不到数学的人做一件有意义的事。</p><p>大多数人成年之后不会用到小学水平以上的数学，一道初中数学题就可能难倒我们。但我们也需要具有数学思维。比如对大多数人来说，挣100块钱很容易，努力一下，挣1万块钱也不难。但是，挣100万就很难了，挣1亿元就难如登天了。1万块与100块相比、100万与1万块相比、1亿元与100万相比，都是提升100倍，怎么挣钱的难度越来越高呢？这里面就涉及“数量级”的概念。如果画一个从0到1亿的数轴，再标出100、1万、100万的位置，我们会发现，这三个点都在0附近，离1亿非常非常远。也就是说，从乘法来看100、1万、100万、1亿之间的倍数关系是相等的，但其实这四个数之间的距离差别巨大。在日常生活中，“数量级”概念的应用也很常见。比如，在描述人口数量时，会说某个城市的人口是百万级别或千万级别的；在描述收入时，会说某个人的年收入是十万级别或百万级别的。</p>", text: "59. 文中提到的区分三类职业的标准是什么？", options: ["A 对数学的兴趣度", "B 是否有数学学位", "C 与数学的关联度", "D 数学成绩的高低"], answer: "C", exp: "三类职业分别是“数学家、用到数学的人、不用数学的人”，即按与数学的关联度划分。" },
  { id: 60, section: "reading", part: "第三部分（第 56—70 题）", text: "60. 根据第一段，下列哪类人最可能属于第二类职业？", options: ["A 大学教授", "B 建筑设计师", "C 列车售票员", "D 飞机乘务员"], answer: "B", exp: "第二类职业是“数学的应用者”，建筑设计师需要应用数学知识。" },
  { id: 61, section: "reading", part: "第三部分（第 56—70 题）", text: "61. 第二段主要在解释什么？", options: ["A 乘法和加法的联系和区别", "B 如何用数学思维提升收入", "C 大脑对哪些数字更加敏感", "D “数量级”这个概念的意义"], answer: "D", exp: "第二段用多个例子解释“数量级”这个概念在生活中的意义。" },
  { id: 62, section: "reading", part: "第三部分（第 56—70 题）", text: "62. 上文主要想告诉我们什么？", options: ["A 数学的应用很广", "B 数学思维很重要", "C 学好数学并不难", "D 工作离不开数学"], answer: "B", exp: "文章核心观点是即使成年后不用高深数学，“但我们也需要具有数学思维”。" },

  { id: 63, section: "reading", part: "第三部分（第 56—70 题）", passageTitle: "第 63—66 题", passage: "<p>2023年的春节，我回家过年，整个车里堆满了年货。按往年的习惯，父亲早就站在楼门口迎出来，一边笑呵呵地抱怨我又乱买东西，一边动手帮我一起搬。但这一次，他并没有出来。我远远地见他站在窗后，隔着玻璃望向我，脸上没什么表情，直到我抬头，他才稍微点了点头，算是打过招呼。</p><p>在厨房做饭的母亲悄悄把我拉进去，小声说：“你爸退休后心情不好，千万别惹他。”晚饭时，我主动说起一些趣事，可是父亲完全不理我，平时挺爱开玩笑的他，脸上一直是凝重的表情。</p><p>饭刚吃到一半，他突然发起脾气来：“你一年才回来几次？”“谁像你这样完全不照顾父母的感受？”“人到什么年纪就该做什么事！”<u>我们的对话就像一场激烈的网球比赛，他问一句，我回一句。</u>最后，父亲的话像一记扣杀，结束了这场比赛：“我不想看见你了，你回家自己过节去吧！”我也没有犹豫，站起来推门而出。没有回头看父亲愤怒的脸，也没有安慰流泪的母亲。那一刻，安静的客厅里只留下一扇仍在晃动的门。</p><p>开车回家的路上，我突然想起很多年前在奶奶家，父亲也曾这样突然离开。起因似乎是奶奶在饭桌上埋怨他只顾工作，很少回家，但就这么一句话，竟让他觉得彻底不被理解。如今，父亲成了奶奶那时的样子，我也成了父亲那时的样子。</p>", text: "63. 与往年相比，父亲今年有什么不同？", options: ["A 不抱怨我了", "B 不催我回家了", "C 不和我打招呼了", "D 不帮我搬东西了"], answer: "D", exp: "往年父亲会“动手帮我一起搬”，今年“并没有出来”，所以没有帮我搬东西。" },
  { id: 64, section: "reading", part: "第三部分（第 56—70 题）", text: "64. 吃饭时，父亲为什么发脾气？", options: ["A 我总是乱花钱", "B 他在跟我开玩笑", "C 他退休后心情不好", "D 我跟父母毫无交流"], answer: "C", exp: "母亲明确说：“你爸退休后心情不好，千万别惹他。”" },
  { id: 65, section: "reading", part: "第三部分（第 56—70 题）", text: "65. 第三段中画线部分的意思最可能是：", options: ["A 他们在一句句吵架", "B 他们在愉快地聊天儿", "C 他们在一杯杯喝酒", "D 他们在谈论体育比赛"], answer: "A", exp: "作者用“激烈的网球比赛”比喻父子之间你一句我一句地吵架。" },
  { id: 66, section: "reading", part: "第三部分（第 56—70 题）", text: "66. 下列哪一项最适合做上文的标题？", options: ["A 回家过年", "B 父亲的转变", "C 失控的情绪", "D 生活的酸甜苦辣"], answer: "B", exp: "全文围绕父亲退休前后性情和行为的转变展开，“父亲的转变”最贴切。" },

  { id: 67, section: "reading", part: "第三部分（第 56—70 题）", passageTitle: "第 67—70 题", passage: "<p>医院中的老年科是看什么病的？这是一个经常被问到的问题。因为西医把身体分成不同的器官和系统，比如病人心脏有问题，就去挂心内科的号。但人到了老年阶段，很多情况下很难从主观上判断问题出在什么地方。比如说，胸疼，有可能是心脏的问题，也可能是呼吸的问题，也可能是胃部的问题，甚至可能是皮肤的问题。</p><p>另外一种情况是，老年人的不舒服往往是很多因素综合导致的，不一定是某一个器官出了问题。那么针对老年群体，就不能够<u>头疼医头，脚疼医脚</u>，这也是中医诊疗的一贯主张。甚至有一些不舒适可能不是身体的问题，心理情绪也会有躯体化的表现，需要综合判断。</p><p>也有可能某些老年人并不是“病了”，而是“老了”。这种情况也需要去老年科进行咨询。如果把高血压视为疾病的话，那么在80岁以上的老人里可能很难找到一个完全没有病的。如今有一种看法认为，健康不应以年龄大小、是否有疾病来定义，而是应以功能作为最主要的切入点。尽管一个老年人有疾病，年龄也很大，但是他能够自理，心理情绪也没有太大的问题，还能积极地参与社会交往并体现社会价值，这就是健康的。</p>", text: "67. 根据第一段，可以知道什么？", options: ["A 老年病有多样症状", "B 老年人太过主观", "C 老年人有多种疾病", "D 老年病难以判断病因"], answer: "D", exp: "第一段指出老年阶段“很难从主观上判断问题出在什么地方”。" },
  { id: 68, section: "reading", part: "第三部分（第 56—70 题）", text: "68. 第二段中画线部分的意思最可能是：", options: ["A 看病时要仔细观察", "B 医生要加强经验积累", "C 判断老年病要有系统思维", "D 应重视老年人的心理问题"], answer: "C", exp: "“不能头疼医头，脚疼医脚”强调要把身体作为整体综合判断，即要有系统思维。" },
  { id: 69, section: "reading", part: "第三部分（第 56—70 题）", text: "69. 根据上文，下列哪一项正确？", options: ["A 衰老也是一种疾病", "B 所有的老年人都有高血压", "C 老年人对社会交往的兴趣较低", "D 功能健全是定义老年人健康的关键"], answer: "D", exp: "第三段说“健康不应以年龄大小、是否有疾病来定义，而是应以功能作为最主要的切入点”。" },
  { id: 70, section: "reading", part: "第三部分（第 56—70 题）", text: "70. 上文主要想告诉我们什么？", options: ["A 什么才是真正的健康", "B 老年病的诊治并不复杂", "C 老年科的作用和价值", "D 西医和中医的主要差别"], answer: "C", exp: "全文介绍老年科看什么病、如何诊疗及对健康的定义，核心是老年科的作用和价值。" }
];

const HISTORY_KEY = "hsk5_3_0_mock1_history";
let state = {
  mode: "practice", // practice | exam
  scope: "all",     // all | listening | reading
  currentSection: "listening",
  answers: {},
  flagged: {},
  checked: {},
  submitted: false,
  studentName: "",
  studentId: "",
  timeRemaining: 3600,
  timerInterval: null,
  activeQuestions: [],
  lastRecord: null
};

// Tạo hiệu ứng tuyết rơi Giáng sinh nhẹ nhàng
function initSnow() {
  const container = document.querySelector(".snow-container");
  const symbols = ["❄", "❅", "❆", "✦"];
  for (let i = 0; i < 24; i++) {
    const el = document.createElement("span");
    el.className = "snowflake";
    el.textContent = symbols[i % symbols.length];
    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = (12 + Math.random() * 18) + "px";
    el.style.animationDuration = (8 + Math.random() * 14) + "s";
    el.style.animationDelay = (Math.random() * 10) + "s";
    container.appendChild(el);
  }
}

function showView(viewName) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`view-${viewName}`).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  if (viewName === "home") document.getElementById("nav-home").classList.add("active");
  if (viewName === "history") {
    document.getElementById("nav-history").classList.add("active");
    renderHistory();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz(scope) {
  const selectedMode = document.querySelector('input[name="examMode"]:checked').value;
  state.mode = selectedMode;
  state.scope = scope;
  state.studentName = document.getElementById("studentName").value.trim() || "Khách";
  state.studentId = document.getElementById("studentId").value.trim() || "—";
  state.answers = {};
  state.flagged = {};
  state.checked = {};
  state.submitted = false;

  if (scope === "listening") {
    state.activeQuestions = QUESTIONS.filter(q => q.section === "listening");
    state.currentSection = "listening";
    state.timeRemaining = 25 * 60;
  } else if (scope === "reading") {
    state.activeQuestions = QUESTIONS.filter(q => q.section === "reading");
    state.currentSection = "reading";
    state.timeRemaining = 35 * 60;
  } else {
    state.activeQuestions = [...QUESTIONS];
    state.currentSection = "listening";
    state.timeRemaining = 60 * 60;
  }

  document.getElementById("activeModeBadge").textContent =
    state.mode === "practice" ? "✨ Chế độ Luyện tập" : "⏱️ Chế độ Thi thử";
  document.getElementById("activeScopeBadge").textContent =
    scope === "all" ? "Trọn bộ 70 câu" : scope === "listening" ? "Nghe hiểu (35 câu)" : "Đọc hiểu (35 câu)";

  const tabs = document.getElementById("sectionTabs");
  tabs.style.display = scope === "all" ? "flex" : "none";

  switchSection(state.currentSection);
  startTimer();
  showView("quiz");
}

function switchSection(section) {
  state.currentSection = section;
  document.getElementById("tab-listening").classList.toggle("active", section === "listening");
  document.getElementById("tab-reading").classList.toggle("active", section === "reading");
  document.getElementById("audioPanel").style.display = section === "listening" ? "block" : "none";
  renderQuestions();
  renderNavigator();
}

function renderQuestions() {
  const container = document.getElementById("questionsContainer");
  container.innerHTML = "";
  const list = state.activeQuestions.filter(q => q.section === state.currentSection);

  let lastPart = "";
  list.forEach(q => {
    if (q.part !== lastPart) {
      lastPart = q.part;
      const banner = document.createElement("div");
      banner.className = "part-banner";
      banner.textContent = (q.section === "listening" ? "一、听力 • " : "二、阅读 • ") + q.part;
      container.appendChild(banner);
    }

    if (q.passage) {
      const pCard = document.createElement("div");
      pCard.className = "passage-card";
      pCard.innerHTML = `<div class="passage-title">${q.passageTitle || ""}</div>${q.passage}`;
      container.appendChild(pCard);
    }

    const card = document.createElement("div");
    card.className = "question-card" + (state.flagged[q.id] ? " flagged" : "");
    card.id = `q-card-${q.id}`;

    const isRevealed = state.submitted || (state.mode === "practice" && state.checked[q.id]);
    const userAns = state.answers[q.id];

    let optionsHtml = "";
    q.options.forEach(opt => {
      const letter = opt.trim().charAt(0);
      let cls = "option-btn";
      if (!isRevealed && userAns === letter) cls += " selected";
      if (isRevealed) {
        if (letter === q.answer) cls += " correct";
        else if (userAns === letter && userAns !== q.answer) cls += " wrong";
      }
      optionsHtml += `<button class="${cls}" onclick="selectAnswer(${q.id}, '${letter}')">${opt}</button>`;
    });

    let practiceHtml = "";
    if (state.mode === "practice" && !state.submitted) {
      practiceHtml = `
        <div class="practice-controls">
          <button class="check-btn" onclick="checkQuestion(${q.id})">Kiểm tra đáp án câu ${q.id}</button>
        </div>
      `;
    }

    let expHtml = "";
    if (isRevealed) {
      const ok = userAns === q.answer;
      expHtml = `
        <div class="explanation-box ${ok ? "" : "is-wrong"}">
          <strong>${ok ? "✅ Chính xác!" : `❌ Đáp án đúng là ${q.answer}`}${userAns && !ok ? ` (Bạn chọn: ${userAns})` : ""}</strong><br/>
          <span>Giải thích: ${q.exp}</span>
        </div>
      `;
    }

    card.innerHTML = `
      <div class="question-header">
        <div class="question-text">${q.text}</div>
        <button class="flag-btn ${state.flagged[q.id] ? "active" : ""}" onclick="toggleFlag(${q.id})">
          ${state.flagged[q.id] ? "🚩 Đã đánh dấu" : "🏳️ Đánh dấu"}
        </button>
      </div>
      <div class="options-grid">${optionsHtml}</div>
      ${practiceHtml}
      ${expHtml}
    `;
    container.appendChild(card);
  });
}

function selectAnswer(qId, letter) {
  if (state.submitted) return;
  state.answers[qId] = letter;
  renderQuestions();
  renderNavigator();
}

function checkQuestion(qId) {
  state.checked[qId] = true;
  renderQuestions();
  renderNavigator();
}

function toggleFlag(qId) {
  state.flagged[qId] = !state.flagged[qId];
  renderQuestions();
  renderNavigator();
}

function renderNavigator() {
  const nav = document.getElementById("questionNavigator");
  nav.innerHTML = "";
  const answeredCount = state.activeQuestions.filter(q => state.answers[q.id]).length;
  document.getElementById("progressSummary").textContent =
    `Đã làm: ${answeredCount} / ${state.activeQuestions.length}`;

  state.activeQuestions.forEach(q => {
    const btn = document.createElement("button");
    btn.className = "nav-num";
    btn.textContent = q.id;
    const isRevealed = state.submitted || (state.mode === "practice" && state.checked[q.id]);
    if (isRevealed) {
      if (state.answers[q.id] === q.answer) btn.classList.add("correct");
      else if (state.answers[q.id]) btn.classList.add("wrong");
    } else if (state.flagged[q.id]) {
      btn.classList.add("flagged");
    } else if (state.answers[q.id]) {
      btn.classList.add("answered");
    }
    btn.onclick = () => jumpToQuestion(q.id);
    nav.appendChild(btn);
  });
}

function jumpToQuestion(qId) {
  const q = state.activeQuestions.find(item => item.id === qId);
  if (!q) return;
  if (state.currentSection !== q.section) {
    switchSection(q.section);
  }
  setTimeout(() => {
    const el = document.getElementById(`q-card-${qId}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 60);
}

// TIMER
function startTimer() {
  stopTimer();
  updateTimerUI();
  state.timerInterval = setInterval(() => {
    state.timeRemaining--;
    updateTimerUI();
    if (state.timeRemaining <= 0) {
      stopTimer();
      alert("Đã hết giờ làm bài! Hệ thống tự động nộp bài.");
      submitQuiz(true);
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function updateTimerUI() {
  const mins = Math.floor(Math.max(0, state.timeRemaining) / 60);
  const secs = Math.max(0, state.timeRemaining) % 60;
  const box = document.getElementById("timerBox");
  box.textContent = `⏱️ ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  box.classList.toggle("warning", state.timeRemaining <= 300);
}

function confirmBackHome() {
  if (confirm("Quay về Trang chủ? Tiến trình bài làm hiện tại sẽ bị đặt lại.")) {
    stopTimer();
    const audio = document.getElementById("listeningAudio");
    if (audio) audio.pause();
    showView("home");
  }
}

// SUBMIT & RESULT
function submitQuiz(auto) {
  if (!auto && !confirm("Bạn chắc chắn muốn nộp bài chứ?")) return;
  stopTimer();
  state.submitted = true;
  const audio = document.getElementById("listeningAudio");
  if (audio) audio.pause();

  const total = state.activeQuestions.length;
  let correct = 0, wrong = 0, unanswered = 0;
  let lTotal = 0, lCorrect = 0, rTotal = 0, rCorrect = 0;
  const wrongItems = [];

  state.activeQuestions.forEach(q => {
    const ans = state.answers[q.id];
    if (q.section === "listening") lTotal++;
    if (q.section === "reading") rTotal++;
    if (!ans) {
      unanswered++;
      wrongItems.push({ q, ans: null });
    } else if (ans === q.answer) {
      correct++;
      if (q.section === "listening") lCorrect++;
      if (q.section === "reading") rCorrect++;
    } else {
      wrong++;
      wrongItems.push({ q, ans });
    }
  });

  const accuracy = total > 0 ? ((correct / total) * 100).toFixed(1) : "0.0";
  const record = {
    time: new Date().toLocaleString("vi-VN"),
    name: state.studentName,
    studentId: state.studentId,
    mode: state.mode === "practice" ? "Luyện tập" : "Thi thử",
    scope: state.scope === "all" ? "Trọn bộ" : state.scope === "listening" ? "Nghe hiểu" : "Đọc hiểu",
    correct,
    wrong,
    unanswered,
    total,
    accuracy: `${accuracy}%`,
    listening: lTotal > 0 ? `${lCorrect}/${lTotal}` : "—",
    reading: rTotal > 0 ? `${rCorrect}/${rTotal}` : "—"
  };
  state.lastRecord = record;
  saveHistory(record);

  document.getElementById("resultMeta").textContent =
    `Sinh viên: ${record.name} | Mã SV: ${record.studentId} | Chế độ: ${record.mode} | Thời gian nộp: ${record.time}`;
  document.getElementById("statTotal").textContent = total;
  document.getElementById("statCorrect").textContent = correct;
  document.getElementById("statWrong").textContent = wrong;
  document.getElementById("statUnanswered").textContent = unanswered;
  document.getElementById("statAccuracy").textContent = `${accuracy}%`;
  document.getElementById("statListening").textContent =
    lTotal > 0 ? `${lCorrect} / ${lTotal} đúng (${((lCorrect / lTotal) * 100).toFixed(1)}%)` : "Không thi phần này";
  document.getElementById("statReading").textContent =
    rTotal > 0 ? `${rCorrect} / ${rTotal} đúng (${((rCorrect / rTotal) * 100).toFixed(1)}%)` : "Không thi phần này";

  const wrongContainer = document.getElementById("wrongListContainer");
  if (wrongItems.length === 0) {
    wrongContainer.innerHTML = `<p style="color:#1b5e20;font-weight:700;">Tuyệt vời! Bạn trả lời đúng 100% tất cả các câu hỏi!</p>`;
  } else {
    wrongContainer.innerHTML = wrongItems.map(item => `
      <div class="wrong-item">
        <strong>Câu ${item.q.id} (${item.q.section === "listening" ? "听力" : "阅读"}):</strong>
        Bạn chọn: <span style="color:#c62828;font-weight:700;">${item.ans || "Chưa làm"}</span> |
        Đáp án đúng: <span style="color:#1b5e20;font-weight:700;">${item.q.answer}</span>
        <div style="margin-top:4px;font-size:0.94rem;color:#444;">Giải thích: ${item.q.exp}</div>
      </div>
    `).join("");
  }

  const allGrid = document.getElementById("allAnswersGrid");
  allGrid.innerHTML = state.activeQuestions.map(q => {
    const ans = state.answers[q.id];
    const cls = !ans ? "skip" : ans === q.answer ? "ok" : "bad";
    return `<div class="ans-pill ${cls}">Câu ${q.id}: ${q.answer}${ans ? ` (${ans})` : ""}</div>`;
  }).join("");

  showView("result");
}

function retakeQuiz() {
  startQuiz(state.scope);
}

// LOCAL STORAGE HISTORY
function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveHistory(record) {
  const list = getHistory();
  list.unshift(record);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 50)));
}

function renderHistory() {
  const body = document.getElementById("historyTableBody");
  const list = getHistory();
  if (list.length === 0) {
    body.innerHTML = `<tr><td colspan="9" style="text-align:center;color:#666;">Chưa có lịch sử làm bài nào trên trình duyệt này.</td></tr>`;
    return;
  }
  body.innerHTML = list.map(r => `
    <tr>
      <td>${r.time}</td>
      <td>${r.name}</td>
      <td>${r.studentId}</td>
      <td>${r.mode}</td>
      <td>${r.scope}</td>
      <td><strong>${r.correct}/${r.total}</strong></td>
      <td>${r.accuracy}</td>
      <td>${r.listening}</td>
      <td>${r.reading}</td>
    </tr>
  `).join("");
}

function clearHistory() {
  if (confirm("Xóa toàn bộ lịch sử làm bài trên trình duyệt này?")) {
    localStorage.removeItem(HISTORY_KEY);
    renderHistory();
  }
}

// EXPORT CSV
function downloadCSV(filename, rows) {
  const csvContent = "﻿" + rows.map(r =>
    r.map(val => `"${String(val).replace(/"/g, '""')}"`).join(",")
  ).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

function exportCurrentCSV() {
  if (!state.lastRecord) return;
  const r = state.lastRecord;
  const rows = [
    ["Thời gian", "Họ tên", "Mã SV", "Chế độ", "Phạm vi", "Đúng", "Sai", "Chưa làm", "Tổng", "Tỷ lệ", "Nghe", "Đọc"],
    [r.time, r.name, r.studentId, r.mode, r.scope, r.correct, r.wrong, r.unanswered, r.total, r.accuracy, r.listening, r.reading],
    [],
    ["Câu", "Phần", "Bạn chọn", "Đáp án đúng", "Kết quả"]
  ];
  state.activeQuestions.forEach(q => {
    const ans = state.answers[q.id] || "";
    const status = !ans ? "Chưa làm" : ans === q.answer ? "Đúng" : "Sai";
    rows.push([q.id, q.section === "listening" ? "听力" : "阅读", ans, q.answer, status]);
  });
  downloadCSV(`HSK5_KetQua_${r.studentId || "SV"}.csv`, rows);
}

function exportHistoryCSV() {
  const list = getHistory();
  if (list.length === 0) {
    alert("Chưa có dữ liệu lịch sử để xuất.");
    return;
  }
  const rows = [
    ["Thời gian", "Họ tên", "Mã SV", "Chế độ", "Phạm vi", "Đúng", "Tổng", "Tỷ lệ", "Nghe", "Đọc"]
  ];
  list.forEach(r => {
    rows.push([r.time, r.name, r.studentId, r.mode, r.scope, r.correct, r.total, r.accuracy, r.listening, r.reading]);
  });
  downloadCSV("HSK5_LichSu_LamBai.csv", rows);
}

// AUDIO PLAYER
function formatTime(sec) {
  if (isNaN(sec)) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function initAudio() {
  const audio = document.getElementById("listeningAudio");
  const playBtn = document.getElementById("playPauseBtn");
  const progress = document.getElementById("audioProgress");
  const timeText = document.getElementById("audioTime");
  const status = document.getElementById("audioStatus");

  audio.addEventListener("loadedmetadata", () => {
    timeText.textContent = `00:00 / ${formatTime(audio.duration)}`;
    status.textContent = "Đã tải âm thanh";
  });
  audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
      progress.value = (audio.currentTime / audio.duration) * 100;
      timeText.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
    }
  });
  audio.addEventListener("ended", () => {
    playBtn.textContent = "▶ Phát";
    status.textContent = "Đã phát xong";
  });
  audio.addEventListener("error", () => {
    status.textContent = "Chưa tìm thấy file audio/五级试卷1-听力录音.mp3";
  });
}

function toggleAudio() {
  const audio = document.getElementById("listeningAudio");
  const playBtn = document.getElementById("playPauseBtn");
  const status = document.getElementById("audioStatus");
  if (audio.paused) {
    audio.play().then(() => {
      playBtn.textContent = "⏸ Tạm dừng";
      status.textContent = "Đang phát...";
    }).catch(() => {
      status.textContent = "Vui lòng đặt file MP3 vào thư mục audio/";
    });
  } else {
    audio.pause();
    playBtn.textContent = "▶ Phát";
    status.textContent = "Đang tạm dừng";
  }
}

function replayAudio() {
  const audio = document.getElementById("listeningAudio");
  audio.currentTime = 0;
  audio.play().catch(() => {});
  document.getElementById("playPauseBtn").textContent = "⏸ Tạm dừng";
  document.getElementById("audioStatus").textContent = "Đang phát lại...";
}

function seekAudio(val) {
  const audio = document.getElementById("listeningAudio");
  if (audio.duration) {
    audio.currentTime = (val / 100) * audio.duration;
  }
}

window.addEventListener("DOMContentLoaded", () => {
  initSnow();
  initAudio();
});
