// 地盤通 HK Site Slang — Expanded Curated Hong Kong Civil Engineering Database
// 60 authentic Hong Kong construction terms across 7 categories (incl. Electrical & Builders’ Works), 20 acronyms, and 20 site scenario quizzes

window.HK_SLANG_DATA = {
  categories: [
    { id: 'all', label: '全部', en: 'All', icon: '🔥', color: '#D97706' },
    { id: 'materials', label: '建築材料', en: 'Materials', icon: '🧱', color: '#EA580C' },
    { id: 'people', label: '地盤人物', en: 'People', icon: '👷', color: '#2563EB' },
    { id: 'equipment', label: '工具機械', en: 'Plant & Tools', icon: '🏗️', color: '#D97706' },
    { id: 'civil', label: '地基土木', en: 'Geotech & Civil', icon: '⛰️', color: '#0D9488' },
    { id: 'electrical', label: '機電水電', en: 'Electrical & E&M', icon: '⚡', color: '#0284C7' },
    { id: 'builders', label: '泥水裝修', en: 'Builders’ Works', icon: '🛠️', color: '#E11D48' },
    { id: 'lingo', label: '地盤黑話', en: 'Site Lingo', icon: '🌶️', color: '#DC2626' }
  ],

  levels: {
    essential: { zh: 'Day-1 必識', en: 'Day-1 Essential' },
    daily: { zh: '日常高頻', en: 'Daily Use' },
    pro: { zh: '老師傅黑話', en: 'Veteran Slang' }
  },

  ranks: [
    { min: 0, title: '全新白紙 AE', en: 'Fresh Grad Rookie', badge: '頂白帽仲閃令令反光' },
    { min: 10, title: '醒目仔實習生', en: 'Sharp Site Trainee', badge: '俾人屌完識即刻改' },
    { min: 25, title: '獨當一面 SE', en: 'Seasoned Site Engineer', badge: '同科文電工有偈傾' },
    { min: 42, title: '金牌科文級', en: 'Honorary Foreman', badge: '落石屎收貨零甩漏' },
    { min: 55, title: '全能老總', en: 'Master Site Agent', badge: '成個地盤聽你支笛' }
  ],

  terms: [
    // ==================== 1. MATERIALS (9) ====================
    {
      id: 'sek-si',
      category: 'materials',
      slang: '石屎',
      aka: '落石屎 · 打石屎 · 石屎車 · 石屎泵',
      jyutping: 'sek6 si2',
      english: 'Concrete',
      formal: '混凝土',
      literal: 'Stone Poop',
      level: 'essential',
      imageKey: 'sek_si_concrete',
      shortHook: '全香港地盤最高頻字眼！千萬唔好嚇親點解成日講「屎」。',
      intro: '香港建築界對「混凝土 (Concrete)」嘅通用稱呼，由水泥（英泥）、沙、石仔同水撈勻而成。延伸用法包括：「落石屎」(Pouring concrete)、「打石屎」(Breaking concrete)、「石屎車」(Concrete mixer truck)、「石屎泵」(Concrete pump)。',
      origin: '相傳百多年前香港開埠初期，工人見到濕漉漉、灰褐色兼夾雜碎石嘅混凝土漿，外形極似「帶石仔嘅泥漿糞便」，於是戲稱佢做「石屎」。呢個叫法既貼切又易記，流傳超過一個世紀，連政府工程師都天天掛喺口邊！',
      dialogue: {
        speaker: '科文（Foreman）',
        cantonese: '「喂阿仔！聽朝九點準時落 Grade 45 石屎，叫齊兩部石屎車唔好斷籠呀，斷咗籠條大陣打起嚟真係仆街㗎！」',
        english: '"Hey kid, we’re pouring Grade 45 concrete at 9 AM sharp tomorrow—make sure two mixer trucks are lined up so we don’t get a cold joint!"'
      },
      proTip: '啱啱入行記住：落石屎前要做齊 Slump Test（坍落度測試）同打 Cube（製石屎磚樣本），仲要核對石屎飛（Delivery Note）上面嘅 Grade、Water-cement ratio 同出廠時間！',
      related: ['hung-mou-nai', 'zan-bat', 'fung-caau', 'baau-baan']
    },
    {
      id: 'hung-mou-nai',
      category: 'materials',
      slang: '英泥 / 紅毛泥',
      aka: '英泥沙 · 泥水 · 批盪',
      jyutping: 'jing1 nai4 / hung4 mou4 nai4',
      english: 'Portland Cement',
      formal: '水泥 / 矽酸鹽水泥',
      literal: 'British Mud / Red-Hair Mud',
      level: 'essential',
      imageKey: 'hung_mou_nai_cement',
      shortHook: '千祈唔好撈亂水泥同石屎！唔係俾泥水佬笑足成世：「讀咁多書連英泥定石屎都唔撚識分！」',
      intro: '「英泥」係指波特蘭水泥 (Ordinary Portland Cement, OPC)，唔好同「石屎 (Concrete)」撈亂！水泥只係膠結材料粉劑；水泥＋沙＋水＝「英泥沙」(Cement-sand mortar，用嚟砌磚批盪)；水泥＋沙＋石仔＋水先至係「石屎」。',
      origin: '清末民初時期，現代水泥係由英國入口，舊時廣東人俗稱英國人做「紅毛人」，所以最初叫「紅毛泥」，後來簡化成「英泥」（英國嚟嘅泥）。老一輩師傅仲會叫「紅毛泥」。',
      dialogue: {
        speaker: '泥水師傅',
        cantonese: '「喂！批盪用一比三英泥沙就夠，咪撚溝到水汪汪似煲湯咁呀，一上牆成塊滑撚晒落嚟點交貨呀！」',
        english: '"A 1:3 cement-sand mortar mix is plenty for plastering—don’t make it too wet or it’ll sag off the wall!"'
      },
      proTip: '新人最常犯錯就係將 Cement（英泥）當 Concrete（石屎）講！記住：一包一包乾粉係英泥，一車車濕漿倒落樓板係石屎。',
      related: ['sek-si', 'hung-zyun', 'saam-hong']
    },
    {
      id: 'tit-maa',
      category: 'materials',
      slang: '鐵馬',
      aka: '紮鐵 · 墊餅 · 面鐵底鐵',
      jyutping: 'tit3 maa5',
      english: 'Rebar Spacer Chair',
      formal: '馬凳筋 / 鋼筋撐架',
      literal: 'Iron Horse',
      level: 'essential',
      imageKey: 'tit_maa_rebar',
      shortHook: '地盤冇真馬騎，但樓板入面行行企企都係「鐵馬」！踩扁面鐵即刻俾師爺屌到飛起。',
      intro: '紮樓板鋼筋（雙層網 Bottom & Top mesh）時，用鋼筋屈成「几」字形或四腳櫈狀嘅支撐架，擺喺底鐵同面鐵之間，頂住上層鋼筋唔好俾工人踩塌，確保結構有效深度 (Effective depth) 同保護層厚度。',
      origin: '屈好之後企喺底層鋼筋上面，四條腳仔撐住上層鐵網，側面睇好似一隻隻企定定嘅迷你金屬駿馬（或者古時木馬凳），所以紮鐵師傅一律叫佢「鐵馬」。',
      dialogue: {
        speaker: '紮鐵師傅',
        cantonese: '「屌！呢塊 Slab 成 250 厚，鐵馬落密啲啦，陣間班落石屎佬踩上去踩到面鐵變薄餅你就大鑊！」',
        english: '"This slab is 250 mm thick—space the rebar chairs closer together, or the top mesh will get trampled flat during the concrete pour!"'
      },
      proTip: '收紮鐵貨（Rebar inspection）時，除咗度 T12/T25 粗幼同間距，一定要望下「鐵馬」夠唔夠穩陣同高度啱唔啱，同埋最底層有冇墊「保護層墊餅 (Spacer blocks)」！',
      related: ['lo-si-tit', 'sau-fo', 'si-je']
    },
    {
      id: 'lo-si-tit',
      category: 'materials',
      slang: '螺絲鐵 / 圓鐵',
      aka: 'T鐵 · Y鐵 · R鐵 · 粗鐵幼鐵',
      jyutping: 'lo4 si1 tit3 / jyun4 tit3',
      english: 'High-Yield Deformed vs Mild Steel Rebar',
      formal: '高拉力螺紋鋼筋 / 光圓鋼筋',
      literal: 'Screw Iron / Round Iron',
      level: 'essential',
      svgKey: 'lo_si_tit',
      shortHook: '圖紙寫 T25、R10，落到地盤跟住讀英文實俾師傅笑——直接嗌「螺絲鐵」同「圓鐵」就啱晒！',
      intro: '「螺絲鐵」指表面有斜肋螺紋嘅高拉力變形鋼筋（Grade 500B，圖紙代號 `T` 或舊制 `Y`），咬合石屎能力極強，用作結構主筋；「圓鐵」指表面光滑嘅軟鋼圓筋（Grade 250，代號 `R`），較易屈曲，舊時常用於細口徑箍筋（Links）。',
      origin: '高拉力鋼筋表面一圈圈凸起嘅斜紋望落極似螺絲牙，因此紮鐵行內叫「螺絲鐵」；光滑冇紋嘅自然叫「圓鐵」或「光身鐵」。',
      dialogue: {
        speaker: '紮鐵判頭',
        cantonese: '「仆街！廠車送錯貨呀？圖紙叫 32 厘螺絲鐵，佢送批 25 厘嚟想玩死我呀？即刻叫司機原車車返去換呀！」',
        english: '"All these column main bars are T32 deformed rebar with T12 links—five tonnes just arrived from the bending yard!"'
      },
      proTip: '喺香港收鋼筋貨要核對每紮鋼筋嘅 Mill Certificate（出廠質檢證書）同抽樣送實驗室做 Tensile & Bend Test（拉力同冷彎測試），唔好未出 Test Report 就盲目落晒石屎！',
      related: ['tit-maa', 'sau-fo', 'daa-zong']
    },
    {
      id: 'muk-fong',
      category: 'materials',
      slang: '木方 / 夾板',
      aka: '釘板 · 散板 · 企板 · 拆板',
      jyutping: 'muk6 fong1 / gaap3 baan2',
      english: 'Timber Battens & Formwork Plywood',
      formal: '木枋 / 模板夾板',
      literal: 'Wood Square / Sandwiched Board',
      level: 'daily',
      svgKey: 'muk_fong',
      shortHook: '釘板師傅每日砌出大廈骨架嘅兩大拍檔！夾板用到爛仲唔換？拆板即刻變狗牙牆！',
      intro: '「夾板」指 18mm 厚酚醛覆膜多層模板（Phenolic-faced plywood），負責接觸濕石屎成型；「木方」係 3"×2" 等長條方形木枋，釘喺夾板後面做龍骨背楞（Secondary framing）抵擋混凝土側壓力。豎直嘅牆柱模板叫「企板」。',
      origin: '切面呈方形嘅長條木材叫「木方」；由多層薄木片膠合夾緊壓成嘅板材叫「夾板」。全港傳統木模工程（Timber formwork）都係靠呢兩寶砌出嚟。',
      dialogue: {
        speaker: '釘板科文',
        cantonese: '「痴撚線批黑面夾板用咗七轉爛到起晒毛邊仲想用？呢層清水石屎即刻開新夾板加雙木方，拆板核突老總實屌爆我！」',
        english: '"That batch of 18mm phenolic plywood is already frayed after 5 pours—use fresh plywood and double timber battens for this fair-faced concrete!"'
      },
      proTip: '落石屎前要檢查夾板駁口有冇貼好膠紙防「漏漿」、有冇掃脫模油（Mould oil — 切忌滴落鋼筋面！），同埋樓底夠唔夠鋁架／鐵通（Falsework）頂實！',
      related: ['baau-baan', 'sek-si', 'saam-hong']
    },
    {
      id: 'hung-zyun',
      category: 'materials',
      slang: '紅磚 / 沙磚 / 輕磚',
      aka: '砌磚 · 間牆 · 空心磚 · 磚頭',
      jyutping: 'hung4 zyun1 / saa1 zyun1 / hing1 zyun1',
      english: 'Clay Brick, Sand-Lime Brick & AAC Block',
      formal: '黏土紅磚 / 灰砂磚 / 輕質加氣混凝土磚',
      literal: 'Red / Sand / Light Brick',
      level: 'daily',
      svgKey: 'hung_zyun',
      shortHook: '間牆唔止紅磚！搞錯沙磚同輕磚計錯樓板荷載，結構大佬即刻拍枱問候你！',
      intro: '「紅磚」係傳統高溫燒製黏土磚，隔音好但較重；「沙磚」係高壓英泥灰砂磚，硬淨耐潮常用於廁所外牆；「輕磚」(AAC Block / Autoclaved Aerated Concrete) 內部充滿微孔，極輕身兼隔熱，大大減輕樓板結構荷載（Dead load），現代香港高樓間牆最常用！',
      origin: '按顏色、原料同重量直觀命名：紅色叫紅磚、英泥沙壓製叫沙磚、單手拎得起叫輕磚！',
      dialogue: {
        speaker: '項目工程師',
        cantonese: '「咪撚亂砌呀師傅！廁所濕區先用實心沙磚，房間隔牆轉晒 100 厘輕磚減重，砌錯磚拆起嚟真係喊都無謂！」',
        english: '"Keep solid sand bricks for wet kitchen and bathroom zones, and switch bedroom partitions to 100mm AAC blocks to save dead load and speed up bricklaying!"'
      },
      proTip: '砌磚牆收貨記住查：**頂頭預留隙縫 (Head joint)** 填彈性防火料避免俾樓上樓板壓裂、同結構柱之間每隔數層要打「拉結鐵片 (Wall ties / Starter bars)」防牆身傾倒！',
      related: ['hung-mou-nai', 'saam-hong', 'zap-lau']
    },
    {
      id: 'saa-zeng',
      category: 'materials',
      slang: '沙井',
      aka: '沙井蓋 · 渠務 · 清沙井',
      jyutping: 'saa1 zeng2',
      english: 'Manhole / Catchpit',
      formal: '檢查井 / 排水井',
      literal: 'Sand Well',
      level: 'essential',
      svgKey: 'saa_zeng',
      shortHook: '行街見到個鐵蓋就係「沙井」，落黑雨塞咗隨時變水舞間！千祈咪鳩衝落去！',
      intro: '地下雨水渠（Stormwater drain）或污水渠（Foul sewer）嘅垂直檢修井，用嚟連接唔同方向或坡度嘅喉管、方便工人檢查同通渠。雨水系統入面特別設有「沉沙池 (Catchpit)」。',
      origin: '香港多斜坡同暴雨，雨水會沖落大量沙泥落街渠；排水井底部特意整深少少（Sump）等沙石沉底唔好塞死主渠，定期派人清走入面啲沙，所以叫「沙井」。',
      dialogue: {
        speaker: '土木工程師（Civil SE）',
        cantonese: '「仆街落完場黑雨，斜坡底嗰三個沙井俾樹葉塞撚死晒水浸到上馬路！快啲搵清渠車嚟通，冇密閉空間牌咪撚探頭落去呀！」',
        english: '"After the Black Rainstorm, send someone to check the three catchpit manholes at the toe of the slope right away!"'
      },
      proTip: '開沙井蓋落去檢查或影 CCTV 屬於「密閉空間 (Confined Space)」工作！一定要做氣體測試、簽發許可證（Permit-to-Work）同安排候命人員，千祈唔好隨便探頭落去。',
      related: ['si-seoi', 'ping-seoi', 'seoi-maa']
    },
    {
      id: 'wai-jaa',
      category: 'materials',
      slang: '威也',
      aka: '吊威也 · 威也繩 · 威也夾',
      jyutping: 'wai1 jaa2',
      english: 'Steel Wire Rope',
      formal: '鋼絲繩 / 鋼索',
      literal: 'Phonetic: "Wire"',
      level: 'daily',
      svgKey: 'wai_jaa',
      shortHook: '唔止拍古裝先吊威也！地盤日日吊幾十噸鋼筋，條威也斷絲仲照吊？想上新聞頭條呀？',
      intro: '由多股高強度鋼絲絞合而成嘅鋼纜，廣泛用於天秤吊運（Tower crane lifting slings）、吊船（Gondola）、斜坡防護網同臨時拉索。',
      origin: '直接由英文「Wire」粵語音譯而來，早年香港船廠、碼頭同電影業已經通用，建築地盤亦順理成章一直沿用。',
      dialogue: {
        speaker: '訊號員（Rigger / Banksman）',
        cantonese: '「喂停手！條威也起晒毛刺斷絲咁撚危險你都敢照吊？！即刻換條有有效牌照嘅嚟，吊斷嘢砸死人大家一齊坐監呀！」',
        english: '"This wire rope sling has frayed strands—swap it out for one with a valid lifting cert before hoisting!"'
      },
      proTip: '喺香港，所有吊運威也同吊帶屬於 Lifting Gear（起重裝置），法例規定每 6 個月必須由註冊專業工程師 (RPE) 檢驗並簽發 Form 6 / Form 7 證書，通常會綁上當季色帶方便辨認！',
      related: ['tin-ping', 'diu-gai-ce', 'diu-syun']
    },
    {
      id: 'nai-tau',
      category: 'materials',
      slang: '泥頭',
      aka: '泥頭車 · 倒泥頭 · 泥頭飛',
      jyutping: 'nai4 tau4',
      english: 'C&D Spoil / Excavated Soil & Rubble',
      formal: '建築廢料 / 棄土',
      literal: 'Mud Head / Earth Chunks',
      level: 'daily',
      svgKey: 'nai_tau',
      shortHook: '掘出嚟成座山咁高嘅泥石全部叫「泥頭」！唔收齊泥頭飛，環保署即刻搵你飲咖啡。',
      intro: '地盤進行開挖（Excavation）、平整或清拆工程時產生嘅泥土、碎石同惰性建築廢料（Inert C&D materials）。運送嘅自卸貨車叫「泥頭車」(Dump truck)，去堆填區或公眾填料接收設施傾倒叫「倒泥頭」。',
      origin: '廣東話慣用「頭」字稱呼碎塊物料（例如磚頭、木頭、石頭），開挖出嚟一大堆泥塊碎石，就自然叫做「泥頭」。',
      dialogue: {
        speaker: '地盤文員 / 管工',
        cantonese: '「屌你個泥頭車司機去咗邊呀？今日出咗十二轉泥頭，少一張泥頭飛（Trip Ticket）交唔到數俾環保署我即刻扣你糧！」',
        english: '"We sent out 12 dump truck loads of spoil today—collect all the Trip Tickets back for EPD reconciliation!"'
      },
      proTip: '每架泥頭車一定要跟「運載記錄票 (Trip Ticket)」去指定 Public Fill（公眾填料庫）或 Sorting Facility，唔係隨時觸犯非法傾倒！',
      related: ['gai-tau', 'gong-baan-zong', 'jap-zi']
    },

    // ==================== 2. PEOPLE & ROLES (9) ====================
    {
      id: 'fo-man',
      category: 'people',
      slang: '科文 / 管工',
      aka: '總科文 · 助管 · 睇場',
      jyutping: 'fo1 man4 / gun2 gung1',
      english: 'Site Foreman',
      formal: '地盤管工',
      literal: 'Phonetic: "Foreman"',
      level: 'essential',
      imageKey: 'site_crew_hk',
      shortHook: '地盤前線真・靈魂人物！同科文搞好關係，你嘅工程生涯即刻順一半。',
      intro: '負責每日直接指揮各工種師傅、安排物料吊運、跟進施工進度同處理突發狀況嘅現場主管。分「總科文 (General Foreman, GF)」、「科文 (Foreman)」同「助管 (Assistant Foreman)」。',
      origin: '「科文」係英文「Foreman」嘅標準香港粵語音譯，歷史悠久，喺地盤叫人「科文哥」或者「X 哥」夠晒地道親切。',
      dialogue: {
        speaker: '總科文',
        cantonese: '「屌你個大則係咪痴撚線！圖紙畫到個位咁窄伸隻手指都入唔到點撚樣落震筆呀？阿仔你快啲同則師傾下點改喇！」',
        english: '"Kid, the drawing makes that rebar zone way too congested to fit a poker vibrator—go sort out a detail revision with the designer!"'
      },
      proTip: '啱啱入行千祈唔好擺大學生架子！科文有幾十年實戰經驗，好多施工順序（Constructability）同隱藏陷阱課本冇教。多啲虛心請教、幫佢快手搞掂圖紙同入紙手續，佢哋會當你兄弟咁罩住你！',
      related: ['lou-zung', 'si-je', 'saam-hong', 'ceoi-gai']
    },
    {
      id: 'lou-zung',
      category: 'people',
      slang: '老總',
      aka: '地盤總管 · SA · PM',
      jyutping: 'lou5 zung2',
      english: 'Site Agent / Construction Manager',
      formal: '地盤總管 / 項目經理',
      literal: 'Old Chief / Big Boss',
      level: 'essential',
      svgKey: 'lou_zung',
      shortHook: '地盤最高統帥！開週會拍枱聲大過炮機，帶齊兩個方案去匯報先唔會俾佢屌到開花。',
      intro: '總承建商派駐地盤嘅最高負責人（Site Agent / Project Manager / Construction Manager），統籌成個項目嘅進度、成本、安全、人手同對外（業主、顧問、政府部門）談判。',
      origin: '源於「總管」一詞，加上香港職場對德高望重高層嘅尊稱「老」，就成為「老總」。無論實際年紀幾大，坐緊 Site Agent 位大家都會叫聲「老總」。',
      dialogue: {
        speaker: '項目工程師',
        cantonese: '「老總一陣巡完地盤開進度會黑晒面，你唔好淨係兩手空空話搞唔掂呀，即刻印好三星期追期表帶埋方案上去唔係實俾佢屌爆！」',
        english: '"The Site Agent is chairing the progress meeting right after his site walk—print out the 3-Week Rolling Programme!"'
      },
      proTip: '同老總匯報問題時，記住黃金法則：「唔好淨係帶問題，要帶埋兩個解決方案（Options）！」講清楚對進度（Programme）同錢（Cost）有咩影響，佢一定對你刮目相看。',
      related: ['fo-man', 'pun-tau', 'daai-gai', 'jap-zi']
    },
    {
      id: 'si-je',
      category: 'people',
      slang: '師爺 / 收貨佬',
      aka: 'COW · IOW · WS · RSS',
      jyutping: 'si1 je4 / sau1 fo3 lou2',
      english: 'Clerk of Works / Resident Site Staff (RSS)',
      formal: '駐地盤工程監督',
      literal: 'Master Advisor / Inspection Guy',
      level: 'essential',
      svgKey: 'si_je',
      shortHook: '手握生殺大權嘅驗收官！背後叫「收貨佬」無所謂，當面叫錯即刻逐毫米度到你仆街！',
      intro: '代表業主或顧問公司駐守地盤、專門負責監督施工質素同驗收工序（Hold point inspection）嘅人員，包括駐地盤工程師 (RE/ARE)、工程監督 (IOW/COW) 同監工 (WS)。',
      origin: '舊時衙門師爺熟讀律例、逐字逐句捉錯處；地盤監督同樣熟讀 General Specification 同合約條款，對尺寸保護層一絲不苟，所以承建商尊稱佢哋做「師爺」，口語亦常叫「收貨佬」。',
      dialogue: {
        speaker: '承建商 SE',
        cantonese: '「快撚啲執靚啲鋼筋墊餅呀！十一點約咗 IOW 師爺落嚟收貨，佢眼利過鷹，一彈你張 RISC 成日唔使旨意落石屎！」',
        english: '"Tidy up those rebar spacers quick—we booked the IOW inspector for 11 AM sign-off, don’t let him reject it!"'
      },
      proTip: '千祈唔好當面叫人「收貨佬」（只係背後口語），當面要客氣叫「X Sir」、「X 師兄」或「IOW」。請師爺落場前自己一定要先做一次 Pre-inspection（預檢）！',
      related: ['sau-fo', 'fo-man', 'tit-maa', 'zak-si']
    },
    {
      id: 'on-cyun-lou',
      category: 'people',
      slang: '安全佬 / 安全仔',
      aka: 'RSO · SS · 綠十字 · 平安卡',
      jyutping: 'on1 cyun4 lou2',
      english: 'Safety Officer (RSO) / Safety Supervisor',
      formal: '註冊安全主任 / 安全督導員',
      literal: 'Safety Guy',
      level: 'essential',
      svgKey: 'on_cyun_lou',
      shortHook: '見到佢拎部相機陰陰嘴笑行埋嚟？即刻扣好帽帶同安全帶，唔係即場出停工紙！',
      intro: '負責監督地盤職業安全健康法例合規嘅專業團隊，包括註冊安全主任 (RSO) 同安全督導員 (SS)。主管入職安全簡報（Site Induction）、核對「平安卡」(Green Card)、發放高危工作許可證（PTW）同巡查安全隱患。',
      origin: '全港地盤工友習慣喺職能後面加個「佬」或「仔」字，例如安全佬、畫則佬、計數佬。背後俗稱歸俗稱，當面記得叫「Safety 哥 / X Sir」！',
      dialogue: {
        speaker: '安全主任（RSO）',
        cantonese: '「喂邊個高空兩米唔扣救生繩喺度玩命呀？！咪撚以為我睇唔到，再唔扣好安全帶我即刻出 Stop Work Order 停你全層工！」',
        english: '"Any work above 2m requires a full harness hooked to an independent lifeline—if not, I’m issuing a Stop Work Order right away!"'
      },
      proTip: '唔好將安全部當敵人！香港地盤一旦發生工業意外，工程師同管理層一樣有刑事法律責任。早啲問安全主任攞 Method Statement / Risk Assessment (RA) 意見，幫你避開無數大鑊！',
      related: ['gau-bei-gaa', 'diu-syun', 'wai-jaa']
    },
    {
      id: 'pun-tau',
      category: 'people',
      slang: '判頭 / 大判 / 二判',
      aka: '三判 · 蛇頭 · 承建商',
      jyutping: 'pun3 tau4 / daai6 pun3 / ji6 pun3',
      english: 'Contractor / Main Con / Sub-contractor',
      formal: '承建商 / 分判商',
      literal: 'Contract Head / Big Con / Second Con',
      level: 'essential',
      svgKey: 'pun_tau',
      shortHook: '香港建築業層層分判生態！大判追二判、二判搵蛇頭，邊個走數一眼睇穿！',
      intro: '「大判」(Main Contractor) 直接同業主簽總合約；「二判」(Sub-contractor) 向大判承接專門工種（紮鐵、釘板、機電、幕牆）；再拆落去叫「三判」。「判頭」泛指分判商老闆，「蛇頭」則係專門招集散工班底嘅工頭。',
      origin: '粵語「判」解作承包，「頭」指帶頭老闆。「蛇頭」形象地比喻工頭帶住一條長長嘅工人班底走遍唔同地盤搵食。',
      dialogue: {
        speaker: '大判工程師',
        cantonese: '「頂你個肺釘板二判又話塞車得返五條友開工？即刻打電話叫佢判頭上寫字樓開會，再唔加人我實 Back-charge 扣到佢喊！」',
        english: '"The formwork sub-con is short on manpower this morning—the Site Agent wants their boss in for an urgent recovery meeting!"'
      },
      proTip: '喺大判做工程師，最關鍵係清楚自己合約嘅「分界線 (Interface)」：邊啲料大判包（Free-issue）、邊啲二判包，搞錯咗隨時要俾 Back-charge（扣數）！',
      related: ['lou-zung', 'daai-gai', 'zaap-gung']
    },
    {
      id: 'saam-hong',
      category: 'people',
      slang: '三行佬 / 三行師傅',
      aka: '釘板 · 泥水 · 油漆 · 紮鐵佬',
      jyutping: 'saam1 hong4 si1 fu6',
      english: 'Three-Trades Craftsmen',
      formal: '木工、泥水、油漆三大工種師傅',
      literal: 'Three-Trade Masters',
      level: 'daily',
      svgKey: 'saam_hong',
      shortHook: '木工、泥水、油漆三大手藝王！背後叫三行佬，見面記得口甜舌滑叫聲「師傅／大佬」！',
      intro: '香港建築及裝修行業最經典嘅三大基礎工種：**木工（釘板／斗木）**、**泥水（砌磚／批盪／鋪瓦）**同**油漆（批灰／掃油）**。現代口語有時亦泛指全體前線建築工友。',
      origin: '傳統建築起好結構之後，所有間隔、牆身裝飾都離唔開木、泥、油三大行當，合稱「三行」。佢哋係香港建造業最核心嘅手藝人。',
      dialogue: {
        speaker: '新手工程師（正確示範）',
        cantonese: '「師傅早晨辛苦晒！呢邊平水線已經彈好，有咩圖紙畫到戇鳩唔啱做即管出聲，我即刻幫你搵則師改！」',
        english: '"Thanks, Master! The datum line on this wall is already snapped—could you check if the plaster thickness works out?"'
      },
      proTip: '重要社交貼士：「三行佬 / 紮鐵佬」只係行內俗稱，見到工友當面一定要尊稱「**師傅 (Si1 Fu6)**」或者「**大佬**」！一句禮貌嘅「早晨師傅、辛苦晒」，比十頁合約條文更有用！',
      related: ['fo-man', 'hung-mou-nai', 'muk-fong', 'ping-seoi']
    },
    {
      id: 'zak-si',
      category: 'people',
      slang: '則師 / 大則',
      aka: '畫則佬 · 結構則 · 入則 · AP',
      jyutping: 'zak1 si1 / daai6 zak1',
      english: 'Architect / Authorized Person (AP)',
      formal: '建築師 / 認可人士',
      literal: 'Plan Master',
      level: 'daily',
      svgKey: 'zak_si',
      shortHook: '香港話「則」＝圖紙！畫靚圖兼成日最後一分鐘出 Revision 搞到地盤狂拆嘅「大則」！',
      intro: '指建築師 (Architect) 或香港《建築物條例》下嘅認可人士 (Authorized Person, AP)。「大則」多指主導設計嘅首席建築師事務所；土木／結構工程師則常稱「結構則 / RSE」。遞交圖紙俾屋宇署審批叫「入則」。',
      origin: '清末及舊香港稱建築藍圖同準則為「圖則」（簡稱「則」），負責繪製同核准圖則嘅專業人士自然叫做「則師」，公司叫「則師樓」。',
      dialogue: {
        speaker: '地盤工程師',
        cantonese: '「屌你老味大則尋晚收工前又出 Revision G！個天台機房移大半米，撞撚死我條結構大陣，真係畫圖唔使自己落手起！」',
        english: '"The Architect issued a new revision yesterday enlarging the roof plant room by 500 mm—check with Structural ASAP for beam clashes!"'
      },
      proTip: '收到「則師」新圖（Architectural Drawing）第一件事：一定要同結構圖（Structural）同機電圖（CSD / E&M）疊圖檢查，最易出事係冷氣風槽撞結構大陣（Beam）！',
      related: ['si-je', 'tit-hau', 'jap-zi']
    },
    {
      id: 'daai-gai',
      category: 'people',
      slang: '大計 / 計數佬 / QS',
      aka: '工料測量師 · 度數 · 報價 · VO · 糧期',
      jyutping: 'daai6 gai3 / gai3 sou3 lou2',
      english: 'Quantity Surveyor (QS)',
      formal: '工料測量師',
      literal: 'Big Calculator / Number-Counting Guy',
      level: 'daily',
      svgKey: 'daai_gai_qs',
      shortHook: '地盤「財政司司長」！唔想幫業主白做蝕大本？影齊相搵「大計 (QS)」Claim 足 VO 錢！',
      intro: '負責合約管理、工程量清單（BOQ）計數、每月進度付款估價（Interim Valuation / 糧期）、審核工程變更報價（Variation Order, VO）同計算誤期索償嘅專業測量師。「大計」多指總管級別嘅 Senior QS / Commercial Manager。',
      origin: '粵語「計數」即算賬，成日埋頭計 BOQ 數量同審核分判賬單，自然戲稱「計數佬」，總管合約部嘅高層尊稱「大計」。',
      dialogue: {
        speaker: '工料測量師（QS）',
        cantonese: '「業主口噏噏叫你改大條渠，你冇影相冇簽度數紙我就點撚樣幫你 Claim VO 呀？！快啲補返張 SI 同相片過嚟啦！」',
        english: '"Upsizing that underground drain is a Variation Order—make sure you take photos and get signed site measurement sheets so we can actually claim it!"'
      },
      proTip: '做地盤工程師最容易蝕底係「幫業主改咗嘢但冇留 Site Record」！每次改動一定要寫好 Site Instruction (SI) / RFI 同影相記錄，送俾 QS 師兄 Claim VO，老總一定錫晒你！',
      related: ['pun-tau', 'lou-zung', 'sik-sei-maau']
    },
    {
      id: 'zaap-gung',
      category: 'people',
      slang: '雜工 / 炒散',
      aka: '執場 · 清泥頭 · 日薪散工',
      jyutping: 'zaap6 gung1 / caau2 saan2',
      english: 'General Labourer & Casual Day-Hire Worker',
      formal: '雜工 / 散工',
      literal: 'Misc Worker / Stir-Fry Casual',
      level: 'daily',
      svgKey: 'zaap_gung',
      shortHook: '冇佢哋個地盤三日變堆填區！清積水防食環署開罰單全靠雜工兄弟頂住！',
      intro: '「雜工」負責地盤環境清潔（Housekeeping）、搬運物料、清理積水（防登革熱蚊患！）、協助各大工種執拾現場。「炒散」指唔係長駐單一地盤、按日薪受聘到唔同地盤幫手頂檔嘅靈活工友。',
      origin: '工作包羅萬有冇固定單一工種叫「雜工」；「炒散」源於香港酒樓飲食業及地盤搵日薪散工嘅生動叫法（逐單逐日接，似快炒一樣靈活）。',
      dialogue: {
        speaker: '管工',
        cantonese: '「仆街聽朝勞工處加食環署一齊突擊巡場！即刻調兩個雜工兄弟抽乾 B 座啲積水執靚個場，唔係一隻蚊仔罰幾萬呀！」',
        english: '"Labour Dept and the Client are inspecting tomorrow—send two general labourers to Block B to pump out stagnant water and tidy up the debris!"'
      },
      proTip: '地盤衛生（Housekeeping）同積水清理（食環署查蚊患會發告票罰款！）好靠雜工兄弟！對佢哋保持尊重同合理安排搬運工具（斗車），關鍵時刻佢哋幫你慳返無數時間。',
      related: ['pun-tau', 'on-cyun-lou', 'nai-tau']
    },

    // ==================== 3. EQUIPMENT & PRODUCTS (11) ====================
    {
      id: 'tin-ping',
      category: 'equipment',
      slang: '天秤',
      aka: '行秤 · 秤手 · 頂秤',
      jyutping: 'tin1 ping3',
      english: 'Tower Crane',
      formal: '塔式起重機',
      literal: 'Sky Balance Scale',
      level: 'essential',
      imageKey: 'tin_ping_crane',
      shortHook: '企喺半空嘅黃色巨人，全地盤最搶手嘅大佬！唔提早 Book 秤，成車鋼筋塞死大閘！',
      intro: '高樓地盤不可或缺嘅巨型垂直與水平吊運機械，由塔身（Mast）、駕駛室、長吊臂（Jib）同後方配重塊（Counterweight）組成。操控員叫「秤手 (Crane Operator)」，起高樓時加高塔身叫「頂秤 (Jacking up)」。',
      origin: '遠望塔式起重機，高聳入雲嘅塔身上面橫架住一條左右平衡嘅長臂，一邊吊重物、一邊掛住石屎配重，活脫脫就係一把掛喺天上嘅中國傳統「天平秤」！',
      dialogue: {
        speaker: '總科文',
        cantonese: '「喂秤手大佬！兩架鋼筋車塞爆大閘喇，快啲幫手起埋嗰兩紮鐵先，後面架石屎車響晒咹屌緊鬼喇！」',
        english: '"Two rebar trucks arrive at 2 PM—reserve a tower crane slot with the operator to unload for the steel fixers!"'
      },
      proTip: '天秤係全地盤最搶手嘅「樽頸資源」！打風（3號/8號波）前必須檢查天秤係咪已經轉做 Free-slewing（隨風擺動模式）並收起所有吊勾雜物！',
      related: ['wai-jaa', 'diu-gai-ce', 'fo-man']
    },
    {
      id: 'gai-tau',
      category: 'equipment',
      slang: '雞頭 / 炮機',
      aka: '雞頭車 · 風炮 · 挖泥機',
      jyutping: 'gai1 tau4 / paau3 gei1',
      english: 'Excavator & Hydraulic Breaker',
      formal: '挖掘機 / 液壓破碎錘',
      literal: 'Chicken Head / Cannon Machine',
      level: 'essential',
      imageKey: 'gai_tau_excavator',
      shortHook: '掘泥似雞啄米叫「雞頭」，換頭打石響過雷公叫「炮機」！夜晚七點後開即刻俾差佬拉！',
      intro: '「雞頭」即履帶或輪式挖掘機 (Excavator / Backhoe)，專門掘泥、開溝渠同平整地盤。當佢將前面個挖斗（Bucket）換成液壓衝擊錘用來鑿碎花崗岩或舊石屎時，就叫做「炮機」(Hydraulic Breaker)，而工人手持氣動鑿石機叫「風炮」。',
      origin: '挖掘機條曲折長臂連住前面個鐵斗，掘泥時一起一落啄入泥土，形態極似一隻伸長頸啄米嘅「雞頭」！換上破碎錘後「噠噠噠」巨響好似開大炮，於是叫「炮機」。',
      dialogue: {
        speaker: '地盤管工',
        cantonese: '「屌！下面掘到成塊花崗岩硬過我條命，雞頭斗挖到崩晒牙都唔郁，聽日即刻叫部 200 炮機落嚟打爆佢！」',
        english: '"We hit solid granite down there—the excavator bucket can’t budge it. Bring in a 20-ton hydraulic breaker tomorrow!"'
      },
      proTip: '喺香港市區用「炮機」或「風炮」噪音極大！受《噪音管制條例》規管，平日晚上 7 點至朝早 7 點以及星期日公眾假期冇 CNP（建築噪音許可證）嚴禁操作！',
      related: ['nai-tau', 'core-lung', 'gong-baan-zong']
    },
    {
      id: 'diu-gai-ce',
      category: 'equipment',
      slang: '吊雞車',
      aka: '雞車 · HIAB · 唧腳',
      jyutping: 'diu3 gai1 ce1',
      english: 'Crane Lorry / HIAB Truck',
      formal: '隨車吊機貨車',
      literal: 'Hanging Chicken Truck',
      level: 'essential',
      imageKey: 'diu_gai_ce_crane',
      shortHook: '自帶吊臂嘅香港萬能貨車！落唧腳千祈咪壓落沙井蓋，壓爆咗架車即刻反肚！',
      intro: '車斗後方或車頭背後裝有摺疊式液壓吊臂（俗稱 HIAB）嘅中型／重型貨車，可以自己運料兼自己起卸，無需額外租流動吊車，非常適合香港狹窄街道同土木路政工程。',
      origin: '延續香港將吊運機械臂形容為「雞頸／雞頭」嘅傳統，加埋「吊」字，就變成「吊雞車」。起吊前伸出車側支撐腳穩住車身叫「落唧腳 (Deploying outriggers)」。',
      dialogue: {
        speaker: '安全主任（Safety Officer）',
        cantonese: '「咪撚就咁落唧腳壓喺個空心沙井蓋上面呀戇鳩！成架吊雞車反撚咗落街上電視你就威晒喇，即刻墊厚鋼板先准起吊！」',
        english: '"Place thick spreader plates under the crane lorry’s outriggers and barricade the lifting zone before hoisting!"'
      },
      proTip: '土木新手最常忽略：**吊雞車唧腳絕對唔可以壓喺地下空心沙井、電纜槽或軟泥邊緣！** 起吊前一定要睇清楚地下管線圖同墊好鋼板分散承重！',
      related: ['tin-ping', 'wai-jaa', 'seoi-maa', 'saa-zeng']
    },
    {
      id: 'gau-bei-gaa',
      category: 'equipment',
      slang: '狗臂架',
      aka: '搭棚 · 竹棚 · 飛棚',
      jyutping: 'gau2 bei3 gaa3',
      english: 'Truss-out Scaffolding Bracket',
      formal: '懸空式竹棚金屬托架',
      literal: 'Dog Arm / Dog Leg Bracket',
      level: 'essential',
      imageKey: 'gau_bei_gaa_bracket',
      shortHook: '香港世界級奇觀「飛棚」嘅命根！打拉爆千祈咪打落空心磚，唔係成個棚飛落街！',
      intro: '一個呈三角形嘅金屬鋼架，用拉爆螺絲緊固喺大廈外牆結構混凝土上，用來凌空承托竹棚（「飛棚 / 懸空棚」），常用於冷氣維修、外牆滲水執漏或渠管更換工程。',
      origin: '三角形金屬架由牆身斜撐出去嘅幾何線條，形狀極似一隻狗曲起嘅前臂／後腿（「狗臂」），連勞工處安全指引都正式寫明「俗稱狗臂架」！',
      dialogue: {
        speaker: '搭棚師傅',
        cantonese: '「每個狗臂架一定要打足三粒拉爆落實心石屎牆！咪撚偷雞打落層批盪度呀，幾條友企上去冧棚真係仆街呀！」',
        english: '"Every truss-out bracket must be anchored with three expansion bolts into solid structural concrete—never hollow bricks or plaster!"'
      },
      proTip: '飛棚安全係香港重中之重！除咗檢查拉爆有冇做拉力測試（Pull-out test），棚架完工後必須由合資格人士簽發 Form 5 棚紙掛喺顯眼位置先准工人上去！',
      related: ['laai-baau', 'diu-syun', 'on-cyun-lou']
    },
    {
      id: 'seoi-maa',
      category: 'equipment',
      slang: '水馬',
      aka: '紅白水馬 · TTA · 路障',
      jyutping: 'seoi2 maa5',
      english: 'Water-Filled Road Barrier',
      formal: '充水式塑料護欄',
      literal: 'Water Horse',
      level: 'essential',
      imageKey: 'seoi_maa_barrier',
      shortHook: '馬路改道紅白拍檔！唔記得注水一陣大風吹到成條街亂飛，運輸署即刻發信鬧爆！',
      intro: '紅白相間、中空可注水嘅高密度聚乙烯 (HDPE) 路障，兩端可以扣連成連續防線，廣泛用於道路挖掘（Roadworks）、臨時交通安排（TTA）同地盤出入口分流。',
      origin: '原本馬路臨時圍欄（類似古時防禦木馬「拒馬」）叫「鐵馬」，後來改用塑膠殼並注滿水增加重量防吹翻防撞，於是順理成章叫做「水馬」！',
      dialogue: {
        speaker: '路政工程師',
        cantonese: '「邊個醒目仔擺晒廿個空心水馬出馬路唔撚注水呀？！一陣大車經過吹到成條街都係，即刻拎喉注滿水兼開閃燈呀！」',
        english: '"We’re closing the slow lane for TTA tonight—line up alternating red-and-white water barriers, fill them with water, and fit flashing beacons!"'
      },
      proTip: '做香港土木路政（Highway / Drainage）項目，TTA 檢查最常被警務處／運輸署捉錯處嘅就係「空心水馬唔記得注水」或者冇扣實連接插銷！',
      related: ['diu-gai-ce', 'saa-zeng', 'jap-zi']
    },
    {
      id: 'laai-baau',
      category: 'equipment',
      slang: '拉爆',
      aka: '拉爆螺絲 · 化學螺絲 · Hilti',
      jyutping: 'laai1 baau3',
      english: 'Expansion Anchor Bolt',
      formal: '膨脹螺栓 / 錨栓',
      literal: 'Pull-Explode Bolt',
      level: 'essential',
      imageKey: 'laai_baau_anchor',
      shortHook: '擰緊螺母喺石屎窿入面撐開「爆」實咬死！鑽完窿唔吹灰就打拉爆？一拉即刻甩出嚟！',
      intro: '用嚟將鋼架、冷氣機架、狗臂架、欄杆或喉碼固定喺硬化混凝土牆／樓板上嘅重型錨固螺栓。鑽孔插入後擰緊螺母，尾端錐體被「拉」出，令金屬膨脹套管向外撐開死死咬緊混凝土。',
      origin: '完全係力學原理嘅直白描述：「一擰螺母就向後**拉**，令套管喺石屎窿入面撐開**爆**大」，牢牢迫實唔會鬆脫，所以全港師傅叫佢「拉爆」！',
      dialogue: {
        speaker: '機電師傅',
        cantonese: '「屌！條冷氣大風槽幾百磅重，你鑽完窿連石屎灰都唔吹就打拉爆？即刻吹乾淨窿轉用化學螺絲，跌落嚟砸扁人點算呀！」',
        english: '"This main duct assembly is heavy—if M12 stainless expansion bolts aren’t enough, switch to chemical anchors to be safe!"'
      },
      proTip: '打拉爆兩大關鍵：**鑽窿深度夠唔夠**同**有冇吹乾淨窿入面啲石屎灰**！結構柱或樓板邊緣（Edge distance 太細）打拉爆容易迫裂石屎，受力件要核對 Anchor Calculation 同扭矩（Torque）！',
      related: ['gau-bei-gaa', 'tit-hau', 'gaa-saang']
    },
    {
      id: 'zan-bat',
      category: 'equipment',
      slang: '震筆 / 震機',
      aka: '石屎震棒 · 落石屎',
      jyutping: 'zan3 bat1 / zan3 gei1',
      english: 'Concrete Poker Vibrator',
      formal: '插入式混凝土振動棒',
      literal: 'Vibrating Pen',
      level: 'daily',
      svgKey: 'zan_bat',
      shortHook: '落石屎防「蜂巢」嘅唯一救星！永遠要放多一支 Backup 喺場邊，壞機即刻變災難！',
      intro: '一條連接電動或氣動馬達嘅長軟管金屬振動棒，落石屎時直接垂直插入濕混凝土內高頻振動，令水泥漿流滿鋼筋罅隙並排出空氣泡，提升混凝土密實度同強度。',
      origin: '金屬振動頭呈細長圓柱形，連住條軟管插落石屎度好似一支巨型震動緊嘅「筆」，因此地盤俗稱「震筆」或「震機」。',
      dialogue: {
        speaker: '科文',
        cantonese: '「仆街支震筆震到一半冒煙壞撚咗呀？快啲拎支士啤 Backup 震筆過嚟頂上！再唔震陣間拆板成條柱蜂巢露晒鐵就大鑊！」',
        english: '"The column base rebar is super congested—use a slim-head poker vibrator carefully, and don’t hold it right against the formwork!"'
      },
      proTip: '落石屎永遠準備多一支 **Backup 震筆** 喺場邊！垂直快插慢拔、見到表面泛漿冇大氣泡就夠，震太耐反而會令石仔沉底（Segregation 離析）！',
      related: ['sek-si', 'fung-caau', 'baau-baan']
    },
    {
      id: 'gaa-saang',
      category: 'equipment',
      slang: '架生 / 士巴拿',
      aka: '搵食架生 · 士啤 · 紅白藍',
      jyutping: 'gaa3 saang1 / si6 baa1 naa2',
      english: 'Tools / Gear & Spanner',
      formal: '工具 / 扳手',
      literal: 'Livelihood Gear / Phonetic "Spanner"',
      level: 'daily',
      svgKey: 'gaa_saang',
      shortHook: '出地盤兩手空空似去行商場？帶齊你啲搵食「架生」（拉尺電筒粉筆）先唔會俾人笑！',
      intro: '「架生」泛指任何行頭嘅全套工具裝備（由師傅工具袋到工程師嘅拉尺、激光測距儀、相機）；「士巴拿」則係扳手 (Spanner / Wrench) 嘅音譯。順帶一提，備用零件叫「士啤 (Spare)」。',
      origin: '「架生」源自古粵語「家生／家什」（謀生器具）；「士巴拿」則係港式英文音譯，同「威也 (Wire)」、「科文 (Foreman)」、「士啤 (Spare)」並列地盤外來詞四天王！',
      dialogue: {
        speaker: '師兄（Senior Engineer）',
        cantonese: '「阿仔你落場收貨兩手空空連拉尺電筒啲架生都唔撚帶，諗住用對眼度保護層呀？快啲返寫字樓拎齊架生先出嚟！」',
        english: '"Bring all your gear when heading out for inspection—tape measure, torch, chalk, and phone for photos!"'
      },
      proTip: '啱啱入行 AE 隨身必備「四寶架生」：5米鋼拉尺、強光小電筒、油性粗頭馬克筆（或粉筆）、防水 Clipboard，帶齊出去專業度即刻 +100！',
      related: ['mak-dau', 'laai-baau', 'fo-man']
    },
    {
      id: 'mak-dau',
      category: 'equipment',
      slang: '墨斗 / 平水尺',
      aka: '彈墨 · 紅外線平水機 · 放線',
      jyutping: 'mak6 dau2 / ping4 seoi2 cek3',
      english: 'Chalk Line Reel & Spirit Level',
      formal: '墨斗 / 水平尺 / 雷射平水機',
      literal: 'Ink Dipper / Level-Water Ruler',
      level: 'daily',
      svgKey: 'mak_dau',
      shortHook: '魯班傳落嚟兩千年神器「墨斗」！「啪」一聲彈出基準線，彈錯線全層牆一齊歪！',
      intro: '「墨斗」入面裝滿沾墨或藍色色粉嘅綿線捲軸，兩個人拉緊兩端喺中間輕輕一扯「啪！」一聲就彈出筆直施工基準線（放線／彈墨）。「平水尺」係帶氣泡管嘅鋁合金水平尺，現代亦廣泛配合「紅外線／綠光平水機」(Rotary Laser Level)。',
      origin: '古時木匠用木雕斗形墨壺儲墨，流傳至今雖變咗塑膠捲線盒，名字仍然保留「墨斗」呢個極具工藝美感嘅稱呼。',
      dialogue: {
        speaker: '釘板師傅',
        cantonese: '「拎個墨斗過嚟彈返條走廊中心線！彈完記住用粗筆寫清楚係牆面定 Offset 線，上次個懵撚睇錯線砌歪晒成排房門呀！」',
        english: '"Bring the chalk line over to snap the corridor wall line, then check plumbness with a spirit level!"'
      },
      proTip: '放線彈墨完記得即刻用油性筆畫個小箭咀註明「牆身完成面」定「結構批盪前軸線（Offset 200mm）」，避免下一個工種睇錯線砌歪成幅牆！',
      related: ['ping-seoi', 'gaa-saang', 'zak-si']
    },
    {
      id: 'diu-syun',
      category: 'equipment',
      slang: '吊船 / 剪刀車',
      aka: '蜘蛛車 · 升降台 · MEWP',
      jyutping: 'diu3 syun4 / zin2 dou1 ce1',
      english: 'Gondola & Scissor Lift (MEWP)',
      formal: '懸吊式工作台 / 剪叉式高空作業車',
      literal: 'Hanging Boat / Scissor Car',
      level: 'daily',
      svgKey: 'diu_syun',
      shortHook: '外牆靠「吊船」，高樓底靠「剪刀車」！吹強風仲死要開吊船？勞工處即刻搵你傾計！',
      intro: '「吊船」係靠天台鋼架同威也鋼纜懸掛喺大廈外牆升降嘅電動吊籃（Suspended Working Platform），常用於幕牆安裝、外牆執漏同洗玻璃；「剪刀車」係底部呈交叉 X 形剪刀式液壓升降台（Scissor Lift），室內裝修同機電排喉必備。',
      origin: '掛喺半空嘅長方形吊籃好似一隻凌空小船所以叫「吊船」；底盤金屬支撐臂伸展開合似鉸剪，故稱「剪刀車」；另外四隻腳張開嘅越野高空台叫「蜘蛛車」。',
      dialogue: {
        speaker: '幕牆工程師',
        cantonese: '「風速錶響晒警號喇！外牆三隻吊船即刻落返地面鎖死佢，咪撚同個天鬥命硬呀，安全佬見到即刻停晒全場工！」',
        english: '"Strong winds today—lower and lock down all three gondolas to ground level, and check every operator’s gondola licence!"'
      },
      proTip: '香港對「吊船」同「剪刀車 (MEWP)」監管極嚴：操作員必須持有效專項訓練證書、每日開工前填妥檢查表，吊船風速超標或黃紅黑雨嚴禁開工！',
      related: ['gau-bei-gaa', 'wai-jaa', 'on-cyun-lou']
    },
    {
      id: 'tit-hau',
      category: 'equipment',
      slang: '鐵喉 / 膠喉 / 燈喉',
      aka: '水喉 · 喉碼 · 線槽 · CSD',
      jyutping: 'tit3 hau4 / gaau1 hau4 / dang1 hau4',
      english: 'GI Conduit, PVC Pipe & Pipe Clamps',
      formal: '鍍鋅鋼管 / 膠管 / 電線套管',
      literal: 'Iron Throat / Plastic Throat / Lamp Throat',
      level: 'daily',
      svgKey: 'tit_hau',
      shortHook: '香港話所有管都叫「喉」！落石屎唔幫機電預埋暗藏燈喉？日後 Core 窿 Core 到手軟！',
      intro: '「鐵喉」(GI Conduit / Galvanized Iron Pipe) 用於消防花灑、食水或堅固電線保護；「膠喉」(uPVC Pipe) 多用於排水渠同暗藏電線管；「燈喉」專指穿電線用嘅導管（Conduit）；固定喉管落牆身天花嘅金屬扣叫「喉碼」(Pipe clamp / Saddle)。',
      origin: '廣東話形容中空管道好似人嘅「喉嚨」一樣輸送水電氣，於是水喉、煤氣喉、燈喉全部用「喉」字。',
      dialogue: {
        speaker: '機電協調工程師（BSE）',
        cantonese: '「喂電工師傅！聽日落樓板石屎喇，你仲唔快手放晒啲暗藏燈喉同喉碼，落完石屎先話漏喉我真係唔撚幫你 Core 窿呀！」',
        english: '"Make sure the electricians lay all concealed conduits and wall sleeves before the slab pour—otherwise we’ll have to core-drill later!"'
      },
      proTip: '做土木／建築 SE 一定要幫機電（E&M）核對 **Builders’ Work (BW) 圖**！落石屎前預埋好過牆套筒同預留窿（Box-out），省卻日後狂鑽 Core 窿嘅麻煩同額外錢！',
      related: ['core-lung', 'laai-baau', 'zak-si']
    },

    // ==================== 4. GEOTECH, PILING & CIVIL WORKS (6 NEW!) ====================
    {
      id: 'daa-zong',
      category: 'civil',
      slang: '打樁 / 鑽樁 / 斬樁頭',
      aka: '大口徑樁 · 撞擊樁 · 樁帽 · Pile Cap',
      jyutping: 'daa2 zong1 / zyun3 zong1',
      english: 'Piling, Bored Pile & Pile Head Trimming',
      formal: '打樁 / 大口徑鑽孔灌注樁 / 破樁頭',
      literal: 'Hitting Stakes / Drilling Stakes / Beheading Stakes',
      level: 'essential',
      svgKey: 'daa_zong',
      shortHook: '香港摩天大廈企得穩全靠深插花崗岩嘅大口徑樁！驗唔掂樁底，屋宇署即刻叫你重鑽！',
      intro: '香港市區土層深厚、高樓林立，常用「大口徑鑽樁」(Large Diameter Bored Pile，直徑可達 2.5–3m) 或「H 型鋼樁」(Driven Steel H-Pile) 將荷載傳落深層堅硬花崗岩（Rock Socket）。灌好混凝土後鑿除頂部劣質浮漿段、露出鋼筋接駁樁帽（Pile Cap）嘅工序叫「斬樁頭」。',
      origin: '古時建屋打木樁入泥叫「打樁」，現代雖多用靜音鑽挖機「鑽樁 / 磨樁」，行內仍統稱地基工程為「打樁」，而切去多餘樁頂就像「斬頭」一樣所以叫「斬樁頭」。',
      dialogue: {
        speaker: '岩土工程師（Geotech RE）',
        cantonese: '「B3 號大口徑樁終於鑽到 Grade III 硬花崗岩！聽朝約晒 RGE 驗樁底同抽 Core，一合格即刻落水底石屎唔好拖呀！」',
        english: '"Bored Pile B3 has reached Grade III granite—once we inspect the founding level tomorrow morning, we’ll clear it for tremie concreting!"'
      },
      proTip: '做香港地基（Foundation）地盤必知：**屋宇署 (BD) 對樁基驗收極嚴**！每支大口徑樁都要做樁底預鑽孔確認岩石等級，仲要保留完整 Rock Core Boxes 影相編號俾 RSE/RGE 簽核！',
      related: ['gong-baan-zong', 'd-wall', 'lo-si-tit', 'sau-fo']
    },
    {
      id: 'gong-baan-zong',
      category: 'civil',
      slang: '鋼板樁 / ELS',
      aka: '鐵板 · 工字鐵 · 橫撐 Strut · 圍檁 Waling',
      jyutping: 'gong3 baan2 zong1',
      english: 'Sheet Pile & Excavation Lateral Support (ELS)',
      formal: '鋼板樁 / 挖掘及側向承托系統',
      literal: 'Steel Board Stake',
      level: 'essential',
      svgKey: 'gong_baan_zong',
      shortHook: '土木面試＋地盤頭號必考大魔王 ELS！敢偷雞超挖唔裝橫撐？隔離條馬路即刻沉俾你睇！',
      intro: '掘深坑或建地庫時，先沿四周打入互相扣鎖嘅「鋼板樁」(Sheet Pile) 或工字鐵管樁（Pipe Pile / Soldier Pile），再隨開挖深度逐層加裝鋼結構水平「橫撐」(Strut) 同「圍檁」(Waling) 頂住四周泥土水壓，防止基坑坍塌及鄰近大廈馬路沉降。',
      origin: '一塊塊波浪形帶鎖口嘅鋼板打入泥土圍成擋土牆，直白叫「鋼板樁」或簡稱「打鐵板」；而全套支護系統喺香港法例同圖紙一律簡稱「ELS」。',
      dialogue: {
        speaker: '土木地盤工程師',
        cantonese: '「咪撚再挖深多半寸呀雞頭手！第一層泥挖到晒深度即刻停機，燒焊裝好 S1 鋼橫撐做埋 Pre-loading 先准再挖，超挖冧坑就全港頭條！」',
        english: '"We’ve reached the first excavation stage—weld and pre-load the S1 steel struts before digging a single inch deeper; strictly NO over-excavation!"'
      },
      proTip: 'ELS 工程每日必睇 **監測數據 (Monitoring)**：沉降點（Settlement marker）、測斜管（Inclinometer）同地下水位井（Standpipe）有冇超 Alert / Action / Alarm (AAA) 警戒值！',
      related: ['d-wall', 'daa-zong', 'gai-tau', 'nai-tau']
    },
    {
      id: 'nai-deng',
      category: 'civil',
      slang: '泥釘 / 噴漿',
      aka: '斜坡鞏固 · 泥釘頭 · GEO · 綠化網',
      jyutping: 'nai4 deng1 / pan3 zoeng1',
      english: 'Soil Nail & Shotcrete (Slope Stabilization)',
      formal: '泥釘 / 噴射混凝土斜坡鞏固',
      literal: 'Mud Nail / Spraying Slurry',
      level: 'essential',
      svgKey: 'nai_deng',
      shortHook: '行山見到斜坡一格格石屎方塊就係「泥釘頭」！千祈咪偷短支釘，GEO 儀器一測即刻穿煲！',
      intro: '香港土力工程處 (GEO) 推廣至世界聞名嘅斜坡加固技術：用鑽機向斜坡深處鑽孔（穿過潛在滑動面），插入高拉力防鏽鋼筋（泥釘）並高壓灌水泥漿（Grouting），表面再加裝石屎「泥釘頭」(Soil nail head) 同防沖刷綠化網或「噴漿」(Shotcrete) 穩固整座山坡。',
      origin: '就好似用十幾米長嘅巨型鋼筋「釘」把鬆散泥土層牢牢「釘」入穩固坡體深處，香港工程界直接叫佢「泥釘」。',
      dialogue: {
        speaker: '斜坡工程管工',
        cantonese: '「A 排五支泥釘灌漿夠七日喇，聽朝做拉拔測試！記住水灰比同防鏽套管要跟足，邊個敢偷短支釘 GEO 一驗即刻釘牌呀！」',
        english: '"The five Row-A soil nails have cured 7 days after grouting—we can run the Pull-out Test tomorrow morning, then cast the nail heads!"'
      },
      proTip: '斜坡泥釘工程要特別留意：**灌漿水灰比 (W/C ratio)**、**防鏽熱浸鍍鋅／波紋套管保護 (Corrosion protection)**，同埋抽樣做 Non-destructive testing（如 TDR 長度測試）核實有冇「偷短支釘」！',
      related: ['saa-zeng', 'sau-fo', 'laai-baau']
    },
    {
      id: 'd-wall',
      category: 'civil',
      slang: '連續牆 / D-Wall',
      aka: '隔水牆 · 導牆 · 泥漿槽 · 抓斗',
      jyutping: 'lin4 zuk6 coeng4 / gaak3 seoi2 coeng4',
      english: 'Diaphragm Wall',
      formal: '地下連續牆',
      literal: 'Continuous Wall / Water-Blocking Wall',
      level: 'daily',
      svgKey: 'd_wall',
      shortHook: '港鐵站同超深地庫擋住維港海水靠晒佢！接駁位漏水滲泥，成個地庫即刻變泳池！',
      intro: '先喺地面起「導牆」(Guide Wall)，再用大型抓斗（Grab）或雙輪銑槽機（Trench Cutter）一邊挖深槽一邊注入膨潤土泥漿（Bentonite Slurry）護壁防塌，跟住吊入巨型鋼筋籠灌注水底混凝土，一幅接一幅組成既擋土又防水嘅永久性深層地下牆（厚度常達 0.8–1.5m）。',
      origin: '由多幅地下鋼筋混凝土槽段首尾相接連成一道滴水不漏嘅地下圍牆，故稱「連續牆」或「隔水牆」，地盤口語最常直接講英文「D-Wall」。',
      dialogue: {
        speaker: '地基工程師',
        cantonese: '「呢幅 D-Wall 成 45 米深，清底沉渣唔清乾淨兼泥漿比重唔啱就落鋼筋籠？日後開挖漏水漏泥執漏執到你傻呀！」',
        english: '"This D-Wall panel is 45m deep—check the bentonite slurry density and trench base sediment before lowering the rebar cage!"'
      },
      proTip: 'D-Wall 最怕兩件事：槽段接駁位（Joint）止水帶唔齊日後開挖「漏水滲泥」，或者清底唔乾淨影響樁牆承載力。驗泥漿試樣（Sand content / Marsh funnel viscosity）千祈唔好偷懶！',
      related: ['gong-baan-zong', 'daa-zong', 'sek-si']
    },
    {
      id: 'si-seoi',
      category: 'civil',
      slang: '試水 / 谷磅 / 影 CCTV',
      aka: '蓄水測試 · 試水壓 · 閉路電視驗渠',
      jyutping: 'si3 seoi2 / guk1 bong6',
      english: 'Ponding Test, Pressure Test & Drainage CCTV',
      formal: '蓄水測試 / 管道試壓 / 渠務鏡頭檢測',
      literal: 'Testing Water / Pumping Pounds',
      level: 'essential',
      svgKey: 'si_seoi',
      shortHook: '驗收三寶：防水要「試水」、水喉要「谷磅」、地底渠要「影 CCTV」！少一樣都唔收貨！',
      intro: '土木與樓宇三大必備功能測試：**「試水」**(Water Ponding Test) 係將廁所、露台或天台防水層浸滿水 24–48 小時睇樓下天花有冇滲漏；**「谷磅」**(Hydrostatic Pressure Test) 係向食水／消防喉打入 1.5 倍工作水壓睇錶針有冇跌壓；**「影 CCTV」**係放遙控鏡頭車入地底雨水／污水渠拍攝檢查有冇駁錯渠或裂痕。',
      origin: '香港壓力錶傳統常用英制「磅 (psi)」做單位，用泵將喉管水壓推高就形象化叫「谷磅」；浸水測試防水簡稱「試水」。',
      dialogue: {
        speaker: '駐地盤監工（WS）',
        cantonese: '「天台防水試水浸足 48 個鐘冇跌水位過關！而家去泵房睇消防喉谷磅，壓力錶冇校準證書我一票都唔會簽呀！」',
        english: '"The roof waterproofing passed its 48-hour ponding test with zero water drop—now let’s head to the plant room to witness the fire pipe pressure test!"'
      },
      proTip: '去見證「谷磅」一定要檢查壓力錶有冇有效校準證書（Calibration Cert），同埋親眼睇實開始同結束時間嘅錶針讀數影低合照，寫明日期地點！',
      related: ['saa-zeng', 'sau-fo', 'zap-lau', 'tit-hau']
    },
    {
      id: 'core-lung',
      category: 'civil',
      slang: 'Core 窿 / 鑿石屎',
      aka: '鑽芯 · 風炮 · 掃描鋼筋 · 打鑿',
      jyutping: 'core lung1 / zok6 sek6 si2',
      english: 'Concrete Core Drilling & Hacking',
      formal: '混凝土鑽芯開孔 / 鑿除混凝土',
      literal: 'Core-Hole / Chiselling Concrete',
      level: 'essential',
      svgKey: 'core_lung',
      shortHook: '香港工程界最強中英夾雜動詞「Core 窿」！但亂咁 Core 隨時鑽斷主筋大件事！',
      intro: '「Core 窿」係用金剛石圓筒鑽機喺已硬化嘅結構樓板、牆身或陣鑽出圓柱形孔洞（用嚟穿過日後新增嘅水電喉管，或者抽石屎芯做抗壓測試 Core Test）。「鑿石屎」則係用電動／氣動風炮鑿走多餘或爆裂石屎。',
      origin: '英文 Core Drilling（鑽芯）加上廣東話「窿」（洞），濃縮成兩字金句「Core 窿」，全香港由老總到學徒百分百咁講！',
      dialogue: {
        speaker: '結構工程師（SE）',
        cantonese: '「咪撚亂嚟呀師傅！塊結構陣唔可以隨便 Core 窿，鑽斷主筋成棟樓出事大家一齊食死貓！一定要先掃描鋼筋位同攞結構書面批核！」',
        english: '"You cannot just core-drill a structural beam! Scan the rebar positions first and get written approval from the Structural Engineer before drilling!"'
      },
      proTip: '記住兩大鐵律：**① 絕對唔可以未經批核喺結構主陣／剪力牆亂 Core 窿**（鑽斷主筋或預應力鋼絞線 PT Tendon 可致災難！）；**② 鑽窿前一定要查清楚樓下有冇圍封禁區**，避免重達十幾公斤嘅圓柱石屎芯跌落樓砸傷人！',
      related: ['tit-hau', 'gai-tau', 'sek-si', 'on-cyun-lou']
    },

    // ==================== 5. SITE LINGO & ACTIONS (9) ====================
    {
      id: 'ping-seoi',
      category: 'lingo',
      slang: '平水 / 彈墨',
      aka: '一米平水 · 企水 · 放線',
      jyutping: 'ping4 seoi2 / daan6 mak6',
      english: 'Datum Level & Snapping Chalk Line',
      formal: '水平基準線 / 放樣彈線',
      literal: 'Level Water & Flicking Ink',
      level: 'essential',
      imageKey: 'ping_seoi_level',
      shortHook: '柱身條「一米平水」係全層樓嘅聖線！邊個油漆佬敢油蓋咗佢，全層工友即刻圍屌！',
      intro: '「平水」即水平基準高度 (Datum / Level)，香港樓宇施工最常見喺每條柱身彈出一條「**一米平水 (1m FFL)**」基準線（即完成地台面以上 1,000 mm），所有門框、電掣盒、批盪、假天花高度都以佢做唯一參考！「彈墨」即用墨斗彈出筆直參考線，「企水」指垂直度 (Plumb)。',
      origin: '古代未有雷射平水機時，師傅用透明膠喉裝水，靠連通器原理「兩邊水面一定水平」對齊高度，所以叫「平水」！',
      dialogue: {
        speaker: '測量員（Surveyor）',
        cantonese: '「屌邊個油漆佬咁撚醒目將柱身條『一米平水』墨線油返白色遮撚咗呀？！全層門框電掣點對高度呀，即刻叫測量佬彈過啦！」',
        english: '"The 1m FFL datum and grid lines are snapped on all four corner columns—tell formwork and E&M to work off them!"'
      },
      proTip: '睇到柱身有個倒三角形標記 `▽ 1.00m FFL`，千萬唔好隨便油漆遮住或刮花佢！佢係全層所有工種共用嘅「聖線」！',
      related: ['mak-dau', 'zak-si', 'sau-fo']
    },
    {
      id: 'fung-caau',
      category: 'lingo',
      slang: '蜂巢',
      aka: '露筋 · 狗牙 · 石屎缺陷',
      jyutping: 'fung1 caau4',
      english: 'Concrete Honeycombing',
      formal: '混凝土蜂窩缺陷',
      literal: 'Beehive / Honeycomb',
      level: 'essential',
      imageKey: 'fung_caau_honeycomb',
      shortHook: '拆開模板見到一窿窿露晒石仔？恭喜你遇上土木人最驚嘅「蜂巢」！',
      intro: '落石屎時如果震搗不足、鋼筋過密阻礙石漿流動、或者模板漏漿，拆板後混凝土表面會出現粗糙孔洞、石仔外露甚至見到鋼筋，嚴重影響結構強度同防鏽耐久性。',
      origin: '混凝土表面密密麻麻嘅空洞同石礫，睇落去同蜜蜂巢穴一模一樣，英文同樣叫「Honeycombing」，中英文神同步！',
      dialogue: {
        speaker: '駐地盤工程師（RE）',
        cantonese: '「頂你個肺！呢條柱拆板後成大片蜂巢露埋鐵！咪撚偷雞批英泥遮住呀，即刻圍封提交修補方案（Method Statement）先！」',
        english: '"This column has severe honeycombing with exposed rebar! Freeze—do NOT secretly patch it with mortar; submit a repair method statement first!"'
      },
      proTip: '新人鐵律：**見到蜂巢千萬唔好容許工人未經批准私下批灰遮掩（偷雞補平）！** 要正規記錄範圍，按批核嘅 Non-shrink Grout / Repair Mortar 程序修補。',
      related: ['sek-si', 'zan-bat', 'baau-baan', 'zap-lau']
    },
    {
      id: 'baau-baan',
      category: 'lingo',
      slang: '爆板 / 漏漿 / 走位',
      aka: '爆模 · 走線 · 漲肚',
      jyutping: 'baau3 baan2 / lau6 zoeng1 / zau2 wai2',
      english: 'Formwork Blowout, Grout Leakage & Alignment Shift',
      formal: '爆模 / 漏漿 / 移位',
      literal: 'Burst Board / Leaking Slurry / Walking Out of Place',
      level: 'daily',
      svgKey: 'baau_baan',
      shortHook: '落石屎期間最驚聽到科文大叫「爆板呀」！一秒鐘成地濕石屎。',
      intro: '落石屎三大現場噩夢：**「爆板」**(Formwork Blowout) 指模板拉桿（Tie-rod）或支撐頂唔住濕混凝土強大液態側壓力而爆開；**「漏漿」**指模板駁口唔密實令水泥漿流走（留下石仔變蜂巢）；**「走位」**指柱牆或預埋件喺震搗時移位偏離圖紙尺寸。',
      origin: '模板承受唔住石屎壓力「砰」一聲爆裂，叫「爆板」；構件偏離原本彈好嘅墨線好似自己行開咗一樣，叫「走位」。',
      dialogue: {
        speaker: '釘板師傅（急呼叫）',
        cantonese: '「仆街呀！停撚咗個泵佢！三號柱底條拉絲桿鬆咗開始脹肚就嚟爆板漏晒漿，快啲加多兩條斜撐頂實呀！」',
        english: '"Stop the pump! Column 3’s bottom tie-rod loosened and it’s bulging—brace it with two more raking props ASAP!"'
      },
      proTip: '落高牆或深柱石屎時，一定要派一個「睇板師傅 (Formwork watcher)」全程企喺側邊留意有冇異響、漏漿或脹肚，並控制灌注速度（Pouring rate），唔好一嘢倒滿！',
      related: ['muk-fong', 'sek-si', 'fung-caau', 'zan-bat']
    },
    {
      id: 'sau-fo',
      category: 'lingo',
      slang: '收貨',
      aka: '收鐵 · 收板 · RISC Form',
      jyutping: 'sau1 fo3',
      english: 'Inspection & Sign-off (Hold Point)',
      formal: '工序驗收合格',
      literal: 'Accepting the Goods',
      level: 'essential',
      svgKey: 'sau_fo',
      shortHook: '唔係收快遞！師爺未簽名「收貨」就偷步落石屎？恭喜你準備用風炮打返晒出嚟！',
      intro: '每完成一個關鍵工序（如紮好鋼筋「收鐵」、釘好模板「收板」、做好防水試水），承建商要正式提交檢驗申請表格（RISC Form），邀請顧問／駐地盤監督（師爺）到場檢查並簽名批准，先至可以落石屎或覆蓋。',
      origin: '就好似做生意買賣交收貨物一樣，業主係買家、承建商係交貨方，驗完品質達標肯收先算過關，所以業界統稱驗收做「收貨」。',
      dialogue: {
        speaker: '助管 / SE',
        cantonese: '「喂阿仔！B 區條大陣師爺簽咗張收貨紙（RISC）未呀？未收貨邊個敢開石屎車泵落去，陣間佢叫你打撚晒佢重紮就喊都無謂！」',
        english: '"Has the main beam in Zone B passed inspection yet? Do NOT pour a drop of concrete until the inspector signs off!"'
      },
      proTip: '永遠留足至少 24 小時前入紙約收貨，而且自己帶隊行先一轉查晒：鋼筋規格、搭接長度 (Lap length)、保護層、預留喉位（Box-out）同模板清潔，一次過 Pass 最省時間！',
      related: ['si-je', 'tit-maa', 'si-seoi', 'jap-zi']
    },
    {
      id: 'zap-lau',
      category: 'lingo',
      slang: '執漏 / 執屎',
      aka: '執修 · 執手尾 · Defect List',
      jyutping: 'zap1 lau6 / zap1 si2',
      english: 'Defect Rectification / Snagging',
      formal: '執修 / 缺陷整改',
      literal: 'Picking Up Leaks / Cleaning Up Poop',
      level: 'daily',
      svgKey: 'zap_lau',
      shortHook: '交樓前貼滿成間屋黃膠紙「執漏」已經夠頭痕，最慘係幫上個走數判頭「執屎」！',
      intro: '「執漏」即工程接近完工（交樓或保養期 DLP）時，逐項修補裂紋、空鼓瓷磚、滲水、油漆花痕等瑕疵（Snagging）。而較粗俗但超常見嘅「執屎」，指幫上一個手腳唔乾淨嘅人清理爛攤子（執手尾）。',
      origin: '舊時交屋最怕屋頂外牆「漏水」或遺漏細項，於是逐點執拾修補叫「執漏」；幫人善後大災難就形象化戲稱做「執屎」。',
      dialogue: {
        speaker: '工程師',
        cantonese: '「頂你個肺！張 Defect List 仲有廿點空鼓花痕要執漏，上個二判仲拍拍屁股走咗佬要我哋幫佢執屎，星期五業主覆驗點交貨呀！」',
        english: '"There are still 20 snag items left on this Defect List—rectify and photograph them all before Friday’s re-inspection!"'
      },
      proTip: '影執漏相黃金習慣：**Before（貼編號紙影近鏡＋遠景定位）** 同 **After（同一角度影完工相）**，整理好編號交客，唔使次次俾人問「你影緊邊幅牆？」！',
      related: ['fung-caau', 'saam-hong', 'si-seoi']
    },
    {
      id: 'jap-zi',
      category: 'lingo',
      slang: '入紙 / 甩期',
      aka: '掘路紙 · 開工紙 · LD',
      jyutping: 'jap6 zi2 / lat1 kei4',
      english: 'Permit Submission & Missing Milestone',
      formal: '遞交申請 / 工程延誤',
      literal: 'Inserting Paper / Slipping the Date',
      level: 'daily',
      svgKey: 'jap_zi',
      shortHook: '土木工程師一半時間落地盤，一半時間瘋狂「入紙」！遲入紙搞到「甩期」，每日罰幾十萬 LD！',
      intro: '「入紙」指正式向政府部門、顧問或管理處遞交申請文件（掘路紙 XP、開工紙、噪音許可證 CNP、收貨紙 RISC）。「甩期」則係工程未能按合約里程碑如期完工，嚴重可引致巨額誤期賠償（LD — Liquidated Damages）！',
      origin: '「入紙」源自遞交紙本申請表格入官府檔案；「甩期」中嘅「甩」係廣東話脫落、走漏嘅意思，即係甩咗原定工期。',
      dialogue: {
        speaker: '項目經理（老總）',
        cantonese: '「掘路紙一定要早兩個月入紙呀！你拖到今日先入，下個月開唔到工甩期食 LD，老總實叫你一個人孭晒條飛呀！」',
        english: '"Submit the Excavation Permit two months ahead—if approval gets stuck and we slip next month’s milestone, the whole Critical Path gets hit!"'
      },
      proTip: '新手最易低估香港法定審批時間！做個簡單嘅 Submission Tracker，提早 Set Reminder 追批核，做到「早入紙、唔甩期」，升職加薪話咁易！',
      related: ['lou-zung', 'ceoi-gai', 'zak-si', 'seoi-maa']
    },
    {
      id: 'ceoi-gai',
      category: 'lingo',
      slang: '吹雞 / 追期',
      aka: '吹哨 · 趕工 · OT · 加人開工',
      jyutping: 'ceoi1 gai1 / zeoi1 kei4',
      english: 'Rallying the Crew & Programme Recovery',
      formal: '吹哨召集 / 趕工追進度',
      literal: 'Blowing the Chicken (Whistle) / Chasing the Date',
      level: 'pro',
      svgKey: 'ceoi_gai',
      shortHook: '落完三日黑雨進度落後？老總即刻「吹雞」叫齊各大判頭星期六日加班「追期」！',
      intro: '「吹雞」本意係吹響哨子召喚人馬（亦指叫齊各路判頭／幫手即時到場支援或開緊急會議）；「追期」(Programme Recovery / Acceleration) 指因落雨打風或改圖導致進度落後時，透過加開夜班、增派人手、重排工序嚟追回原定完工日期。',
      origin: '舊香港將哨子稱為「銀雞」（形狀似雞，吹響似雞鳴），警察同工頭吹哨集合叫「吹雞」，漸漸成為廣東話最傳神嘅召集動員用語！',
      dialogue: {
        speaker: '總科文',
        cantonese: '「落咗三日黑雨甩咗成個禮拜期！老總已經吹晒雞叫紮鐵、釘板判頭今個禮拜六全體加人追期，唔係月底實過唔到檢討會！」',
        english: '"Three days of Black Rain put us slightly behind—the Site Agent has rallied the rebar and formwork sub-cons to work Saturday overtime to recover the programme!"'
      },
      proTip: '追期（Acceleration）千祈唔好犧牲安全同質素！同埋落黑雨／8號風球屬合約「惡劣天氣」，記得幫 QS 整理好每日氣象紀錄，申請合理工期延長（EOT — Extension of Time）！',
      related: ['jap-zi', 'lou-zung', 'fo-man', 'pun-tau']
    },
    {
      id: 'sik-sei-maau',
      category: 'lingo',
      slang: '食死貓 / 孭飛 / 走數',
      aka: '背黑鍋 · 簽名負責 · 推卸責任',
      jyutping: 'sik6 sei2 maau1 / me1 fei1 / zau2 sou3',
      english: 'Being Scapegoated, Bearing Liability & Dodging Duties',
      formal: '背黑鍋 / 承擔責任 / 逃避責任',
      literal: 'Eating a Dead Cat / Carrying the Ticket on Back / Running Away from the Bill',
      level: 'pro',
      svgKey: 'sik_sei_maau',
      shortHook: '地盤保命三寶黑話！聽口頭指示唔發 Email 留底？出事一定變你「食死貓」兼「孭飛」！',
      intro: '**「食死貓」**指明明係人哋做錯但被迫頂罪背黑鍋；**「孭飛」**指由你負責拍板、簽名同承擔最終責任；**「走數」**指承諾咗嘅工期、人手、材料或工程款項最後冇兌現！',
      origin: '「食死貓」係地道粵語俗語，比喻吞下極難受又唔屬於自己嘅罪名；「孭飛」源自戲院或酒樓憑「飛（票據）」問責，孭上身就係要你全權負責！',
      dialogue: {
        speaker: '好心師兄（Senior SE）',
        cantonese: '「醒目啲啦新仔！佢口頭叫你改位千祈咪鳩噏點頭就照做，即日發返封 Email 留 Record，唔係第日出事佢走數推你出嚟食死貓孭飛！」',
        english: '"Never act on a verbal site change with just a nod—always follow up with a confirmation email, or you’ll end up as the scapegoat carrying all the liability!"'
      },
      proTip: '土木工程界保命三大習慣：**① 每日寫好 Site Diary（地盤日記）**；**② 重要口頭指示即日發 Email 確認（Confirmation of Verbal Instruction, CVI）**；**③ 關鍵交接影齊帶日期相片**！',
      related: ['daai-gai', 'si-je', 'lou-zung']
    },
    {
      id: 'se-wong',
      category: 'lingo',
      slang: '蛇王',
      aka: '匿埋蛇王 · 偷雞 · 射波',
      jyutping: 'se4 wong4',
      english: 'Slacking Off / Skiving on Shift',
      formal: '偷懶 / 躲懶',
      literal: 'Snake King',
      level: 'pro',
      imageKey: 'se_wong_slacker',
      shortHook: '地盤尋人啟事：明明簽咗到，點解成個下午唔見人？可能去咗「蛇王」！',
      intro: '指返工期間搵個隱蔽陰涼角落偷懶瞓覺、撳手機或者唔見蹤影。同類詞仲有「偷雞」（貪方便唔跟程序做足）同「射波」（臨時請假缺席唔返工）。',
      origin: '廣東話形容人似凍蛇一樣搵暗位冬眠「匿埋做蛇」，做到出神入化就封佢做「蛇王」！',
      dialogue: {
        speaker: '科文',
        cantonese: '「屌你個老味阿明！成個下晝唔見人影，原來匿咗喺電錶房後面蛇王歎凍檸茶！」',
        english: '"Couldn’t find Ming all afternoon—turns out he was hiding behind the meter room slacking off with an iced lemon tea!"'
      },
      proTip: '巡地盤見到工友喺暗角休息，唔好即刻大聲鬧人——先留意係咪酷熱天氣中暑唔舒服！香港夏天地盤體感超過 40°C，記得配合「工作暑熱警告」安排飲水同休息時間。',
      related: ['fo-man', 'pun-tau', 'zaap-gung']
    },

    // ==================== 6. ELECTRICAL & E&M WORKS (8 NEW!) ====================
    {
      id: 'ngau-fong',
      category: 'electrical',
      slang: '牛房 / 火牛',
      aka: '大牛 · 變壓器房 · TX Room · 掣房',
      jyutping: 'ngau4 fong4 / fo2 ngau4',
      english: 'Transformer Room & Transformer',
      formal: '變壓器房 / 變壓器',
      literal: 'Cow Room / Fire Cow',
      level: 'essential',
      imageKey: 'ngau_fong_transformer',
      shortHook: '地盤點會有牛？「牛房」裝住全棟樓最強大嘅高壓變壓器「火牛」！',
      intro: '香港叫所有變壓器（Transformer）做「火牛」，擺放中電／港燈 11kV 巨型變壓器嘅機房就叫「牛房」(TX Room)，隔離通常係「大掣房」(Main Switch Room)。入面全部係高壓大電，非授權電工入去分分鐘變燒豬！',
      origin: '因為變壓器又重又大舊、通電仲會「嗡嗡聲」震兼發熱，好似一隻發緊火嘅大牛咁有力，全港由手機叉電器到大廈變壓器都叫「火牛」！',
      dialogue: {
        speaker: '大電師傅（E&M）',
        cantonese: '「屌你老味邊個撚樣將啲木方夾板塞滿牛房門口呀？！中電聽日落嚟交收收房，唔清晒佢全棟樓唔使旨意有電用呀！」',
        english: '"Who the hell stacked plywood and battens in front of the Transformer Room?! CLP is inspecting tomorrow—clear it out or the whole building gets zero power!"'
      },
      proTip: '中電 (CLP) / 港燈 (HKE) 收牛房極度嚴格：門檻防水、防鼠網、貓梯、地台油漆、通風百葉一樣都不能少！早兩個月就要跟足 Checklist 執掂，唔係遲通電全地盤甩期食 LD！',
      related: ['tiu-zai', 'fo-sin', 'lau-lung']
    },
    {
      id: 'tiu-zai',
      category: 'electrical',
      slang: '菲士箱 / 跳掣 / 水氣掣',
      aka: 'MCB 箱 · 漏電斷路器 · 跳大掣 · 冧電',
      jyutping: 'fei1 si2 soeng1 / tiu3 zai3 / seoi2 hei3 zai3',
      english: 'Distribution Board (DB), MCB Trip & RCD/ELCB',
      formal: '配電箱 / 跳閘 / 漏電斷路器',
      literal: 'Fuse Box / Jumping Switch / Water-Vapour Switch',
      level: 'essential',
      imageKey: 'tiu_zai_fusebox',
      shortHook: '開緊風炮突然全層黑晒？九成係超載或者潮濕搞到「跳水氣掣」！',
      intro: '「菲士箱」(Fuse Box / DB) 係控制全層電源嘅配電箱；超載或短路自動彈斷電源叫「跳掣」(Trip)；專捉漏電保命嘅 RCD / ELCB 就叫「水氣掣」。地盤臨時電箱（Temp DB）一落雨入水最常跳水氣掣！',
      origin: '「菲士」係英文 Fuse 音譯；「水氣掣」因為香港天氣潮濕，機具一受潮漏電佢就即刻彈掣救命，師傅話佢專捉「水氣」！',
      dialogue: {
        speaker: '電工師傅',
        cantonese: '「仆街！又邊個戇鳩仔將部漏水濕淋淋嘅抽水泵插落臨時菲士箱呀？跳撚晒全層水氣掣，成班釘板佬摸黑屌緊鬼喇！」',
        english: '"Dammit! Which idiot plugged a soaking wet water pump into the temp DB?! It tripped the whole floor’s RCD and the formwork crew is cursing in the dark!"'
      },
      proTip: '地盤跳掣千祈唔好叫人「用條銅線頂死個掣唔好俾佢跳」（偷雞 Bypass）——漏電會電死人兼犯法！要逐條分路用「他錶」搵出邊部機漏電換咗佢！',
      related: ['ngau-fong', 'fo-sin', 'taa-biu']
    },
    {
      id: 'laai-sin',
      category: 'electrical',
      slang: '拉線 / 穿喉 / 魚絲',
      aka: '威也線 · 塞喉 · 滑石粉 · 穿線',
      jyutping: 'laai1 sin3 / cyun1 hau4 / jyu4 si1',
      english: 'Cable Pulling & Fish Tape (Draw Wire)',
      formal: '穿電線 / 拉線鋼絲',
      literal: 'Pulling Thread / Fish Silk',
      level: 'daily',
      imageKey: 'laai_sin_cable',
      shortHook: '兩條大漢企喺棚架度拔河咁狂拉？佢哋其實喺度「穿喉拉線」！',
      intro: '將成紮電線綁住一條富有彈性嘅鋼絲或尼龍引線（「魚絲」Fish tape / Draw wire），加啲爽身粉／潤滑膏從暗藏燈喉呢邊拉去另一邊。如果燈喉落石屎時俾震筆震扁咗（「塞喉」），全班電工即刻爆粗！',
      origin: '透明粗尼龍引線望落似釣大魚用嘅粗魚絲，所以全行電工一律叫佢「魚絲」！',
      dialogue: {
        speaker: '穿線電工',
        cantonese: '「屌你老味條燈喉屈到九曲十三彎仲俾石屎漿塞死埋，扯斷兩條魚絲都拉唔郁，叫泥水佬即刻打坑開過條新喉啦仆街！」',
        english: '"Bloody hell, this conduit is bent like a pretzel and choked with concrete grout—snapped two fish tapes! Tell the builders to chase a new route!"'
      },
      proTip: '每次落樓板石屎前一定要提電工封實燈喉口（唔好入石屎漿），同埋落完石屎即刻試通波仔／通魚絲，等到批晒盪油埋油先發現塞喉就大鑊！',
      related: ['tit-hau', 'am-zai', 'sin-cou']
    },
    {
      id: 'gaa-tin-faa',
      category: 'electrical',
      slang: '假天花 / 風咀 / 燈槽',
      aka: '鋁天花 · 石膏板 · 散流器 · 裝風口',
      jyutping: 'gaa2 tin1 faa1 / fung1 zeoi2 / dang1 cou4',
      english: 'False Ceiling, AC Diffuser & Light Pelmet',
      formal: '吊頂假天花 / 空調出風口',
      literal: 'Fake Sky-Flower / Wind Mouth',
      level: 'essential',
      imageKey: 'gaa_tin_faa_ceiling',
      shortHook: 'E&M 同 Builders’ Works 永遠嘅世紀戰場——封「假天花」前點都要搶位！',
      intro: '「假天花」(False Ceiling) 吊喺結構樓板下面，用嚟遮住密密麻麻嘅冷氣風槽、消防花灑喉同電線槽；冷氣出風口叫「風咀」(Air Diffuser / Grille)，暗藏燈帶位叫「燈槽」。一封咗假天花就極難維修，所以封板前必須全體簽「封天花紙」(Ceiling Closure Permit)！',
      origin: '原本結構石屎樓底先係「真天花」，下面加裝一層靚仔石膏板或鋁扣板遮醜，咪叫「假天花」囉！冷氣吹風個口似個嘴，就叫「風咀」。',
      dialogue: {
        speaker: '冷氣科文',
        cantonese: '「喂咪撚急住封假天花呀！我啲冷氣風咀同消防花灑頭仲未對齊墨線，你封死咗陣間拆爛你塊石膏板唔好喊呀！」',
        english: '"Oi, don’t bloody close up the false ceiling yet! My AC diffusers and sprinkler heads aren’t aligned—close it now and don’t cry when we smash your gypsum board!"'
      },
      proTip: '封假天花前一定要出 **Ceiling Closure Permit**，齊集大電、細電、冷氣、消防、水喉五瓣機電師兄逐個簽名確認試晒壓／試晒電先准 Builders’ Works 封板！',
      related: ['sin-cou', 'tit-hau', 'sau-fo']
    },
    {
      id: 'sin-cou',
      category: 'electrical',
      slang: '線槽 / 鉛水槽 / 梯架',
      aka: 'GI Trunking · Cable Tray · 過路箱',
      jyutping: 'sin3 cou4 / tai1 gaa3',
      english: 'Cable Trunking, Cable Tray & Cable Ladder',
      formal: '金屬線槽 / 電纜橋架',
      literal: 'Wire Trough / Ladder Rack',
      level: 'daily',
      svgKey: 'sin_cou',
      shortHook: '大廈假天花上面嘅「電線高速公路」，大電細電各有專線唔准撈亂！',
      intro: '「線槽」(Trunking) 係有蓋嘅鍍鋅鐵盒（「鉛水線槽」），用來整齊保護大量電線；「梯架」(Cable Ladder) 形似長鋁梯，用來托住手臂咁粗嘅高壓鎧裝電纜（Armoured Cable）。記住大電槽同細電（網絡／電話）槽要分開行防干擾！',
      origin: '長方形鐵槽似餵馬嘅槽叫「線槽」，托粗電纜嘅架一格格似爬梯就叫「梯架」！',
      dialogue: {
        speaker: '機電管工',
        cantonese: '「頂你個肺！張 CSD 圖畫條 300 鉛水線槽同冷氣條大風槽撞到正一正，兩個都吊唔上去，快啲叫 BIM 佬改高佢啦！」',
        english: '"For crying out loud, the CSD drawing puts our 300mm GI trunking smack into the main AC duct—neither fits! Tell the BIM team to reroute it!"'
      },
      proTip: '行假天花走廊最易出事係「樓底唔夠位 (Headroom clash)」！排線槽時永遠預留上方至少 100–150mm 空間方便師傅日後揭蓋拉線，唔好頂死樓板底！',
      related: ['gaa-tin-faa', 'laai-sin', 'tit-hau']
    },
    {
      id: 'am-zai',
      category: 'electrical',
      slang: '暗掣 / 打坑 / 藏喉',
      aka: '明掣 · 掣箱位 · 牆身開坑 · 掃坑',
      jyutping: 'am3 zai3 / daa2 haang1',
      english: 'Concealed Switch & Wall Chasing',
      formal: '暗裝開關 / 牆身開槽埋管',
      literal: 'Hidden Switch / Hitting a Ditch',
      level: 'daily',
      svgKey: 'am_zai',
      shortHook: '想間屋牆身滑溜溜唔見電線？就要先喺磚牆「打坑」藏入燈喉同「暗掣」！',
      intro: '「暗掣」指電掣底箱同喉管全埋入牆身批盪之內，表面只見靚仔面板（相反外露行牆面叫「明掣」）。用界機同電炮喺磚牆開出一條長溝埋入喉管叫「打坑」(Wall Chasing)，埋好後再用英泥沙補平叫「掃坑」。',
      origin: '開出一條凹落去嘅溝渠仔埋喉管叫「打坑」；收埋喺牆入面見唔到喉管嘅掣叫「暗掣」。',
      dialogue: {
        speaker: '結構／建築 SE',
        cantonese: '「喂電工大佬！你打橫坑打到成塊 100 厘磚牆切開一半想幅牆冧落嚟呀？！橫坑唔准長過規定兼唔准打入結構剪力牆呀屌！」',
        english: '"Oi electrician! You chased a horizontal trench halfway through a 100mm brick wall—trying to collapse it?! Never chase deep horizontally or into structural RC walls!"'
      },
      proTip: '驗「打坑」必睇兩件事：**① 嚴禁打深坑落結構剪力牆（會削弱鋼筋保護層！）**；**② 掃坑補英泥前要釘上「雞絲網 (Expanded metal lath)」**，唔係日後油完油成條坑裂開一條長痕！',
      related: ['laai-sin', 'pai-dong', 'hung-zyun']
    },
    {
      id: 'fo-sin',
      category: 'electrical',
      slang: '火線 / 青線 / 水線',
      aka: 'L / N / E · 短路炸掣 · 搭錯線',
      jyutping: 'fo2 sin3 / ceng1 sin3 / seoi2 sin3',
      english: 'Live (L), Neutral (N) & Earth (E) Wires',
      formal: '火線 / 中性線 / 接地線',
      literal: 'Fire Wire / Blue-Green Wire / Water Wire',
      level: 'essential',
      svgKey: 'fo_sin',
      shortHook: '香港電工保命三原色：啡紅係「火」、藍黑係「青」、黃綠係「水」！',
      intro: '香港英式單相 220V 電路必識三條線：**火線 (Live, 啡/紅)** 帶高壓電流最危險；**青線 (Neutral, 藍/黑)** 負責電流迴路；**水線 (Earth, 黃綠雙色)** 連接大地，萬一漏電即刻導走電流觸發水氣掣跳掣保命！',
      origin: '帶電會起火花電人叫「火線」；舊制中性線偏暗藍／黑，廣東話傳統叫深藍黑做「青色」（青線）；接地線傳統接落入地銅水喉導去潮濕大地，所以叫「水線」！',
      dialogue: {
        speaker: '電工師傅',
        cantonese: '「痴撚線邊個學徒連火線同青線都調轉接呀？！未開掣用他錶度下都好啦，陣間啪一聲炸到黑晒面你咪話唔驚！」',
        english: '"Which crazy apprentice swapped Live and Neutral?! At least check it with a multimeter before switching on—unless you want a big flash right in your face!"'
      },
      proTip: '即使你係土木工程師唔使親手駁電，睇現場臨時照明同插蘇時都要識一眼認清「黃綠水線」有冇接實金屬外殼，保障全場工友唔會觸電！',
      related: ['tiu-zai', 'taa-biu', 'ngau-fong']
    },
    {
      id: 'taa-biu',
      category: 'electrical',
      slang: '他錶 / 試電 / 搖錶',
      aka: '萬用錶 · 絕緣測試 · Megger · 他一他',
      jyutping: 'taa1 biu1 / si3 din6',
      english: 'Multimeter, Megger & Electrical Testing',
      formal: '萬用錶 / 絕緣電阻測試儀',
      literal: 'Test-Meter ("He-Watch")',
      level: 'daily',
      svgKey: 'taa_biu',
      shortHook: '電工行出街可以唔帶銀包，但腰間永遠掛住部黃色「他錶」！',
      intro: '「他錶」(Multimeter) 用來量度電壓 (V)、電流 (A) 同通斷（電工口語動詞叫「他一他」）；而專測電線絕緣層有冇破損漏電嘅高壓絕緣測試儀（Megger）叫「搖錶」。完工驗收簽 WR1 (完工證明書) 全靠呢兩寶！',
      origin: '香港電工將英文「Tester（測試儀）」簡稱音譯成「他」，加上「錶」字，變成極具港味嘅「他錶」！',
      dialogue: {
        speaker: '電工佬',
        cantonese: '「咪撚就咁用手摸條線睇有冇電呀戇鳩！拎部他錶過嚟他一他先，confirm 晒 0V 兼掛好上鎖牌（LOTO）先准開工！」',
        english: '"Don’t bloody touch a wire bare-handed to see if it’s live, idiot! Probe it with the multimeter first, verify 0V, and lock-out tag-out before touching anything!"'
      },
      proTip: '見證電工做絕緣測試（Megger / Continuity Test）交 WR1 時，同樣要核對部「他錶／搖錶」有冇有效 Calibration Cert（校準證書），冇證書機電署 (EMSD) 同顧問唔會收貨！',
      related: ['tiu-zai', 'fo-sin', 'sau-fo']
    },

    // ==================== 7. BUILDERS' WORKS & FIT-OUT (8 NEW!) ====================
    {
      id: 'pai-dong',
      category: 'builders',
      slang: '批盪 / 蕩地台 / 掃口',
      aka: '英泥沙批盪 · 蕩平 · 掃口粉 · 泥水',
      jyutping: 'pai1 dong6 / dong6 dei6 toi4 / sou3 hau2',
      english: 'Plastering, Floor Screeding & Tile Grouting',
      formal: '牆面抹灰 / 地台找平 / 瓷磚填縫',
      literal: 'Slicing & Smoothing / Sweeping Mouths',
      level: 'essential',
      imageKey: 'pai_dong_plaster',
      shortHook: '粗嚡磚牆點變平滑靚牆？全靠泥水師傅一手「批盪」神功！',
      intro: '**「批盪」**(Plastering) 係喺粗糙磚牆或石屎牆抹上一層約 15–20mm 英泥沙找平層；**「蕩地台」**(Floor Screeding) 係將地面抹平兼做排水斜水；鋪完瓷磚後用填縫劑填滿磚縫就叫**「掃口」**(Grouting)！',
      origin: '用鐵板將英泥沙一層層「批」上牆再「盪」平，動作一氣呵成，所以泥水行稱「批盪」；掃入磚罅收口叫「掃口」。',
      dialogue: {
        speaker: '泥水師傅',
        cantonese: '「屌！幅牆啲石屎本身歪成吋半，要我一次過批咁厚英泥沙唔跌晒落嚟先奇！一定要分兩浸批兼加鋼絲網呀！」',
        english: '"Bloody hell, the raw concrete wall is out of plumb by an inch and a half—plaster that thick in one coat and it’ll drop straight off! Gotta do two coats with wire mesh!"'
      },
      proTip: '批盪前一定要叫師傅先喺光滑石屎牆「甩毛／掃牛奶水（Spatterdash / Bonding agent）」增加咬合力，如果唔做，三個月後成幅批盪即刻「空鼓卜卜脆」！',
      related: ['hung-gu', 'hung-mou-nai', 'pai-fui']
    },
    {
      id: 'hung-gu',
      category: 'builders',
      slang: '空鼓 / 卜卜脆 / 甩瓦',
      aka: '敲空鼓 · 響磚 · 離殼 · 執磚',
      jyutping: 'hung1 gu2 / buk1 buk1 ceoi3',
      english: 'Hollow Tiles / Debonded Plaster',
      formal: '瓷磚空鼓 / 批盪離殼',
      literal: 'Empty Drum / Crispy Pop-Pop',
      level: 'essential',
      imageKey: 'hung_gu_tiles',
      shortHook: '交樓驗收最驚聽到伸縮棍敲瓷磚發出「卜、卜、卜」聲——中晒「空鼓」！',
      intro: '鋪瓷磚或批盪時如果英泥漿未填滿、牆身太乾吸水太快或冇掃黏結劑，瓷磚背後就會留有空氣空腔。用金屬空鼓棒一敲即刻發出清脆回響（「卜卜聲 / 卜卜脆」），日後冷縮熱脹隨時爆裂整塊「甩瓦」砸傷人！',
      origin: '敲落去中空回響就好似敲緊一面「空心鼓」一樣，行內戲稱中晒空鼓嘅廁所牆做「卜卜脆」！',
      dialogue: {
        speaker: '收樓師爺（IOW）',
        cantonese: '「仆街！呢幅廁所牆十塊瓦有六塊敲落去卜卜脆似打鼓咁！唔好同我講補針打膠，成幅鑿晒出嚟重鋪先准收貨！」',
        english: '"Bloody hell! Six out of ten tiles on this bathroom wall ring like a drum! Don’t even suggest epoxy injection—hack the whole wall off and re-tile it!"'
      },
      proTip: '大塊瓷磚（例如 600×600mm 或以上）一定要用專配瓷磚膠（Tile Adhesive）加 **雙面滿漿（Back-buttering）**，用齒形刮刀拉勻漿，包保敲落去實淨過花崗岩！',
      related: ['pai-dong', 'zap-lau', 'kei-gong']
    },
    {
      id: 'fong-seoi',
      category: 'builders',
      slang: '髹防水 / 防水膜 / 企水邊',
      aka: '防水層 · 止水帶 · 返水台 · 纖維網',
      jyutping: 'jau4 fong4 seoi2 / kei5 seoi2 bin1',
      english: 'Waterproofing Membrane & Upstand Curb',
      formal: '防水塗膜 / 防水返水台',
      literal: 'Painting Water-Defense / Standing-Water Edge',
      level: 'essential',
      imageKey: 'fong_seoi_waterproof',
      shortHook: '香港樓漏水俾樓下投訴到上《東張西望》？全靠廁所天台「髹防水」做到足！',
      intro: '喺廁所、企缸、露台同天台石屎面髹上兩至三層彈性防水塗膜（Liquid Waterproofing Membrane），牆角位加鋪玻璃纖維網防裂，門口仲要起一條石屎「企水邊 / 止水墩」(Upstand / Curb) 擋住積水滲出走廊。髹完乾透一定要做 24–48 小時「試水」！',
      origin: '廣東話刷油漆叫「髹 (jau4)」，刷防水料自然叫「髹防水」；企起身擋住水流出去嘅矮石屎壆叫「企水邊」。',
      dialogue: {
        speaker: '建築管工',
        cantonese: '「屌你個頭企缸防水邊要髹足 1.8 米高兼包埋牆角纖維網呀！慳嗰半桶防水油，日後漏落樓下執漏賠到你喊呀！」',
        english: '"Oi, coat the shower waterproofing all the way up to 1.8m with fiberglass mesh at the corners! Save half a bucket now and you’ll cry paying for leaks downstairs later!"'
      },
      proTip: '防水層驗收三大死穴：**① 喉管穿牆／穿地台位 (Pipe sleeves)** 一定要補防收縮英泥再掃厚防水；**② 企缸門檻止水墩**一定要先起好再髹防水；**③ 試水合格後即刻做保護層（Protection screed）**，唔好俾其他工友踩爛！',
      related: ['si-seoi', 'kei-gong', 'zik-gaau']
    },
    {
      id: 'zik-gaau',
      category: 'builders',
      slang: '唧膠 / 打玻璃膠 / 收口',
      aka: '中性防霉膠 · 鋁窗收口 · 貼皺紋膠紙',
      jyutping: 'zik1 gaau1 / sau1 hau2',
      english: 'Silicone Sealant Caulking & Edge Detailing',
      formal: '打矽利康膠 / 收邊修口',
      literal: 'Squeezing Glue / Closing the Mouth',
      level: 'daily',
      imageKey: 'zik_gaau_silicone',
      shortHook: '工程做完靚唔靚仔、鋁窗打風漏唔漏水，成敗就睇最後一步「唧膠收口」！',
      intro: '**「唧膠」**(Caulking) 係用膠槍將耐候矽利康玻璃膠唧落鋁窗邊、洗手盆、企缸玻璃同牆角罅隙防水密封；**「收口」**(Edge detailing / Finishing trim) 指兩種唔同材料交界處嘅精緻收邊處理。收口做得核突，成個千萬豪宅即刻變山寨貨！',
      origin: '扣膠槍將膠漿「唧」出嚟叫「唧膠」；將所有接駁位封好似「收埋個口」咁整齊靚仔，所以全港裝修建築界叫「收口」！',
      dialogue: {
        speaker: '裝修科文',
        cantonese: '「痴撚線！你條玻璃膠唧到似蚯蚓爬咁歪歪斜斜，冇貼皺紋膠紙就咁手唧呀？即刻剷晒佢再唧過，聽日交樓大則睇到實屌爆我！」',
        english: '"Are you kidding me?! That silicone bead looks like a drunk worm—did you skip masking tape?! Scrape it off and redo it before the Architect roasts me at handover tomorrow!"'
      },
      proTip: '買玻璃膠記住分清用途：**室外鋁窗外牆**必須用防曬耐候中性膠（Weatherseal Neutral Silicone）；**廁所企缸**必須用防霉膠（Anti-fungal），千祈唔好亂用酸性膠腐蝕石材同鋁框！',
      related: ['fong-seoi', 'zap-lau', 'kei-gong']
    },
    {
      id: 'mun-gu',
      category: 'builders',
      slang: '門鼓 / 踢腳線 / 門套',
      aka: '閉門器 · 防煙門 · 門框 · 門鎖五金',
      jyutping: 'mun4 gu2 / tek3 goek3 sin3',
      english: 'Door Closer, Skirting Board & Door Frame',
      formal: '閉門器 / 踢腳線 / 門套',
      literal: 'Door Drum / Kick-Foot Line',
      level: 'daily',
      svgKey: 'mun_gu',
      shortHook: '大廈防煙門頂頭嗰舊識自動關門嘅金屬鐵盒，香港人人叫佢「門鼓」！',
      intro: '**「門鼓」**(Hydraulic Door Closer) 係裝喺防火門／防煙門頂端嘅油壓自動關門裝置，火災時確保門自動閂緊擋煙（消防處 FSD 驗收必查！）。**「踢腳線」**(Skirting) 係貼喺牆腳防拖地同踢花牆身嘅飾邊；**「門套」**即包住門洞嘅木框。',
      origin: '舊式圓筒形彈簧／油壓閉門器外形圓碌碌似個小鼓掛喺門頂，因此叫「門鼓」；牆底最易俾人隻腳踢到嗰條邊自然叫「踢腳線」！',
      dialogue: {
        speaker: '消防驗收工程師',
        cantonese: '「喂！後樓梯度防煙門個門鼓鬆到關唔埋門，仲要俾人用塊磚頂住！聽日消防處巡查見到實唔批消防紙呀仆街！」',
        english: '"Oi! The staircase fire door’s closer is too weak to latch shut—and someone propped it open with a brick! FSD inspects tomorrow and they’ll fail our fire cert!"'
      },
      proTip: '調較「門鼓」上面有兩粒螺絲（關門速度 Sweep speed 同 最後鎖舌速度 Latch speed），一定要試到道防煙門順滑自動「咔」一聲扣實鎖舌，又唔會大力到夾斷人手指！',
      related: ['lau-lung', 'zap-lau', 'zik-gaau']
    },
    {
      id: 'kei-gong',
      category: 'builders',
      slang: '企缸 / 地漏 / 倒水斜',
      aka: '隔氣 · U型喉 · 去水斜水 · 倒流',
      jyutping: 'kei5 gong1 / dei6 lau6 / dou2 seoi2 ce3',
      english: 'Shower Cubicle, Floor Drain, P-Trap & Fall-to-Drain',
      formal: '淋浴間 / 地漏 / 排水坡度',
      literal: 'Standing Tub / Floor Leak / Pouring-Water Slope',
      level: 'essential',
      svgKey: 'kei_gong',
      shortHook: '沖完涼成地積水唔識去？九成係泥水師傅做衰咗「倒水斜」！',
      intro: '**「企缸」**(Shower cubicle) 即企喺度沖涼嘅淋浴區（相對於瞓落去浸嘅浴缸）；地面排水格仔叫**「地漏」**(Floor drain)，下面連住裝水擋臭氣防病毒嘅 U/P 型**「隔氣」**(Trap)；地台微微傾斜（約 1:80）引水流向地漏嘅斜度叫**「倒水斜 / 去水斜水」**(Fall to drain)！',
      origin: '企喺度沖涼叫「企缸」；令水自動倒流去去水口嘅斜度直白叫「倒水斜」——如果做反咗水向門口流就叫「倒流」，慘過食屎！',
      dialogue: {
        speaker: '交樓驗收工程師',
        cantonese: '「頂你個肺！一倒桶水落企缸啲水竟然流向廁所門口積晒喺度完全唔去地漏！泥水師傅你個倒水斜係咪反轉咗嚟蕩呀？！」',
        english: '"For Pete’s sake! Poured a bucket in the shower and the water runs toward the door instead of the floor drain! Did you screed the fall backwards?!"'
      },
      proTip: '收廁所同露台地台瓦時，帶一粒波子或倒一樽水試流向！睇實有冇積水凼（Ponding），同埋確認每個地漏下面都裝咗合格水封深度 ≥ 75mm 嘅隔氣防臭氣！',
      related: ['fong-seoi', 'hung-gu', 'si-seoi']
    },
    {
      id: 'pai-fui',
      category: 'builders',
      slang: '批灰 / 剷底 / 油油',
      aka: '菜膠福粉 · 膩子灰 · 掃底油 · 執灰',
      jyutping: 'pai1 fui1 / caan2 dai2 / jau4 jau4',
      english: 'Skim Coating, Scraping Paint & Painting',
      formal: '刮膩子 / 鏟底 / 牆面塗漆',
      literal: 'Slicing Ash / Shoveling Bottom / Oiling Oil',
      level: 'daily',
      svgKey: 'pai_fui',
      shortHook: '油漆師傅想幅牆滑過 BB 皮膚，必須經過「剷底 → 批三浸灰 → 掃底油 → 油面油」！',
      intro: '舊牆翻新要先**「剷底」**(Scraping off loose old paint)；批盪完嘅牆身再用細膩嘅膩子灰（菜膠福粉或現成批牆灰）分兩至三層刮平再省砂紙叫**「批灰」**(Skim coating)；最後掃防鹼底漆（Sealer）再油兩三層乳膠漆叫**「油油」**(Painting)。',
      origin: '廣東話叫油漆做「油」，動詞亦叫「油」，於是刷牆油漆變成超可愛嘅疊字「油油 (jau4 jau2)」！',
      dialogue: {
        speaker: '油漆師傅',
        cantonese: '「咪撚未等層批盪乾透就催我批灰油油呀！牆身入面仲係濕漉漉，下星期起晒泡甩皮甩骨又叫我返嚟免費執屎！」',
        english: '"Don’t bloody rush me to skim-coat and paint before the plaster dries! Trap moisture inside and it’ll blister and peel next week—and guess who cleans up the mess!"'
      },
      proTip: '驗油漆要帶支**強光電筒貼住牆面斜照（Grazing light）**！任何批灰波浪紋、砂紙痕、針眼同流淚痕即時無所遁形，交樓前執好一次過 Pass！',
      related: ['pai-dong', 'saam-hong', 'zap-lau']
    },
    {
      id: 'lau-lung',
      category: 'builders',
      slang: '留窿 / 封窿 / 防火泥',
      aka: '預留孔洞 · Box-out · 補口 · FSD 封火',
      jyutping: 'lau4 lung1 / fung1 lung1 / fong4 fo2 nai4',
      english: 'Box-out Opening, Making Good & Fire-Stopping',
      formal: '預留洞口 / 封堵修口 / 防火封堵',
      literal: 'Leaving a Hole / Sealing a Hole / Fire-Proof Mud',
      level: 'essential',
      svgKey: 'lau_lung',
      shortHook: '落石屎唔記得幫機電「留窿」就慘過死；過完喉唔記得「封防火泥」消防處即刻肥你佬！',
      intro: '**「留窿」**(Box-out / Builders’ Work Opening) 指落石屎前按機電 BW 圖用發泡膠或木盒預留穿喉穿風槽嘅洞口；等機電放完喉管後，Builders’ Works 要將多餘空隙用石屎、防火岩棉同紅色膨脹**「防火泥」**(Intumescent Fire-Stopping Sealant) 嚴密封實（「**封窿**」），防止火災時濃煙烈火跨層蔓延！',
      origin: '香港地盤最直白嘅工序配對：先「留窿」俾 E&M 過喉，過完即刻「封窿」擋火！',
      dialogue: {
        speaker: '大判建築 SE',
        cantonese: '「屌你個機電二判！上個月叫你交齊 BW 圖留窿你拖到落完石屎先話漏咗三個大窿，而家個個位都要 Core 窿補防火泥，張單我實 Back-charge 扣你數呀！」',
        english: '"Bloody E&M sub-con! Chased you all last month for Builders’ Work openings—you missed three big ones after we poured concrete! We’re back-charging you for every core drill and fire-stop!"'
      },
      proTip: '消防處 (FSD) 同屋宇署 (BD) 驗收 **防火封堵 (Fire-stopping)** 必查：① 紅色防火泥／防火枕嘅材料證書（BS 476 / EN 1366 FRP 時效）；② 貼上編號貼紙影齊封窿前／後相片交紀錄！',
      related: ['core-lung', 'tit-hau', 'ngau-fong', 'mun-gu']
    }
  ],

  survivalKit: {
    helmets: [
      {
        color: '#F8FAFC',
        border: '#94A3B8',
        name: '白色安全帽 White',
        roles: '工程師 (AE/SE/RE)、老總、則師、顧問師爺、地盤管理層、訪客',
        note: '啱啱入行土木畢業生通常戴白帽！新帽太白太閃會俾師傅一眼認出係 Fresh Grad 😂'
      },
      {
        color: '#FACC15',
        border: '#CA8A04',
        name: '黃色安全帽 Yellow',
        roles: '前線各工種師傅、雜工、操作員（部分地盤科文亦用白或黃帽加色帶）',
        note: '全地盤最龐大嘅生力軍，見面記得主動講聲「早晨師傅！」'
      },
      {
        color: '#3B82F6',
        border: '#1D4ED8',
        name: '藍色安全帽 Blue',
        roles: '常見於機電 (E&M) 技術員、測量師、分判商管工或指定專業工種',
        note: '視乎各大判公司規定，有些地盤藍帽代表電工或冷氣組'
      },
      {
        color: '#EF4444',
        border: '#B91C1C',
        name: '紅色 / 綠十字 Red / Green Cross',
        roles: '安全主任 (RSO)、急救員、防火組、訊號員 (Banksman / Signalman)',
        note: '見到綠十字標誌多數係安全部或急救員，安全程序千祈唔好馬虎！'
      }
    ],
    etiquette: [
      {
        who: '前線熟手技工（紮鐵／釘板／泥水／機電／搭棚）',
        say: '「師傅早晨！」 / 「大佬辛苦晒！」 / 「X 哥」',
        avoid: '切忌當面串柒柒咁叫「喂三行佬！你做乜撚嘢紮到咁樣？」或擺大學生架子指指點點',
        roast: '🔥 現場後果預告：師傅即刻掟低個鐵鉤問候你：「屌你個新仔讀咁多書，咁撚叻你落嚟自己紮呀笨柒！」以後你叫佢做乜佢都話「冇人手、唔得閒」！',
        why: '尊重專業手藝係香港地盤頭號生存法則！口甜舌滑叫聲「師傅／大佬」，佢哋反而會主動提你邊個位圖紙畫錯！'
      },
      {
        who: '駐地盤監督（COW / IOW / WS / RE）',
        say: '「X Sir」 / 「X 師兄」 / 「IOW 唔該晒」',
        avoid: '切忌當面叫「收貨佬」或者駁嘴「差嗰五厘咋喎屌，唔會冧樓嘅！」',
        roast: '🔥 現場後果預告：師爺即刻黑面收筆：「好呀，你咁撚識計數你自己簽紙孭飛囉！呢塊 Slab 拆晒啲鐵再叫我落嚟！」跟住發封 NCR 寄俾你老總！',
        why: '背後口語講「收貨佬」冇問題，當面一定要專業客氣＋預先做好 Pre-inspection，唔好挑戰佢嘅尺！'
      },
      {
        who: '地盤管工（Foreman）與總管（Site Agent）',
        say: '「科文哥」 / 「X 哥」 / 「老總」',
        avoid: '切忌用純英文讀稿口吻命令人，或者喺工人面前屌科文「點解你哋咁冇撚用進度咁慢？」',
        roast: '🔥 現場後果預告：科文當場黑晒面：「你咁撚好本事自己吹雞搵班底囉！」轉頭全地盤冇人肯同你配合，你一個人對住廿噸石屎喊！',
        why: '科文係前線真・大腦，俾足面子私下夾好點拆掂佢，佢會當你兄弟咁罩住你！'
      },
      {
        who: '安全主任（RSO）與工料測量師（QS）',
        say: '「Safety 哥 / X Sir」 / 「QS 師兄姐」',
        avoid: '切忌頂嘴「戴條安全帶熱到仆街阻撚住晒，快手做完咪算！」或當面叫「安全佬」「計數佬」',
        roast: '🔥 現場後果預告：安全主任即刻「咔嚓」影相出 Stop Work Order 加罰款通告，下星期開大會有你張高清大頭相做反面教材！',
        why: '安全部幫你保命防坐監、QS 幫項目賺返 VO 錢，千祈唔好得罪呢兩大部門！'
      }
    ],
    swearDecoder: [
      {
        raw: '「喂！嗰個白帽戇鳩仔！咪撚企喺吊臂下面呀，想變肉餅呀？！」',
        speaker: '科文 / 訊號員（遠處狂嗌）',
        actual: '善意救命提示：你行咗入天秤／吊雞車嘅吊運禁區（Lifting Zone），極度危險，請立即撤離！',
        reply: '即刻彈開並笑笑口揮手：「多謝科文哥屌醒我！下次一定望實唔行入吊區！」'
      },
      {
        raw: '「屌你老味大則係咪痴撚線？尋日先紮好晒啲鐵今日又出新 Revision 拆過？！」',
        speaker: '紮鐵判頭 / 總科文',
        actual: '建築師剛發出設計改動（Design Revision），現場面臨嚴重返工（Abortive works）及進度壓力。佢鬧緊張圖，唔係鬧緊你個人！',
        reply: '順住條氣安撫：「係呀師傅，今次張圖真係改到人都癲！唔使驚，我即刻幫你影齊返工相交大計 (QS) Claim 足 VO 人工，唔會要你哋白做！」'
      },
      {
        raw: '「仆街喇！停撚咗個泵佢！三號柱底爆板漏晒漿呀！」',
        speaker: '釘板睇板師傅',
        actual: '緊急現場事故（Formwork Blowout）！模板支撐頂唔住濕石屎側壓力正在爆裂，需要立即停泵減壓。',
        reply: '唔好嚇到呆晒——即刻跟佢大叫停泵、叫釘板班底加斜撐拉桿頂實，再通知科文善後！'
      },
      {
        raw: '「做乜撚嘢未收貨就落石屎？想全隊一齊用風炮打晒佢呀？！」',
        speaker: '駐地盤監督（IOW 師爺）',
        actual: '嚴重違反 Hold Point 驗收程序！未簽 RISC Form 偷步落石屎屬重大品質違規，可能要鑿除重做（Demolition & Rebuild）。',
        reply: '即時叫停石屎車，坦誠認錯並檢視未澆築區域，切忌駁嘴或隱瞞！'
      },
      {
        raw: '「痴撚線！啲 T32 螺絲鐵排到密過鐵閘，伸隻手指都入唔到點撚樣落震筆呀？」',
        speaker: '落石屎師傅',
        actual: '鋼筋間距過密（Rebar Congestion），無法放入混凝土振動棒，極易拆板出現「蜂巢 (Honeycombing)」。',
        reply: '「師傅講得啱！我即刻影相發 RFI 問結構工程師轉唔轉得細石仔石屎（10mm Aggregate）或者微調間距！」'
      },
      {
        raw: '「頂你個肺！今朝仲拍心口話夠廿個人，轉頭又走晒數得返小貓三四隻！」',
        speaker: '老總（Site Agent）',
        actual: '分判商嚴重人手不足（Manpower Shortage），項目正面臨「甩期」風險。',
        reply: '立即準備每日工人簽到紀錄（Daily Labour Return），約判頭開追期會並出書面警告信留 Record！'
      },
      {
        raw: '「咪撚偷雞批英泥遮住個蜂巢呀！俾師爺篤穿大家一齊食死貓！」',
        speaker: '醒目師兄（Senior SE）',
        actual: '嚴禁未經批核私下修補混凝土結構缺陷！違規遮掩會變成重大誠信危機，全團隊受罰。',
        reply: '拉封條圍住條柱、影相記錄範圍，正規交 Non-shrink Grout 修補方案（Method Statement）等顧問批！'
      },
      {
        raw: '「屌你個頭阿明，成個下晝唔見人又匿喺泵房後面蛇王歎凍檸茶？！」',
        speaker: '管工（Foreman）',
        actual: '工友懷疑喺隱蔽處偷懶（Skiving on shift），要催促返回崗位。',
        reply: '幫手了解情況之餘，記住大熱天時先望一眼工友係咪中暑頭暈，安全同關懷並行！'
      }
    ],
    phrases: [
      {
        cantonese: '「師傅早晨！辛苦晒，陣間方便過嚟睇下個位嗎？」',
        jyutping: 'si1 fu6 zou2 san4! san1 fu2 saai3...',
        meaning: 'Good morning Master! Thanks for the hard work—mind taking a look at this spot when free?',
        when: '萬能破冰金句！無論協調任何工種都適用。'
      },
      {
        cantonese: '「唔該師兄，我啱啱入行，呢個位係咪要跟返一米平水做？」',
        jyutping: 'm4 goi1 si1 hing1, ngo5 ngaam1 ngaam1 jap6 hong4...',
        meaning: 'Excuse me senior, I’m new to the trade—should this spot follow the 1m FFL datum?',
        when: '大方承認係新人虛心請教，99% 老行尊反而會好樂意教你！'
      },
      {
        cantonese: '「多謝科文哥提點（屌醒我）！我即刻改返正佢！」',
        jyutping: 'do1 ze6 fo1 man4 go1 tai4 dim2...',
        meaning: 'Thanks Foreman for calling me out! I’ll fix it right away!',
        when: '喺地盤俾前輩爆粗鬧錯位時，唔好玻璃心——笑住接招即刻改，佢哋即刻當你係自己人！'
      },
      {
        cantonese: '「係呀師傅，今次張圖真係改到人都癲！我即刻幫你影齊相報 QS Claim 足 VO！」',
        jyutping: 'hai6 aa3 si1 fu6, gam1 ci3 zoeng1 tou4 zan1 hai6 goi2 dou3 jan4 dou1 din1...',
        meaning: 'Yeah Master, this revision is driving everyone crazy! I’ll document everything for QS to claim your VO!',
        when: '師傅因改圖爆粗發脾氣時嘅神級滅火句！'
      },
      {
        cantonese: '「我陣間發返封 Email 確認今日現場傾好嘅改動，方便大家跟進同留 Record。」',
        jyutping: 'ngo5 zan6 gaan1 faat3 faan1 fung1 email kok3 jing6...',
        meaning: 'I’ll send a quick email confirming today’s agreed site change so everyone has a clear record.',
        when: '職場防「食死貓」神句！禮貌又專業，幫自己同 QS 留齊證據。'
      },
      {
        cantonese: '「呢個位安全最緊要，我哋先圍好水馬／做好保護先開工。」',
        jyutping: 'ni1 go3 wai2 on1 cyun4 zeoi3 gan2 jiu3...',
        meaning: 'Safety first here—let’s set up the barriers/protection before starting.',
        when: '堅持安全底線時，以關心工友安全出發，唔會似捉痛腳。'
      }
    ],
    acronyms: [
      { code: 'RISC', full: 'Request for Inspection & Survey Check', zh: '收貨紙（工序驗收申請表）', cat: 'Site' },
      { code: 'RFI', full: 'Request for Information', zh: '工程查詢表（向則師／顧問問圖紙疑問）', cat: 'Design' },
      { code: 'VO', full: 'Variation Order', zh: '工程變更指令（改圖加做／減做計錢）', cat: 'Commercial' },
      { code: 'ELS', full: 'Excavation & Lateral Support', zh: '挖掘及側向承托（深基坑擋土支護）', cat: 'Civil' },
      { code: 'TTA', full: 'Temporary Traffic Arrangement', zh: '臨時交通安排（馬路封線擺水馬改道）', cat: 'Civil' },
      { code: 'FFL / SSL', full: 'Finished Floor Level / Structural Slab Level', zh: '完成地台面高度 / 結構石屎樓板面高度', cat: 'Drawing' },
      { code: 'CSD / BW', full: 'Combined Services Drawing / Builders’ Work', zh: '機電綜合排喉圖 / 建築預留洞口圖', cat: 'Drawing' },
      { code: 'AP / RSE / RGE', full: 'Authorized Person / Reg. Structural / Geotech Eng.', zh: '認可人士（大則）／註冊結構／註冊岩土工程師', cat: 'Statutory' },
      { code: 'BD / GEO', full: 'Buildings Dept / Geotechnical Engineering Office', zh: '屋宇署 / 土力工程處（斜坡與岩土把關）', cat: 'Statutory' },
      { code: 'RSS', full: 'Resident Site Staff (RE / ARE / IOW / WS)', zh: '駐地盤顧問團隊（收貨師爺團隊）', cat: 'People' },
      { code: 'RSO / SS', full: 'Registered Safety Officer / Safety Supervisor', zh: '註冊安全主任 / 安全督導員', cat: 'Safety' },
      { code: 'PTW', full: 'Permit to Work', zh: '高危工作許可證（密閉空間／吊運／高空）', cat: 'Safety' },
      { code: 'CNP', full: 'Construction Noise Permit', zh: '建築噪音許可證（晚間7點後／假期開工必備）', cat: 'Statutory' },
      { code: 'XP', full: 'Excavation Permit', zh: '掘路紙（路政署發出嘅公共道路挖掘許可）', cat: 'Civil' },
      { code: 'EOT', full: 'Extension of Time', zh: '工期延長申請（打風黑雨／業主改圖申請）', cat: 'Commercial' },
      { code: 'LD', full: 'Liquidated Damages', zh: '誤期賠償金（甩期按日罰款！）', cat: 'Commercial' },
      { code: 'DLP', full: 'Defects Liability Period', zh: '保修期／執漏保養期（通常完工後 12 個月）', cat: 'Commercial' },
      { code: 'NCR', full: 'Non-Conformance Report', zh: '不合格報告（嚴重品質問題例如大面積蜂巢）', cat: 'Quality' },
      { code: 'MS / RA', full: 'Method Statement & Risk Assessment', zh: '施工方案與風險評估（開工前必批文件）', cat: 'Safety' },
      { code: 'W/C Ratio', full: 'Water-Cement Ratio', zh: '水灰比（決定石屎強度同流動性嘅關鍵比例）', cat: 'Quality' }
    ]
  },

  quiz: [
    {
      scenario: '吊雞車正吊緊三噸鋼筋上天台，你戴住全新閃令令白帽低頭睇手機行咗入吊運禁區，科文隔住廿米爆粗大嗌：「喂！嗰個白帽戇鳩仔！咪撚企喺吊臂下面呀，想變肉餅呀？！」',
      question: '面對科文咁樣問候你，邊個先係最醒目又救命嘅現場反應？',
      options: [
        '企喺原地唔郁，大聲駁嘴：「屌你老味做咩鬧我？我大學畢業架！」',
        '即刻九秒九彈出吊運禁區，然後笑笑口多謝佢：「多謝科文哥屌醒我！下次一定望實唔會行入吊區！」',
        '即刻寫 Email 向 HR 投訴科文講粗口唔斯文，繼續喺吊臂下面覆 Message',
        '拎部手機出嚟反問佢：「科文哥，吊運禁區嘅英文係咩呀？」'
      ],
      answer: 1,
      explanation: '喺真實香港地盤，俾老師傅爆粗嗌你行開通常係「救你一命」！千祈唔好玻璃心——即刻彈出危險區再笑住講句「多謝屌醒我」，科文即刻覺得你醒目仔襟撈！'
    },
    {
      scenario: '大則啱啱又出第 7 版改圖，紮鐵判頭睇完當場拍枱爆粗：「屌你老味個則師係咪痴撚線？尋日先紮完五噸鐵今日又要拆過，玩鳩我哋班底呀？！」',
      question: '夾喺大則同判頭中間嘅你，應該點樣回應先拆得掂又唔會俾人圍屌？',
      options: [
        '串返佢：「屌，合約寫明你要跟圖做架嘛，做乜撚嘢喺度發脾氣？」',
        '順住佢條氣陪佢呻兩句：「係呀師傅，今次張圖真係改到人都癲！辛苦你哋班底，我即刻影齊返工相幫你報大計 (QS) Claim 足 VO 人工，唔會要你哋白做！」',
        '細細聲同佢講：「唔使跟新圖啦，我哋偷雞照舊落石屎咪冇人知囉！」',
        '扮收唔到電話即刻行入廁所蛇王兩個鐘'
      ],
      answer: 1,
      explanation: '高情商滿分示範！師傅鬧緊嘅係改圖唔係你，先企同一陣線體諒佢哋辛苦，再實際幫手影相留 Record 報 VO 錢，成個班底即刻服晒你！'
    },
    {
      scenario: 'IOW 師爺蹲喺度用拉尺一量，皺晒眉彈你張收貨紙：「呢邊條柱鋼筋保護層（Cover）得 30mm，圖紙要 40mm，執好晒墊餅先叫我再嚟收貨！」',
      question: '呢個時候你應該點回覆師爺？（小心唔好踩地雷！）',
      options: [
        '「屌你老味差嗰 10 毫米咋喎收貨佬！你咁得閒不如自己落嚟紮啦笨柒！」',
        '「唔好意思 X Sir，我哋預檢睇漏咗呢條邊！即刻叫紮鐵師傅補返 40mm 墊餅同執正條鋼筋，半個鐘後影相俾你再請你過嚟覆驗！」',
        '「唔緊要啦 X Sir，落完石屎冚住咗冇人見到嘅，快啲簽咗張 RISC 俾我收工啦！」',
        '「咁你直接簽唔合格囉，話知佢甩期食 LD！」'
      ],
      answer: 1,
      explanation: '千祈唔好揀 A（恭喜你獲得『全地盤公敵』稱號，以後師爺逐毫米度到你喊！）。大方認錯＋快速執正＋請師爺覆驗，先係專業工程師風範！'
    },
    {
      scenario: '落石屎落到一半，企喺三號柱旁邊嘅睇板師傅突然尖叫：「仆街呀！停撚咗個泵佢！條柱底條拉絲桿鬆咗開始脹肚爆板漏晒漿喇！」',
      question: '你喺現場聽到呢句爆粗急救呼叫，應該即刻做咩？',
      options: [
        '先嚴肅提醒師傅：「唔好意思師傅，地盤請保持禮貌唔好講『仆街』同『停撚咗』。」',
        '即刻跟佢大叫停泵減壓！叫釘板師傅加斜撐同拉桿頂實加固，同時通知科文處理漏出嚟嘅石屎！',
        '叫泵手照繼續開大馬力快啲灌滿佢算數',
        '即刻拎支震筆貼實塊爆緊嘅板狂震'
      ],
      answer: 1,
      explanation: '救命緊要過斯文！呢句「仆街呀停撚咗個泵佢」就係標準香港地盤「爆板 (Formwork Blowout)」一級警報！即刻停泵＋加撐加固，先救得返條柱！'
    },
    {
      scenario: '科文急急腳打電話畀你：「喂阿仔，聽朝九點準時落石屎，叫師爺過嚟收貨先，仲要預多兩支震筆，唔好拆板見到蜂巢到時俾人屌到開花呀！」',
      question: '科文其實叫你安排邊四樣嘢？',
      options: [
        '明早9點倒混凝土、請駐地盤監督驗收簽名、多備兩支混凝土振動棒、避免拆模後出現混凝土孔洞缺陷',
        '明早9點清理碎石、請建築師畫新圖、多買兩支油性筆、小心現場有蜜蜂築巢',
        '明早9點買兩包英泥、請三行師傅砌磚、帶齊士巴拿、叫工人唔好蛇王',
        '明早9點打電話問候師爺全家、買兩支電筆、幫科文買凍檸茶'
      ],
      answer: 0,
      explanation: '完美解碼！落石屎＝Pouring concrete、師爺收貨＝RSS/IOW sign-off、震筆＝Poker vibrator、蜂巢＝Concrete honeycombing。'
    },
    {
      scenario: '機電二判行過嚟同你打眼色：「喂阿仔，之前落樓板漏咗預留兩條冷氣喉位，我聽朝自己喺條結構大陣度 Core 兩個 150 厘窿得唔得呀？唔使話俾結構知啦！」',
      question: '作為醒目土木工程師，以下邊句回覆先夠堅定又救返成棟樓？',
      options: [
        '「得啦屌！話知佢斷唔斷主筋，你照鑽啦唔好煩我收工！」',
        '「咪撚亂嚟呀師傅！主陣亂 Core 鑽斷主筋成條陣會出事兼大家一齊坐監！一定要先掃描鋼筋位、交結構工程師 (RSE) 批核，同埋圍封樓下安全區先准開鑽！」',
        '「你靜靜雞夜晚七點後冇人見到先偷偷鑽啦！」',
        '「不如你用英泥沙批厚少少算數啦！」'
      ],
      answer: 1,
      explanation: '呢次用少少地道地盤語氣「咪撚亂嚟」反而啱晒！結構主陣亂 Core 窿係極高危大忌，一定要 Rebar Scanning + 結構書面批核 + 圍封樓下防石屎芯跌落！'
    },
    {
      scenario: '你巡樓板紮鐵（雙層鋼筋網），見到上面啲面鐵俾人踩到扁晒貼落底鐵，紮鐵判頭行埋嚟問係咪欠嘢。',
      question: '你應該叫紮鐵師傅補加邊一樣組件？（唔好講錯名俾人笑！）',
      options: [
        '「補多廿個水馬上去頂住啲鋼筋！」',
        '「補密啲鐵馬 (Rebar spacer chairs) 撐起上層面鐵，唔係落石屎一踩又扁晒！」',
        '「落多十個狗臂架扣實塊樓板！」',
        '「唔使搞咁多嘢啦屌，踩扁咪照落石屎囉！」'
      ],
      answer: 1,
      explanation: '冇錯！「鐵馬 (tit3 maa5)」先係撐起雙層鋼筋嘅馬凳筋！如果講咗「放水馬落樓板」，成個紮鐵班底會笑足你一年！'
    },
    {
      scenario: '結構圖紙上標明柱主筋係 `12T25`，箍筋係 `R10@150`。',
      question: '喺香港地盤同紮鐵師傅溝通時，`T25` 同 `R10` 分別點叫？',
      options: [
        '25厘圓鐵、10厘螺絲鐵',
        '25厘螺絲鐵（高拉力螺紋筋）、10厘圓鐵（光圓軟鋼筋）',
        '25條木方、10塊夾板',
        '「喂屌你睇唔明英文呀？自己查字典啦！」'
      ],
      answer: 1,
      explanation: '好精準！`T`（或舊制 `Y`）代表高拉力螺紋鋼筋，地盤叫「螺絲鐵」；`R` 代表光滑表面軟鋼筋，叫「圓鐵」。'
    },
    {
      scenario: '深基坑開挖正進行緊 ELS 工程，第一層泥土啱啱挖到設計深度，雞頭手問你：「使唔使順手挖深多兩米快啲收工呀？」',
      question: '根據香港岩土及 ELS 鐵律，你應該點答？',
      options: [
        '「好呀仆街，挖深啲慳返兩日工期，老總實讚我！」',
        '「千祈唔好超挖 (Over-excavate)！必須先燒焊裝好第一層鋼橫撐 (S1 Strut) 同做好 Pre-loading，再睇實沉降同測斜管監測數據先准挖下一層！」',
        '「順便拔埋旁邊啲鋼板樁出嚟重用啦！」',
        '「話知佢冧唔冧泥，我陣間放假唔關我事！」'
      ],
      answer: 1,
      explanation: '滿分土木常識！ELS 永遠係「先撐後挖」、嚴禁 Over-excavation，掘冧基坑連隔離條馬路都會一齊沉！'
    },
    {
      scenario: '老總開週會拍晒枱：「喂！邊個冇提早入紙攞掘路紙搞到下個月甩期，到時業主每日罰幾十萬 LD，唔好諗住推俾二判食死貓，邊個跟呢瓣就邊個孭飛！」',
      question: '翻譯成斯文人話，老總其實表達緊咩意思？',
      options: [
        '老總想請全隊人去食貓肉同睇戲',
        '警告大家必須提早遞交法定掘路申請，避免延誤里程碑引致誤期罰款，而且切忌搵替死鬼頂罪，負責人要承擔全責',
        '老總話下個月放假唔使返工',
        '老總叫大家將所有紙張倒入沙井'
      ],
      answer: 1,
      explanation: '完全聽懂老總密碼！「入紙」＝交申請、「甩期」＝延誤工期、「LD」＝誤期賠償、「食死貓」＝做替死鬼、「孭飛」＝承擔責任！'
    },
    {
      scenario: '業主代表巡地盤時口頭叫你加多兩道防水矮牆，笑住話：「小事啦，做住先唔使咁麻煩寫紙。」',
      question: '為咗避免日後業主「走數」唔認賬搞到你「食死貓」，邊個做法最醒目？',
      options: [
        '當面爆粗：「屌你老味你成日走數，唔落訂金我條毛都唔幫你砌！」',
        '微笑點頭話好，返寫字樓即日發確認電郵（CVI）/ RFI 留低黑紙白字紀錄，並影齊相交俾「大計 (QS)」報 VO 價！',
        '信到十足十，唔寫 Email 唔影相即刻叫泥水師傅做完就算',
        '叫泥水師傅自己上業主寫字樓追數'
      ],
      answer: 1,
      explanation: '笑面虎＋黑紙白字！面口客氣唔使當面開火，背後即日發 CVI Email + 影相交 QS 報 VO，既保關係又保公司錢袋！'
    },
    {
      scenario: '大熱天時 38°C 巡地盤，管工行到電錶房後面見到阿明攤喺紙皮上歎凍檸茶，大喝一聲：「屌你個老味阿明！成個下晝唔見人，又匿喺度做蛇王呀？！」',
      question: '科文句「做蛇王」同「屌你個老味」喺呢個場景代表咩？你跟喺旁邊又應該留意啲咩？',
      options: [
        '管工以為阿明偷偷養毒蛇，應該即刻報漁護署捉蛇',
        '話阿明返工期間偷懶躲清閒（「蛇王」），用粗口催佢返去開工；但作為醒目工程師亦要順便望下佢係咪酷熱中暑唔舒服，確保飲水休息安全',
        '叫阿明順便幫你買多杯凍檸茶一齊瞓到收工',
        '即刻衝上去搶佢杯凍檸茶倒落沙井'
      ],
      answer: 1,
      explanation: '地道又有人情味！聽得明「蛇王」＝偷懶，同時記得香港夏天地盤極易中暑，關心工友身體狀況先係好工程師！'
    },
    {
      scenario: '拆開四樓一條結構柱模板，發現柱腳有一大片「蜂巢」兼露晒石仔同鋼筋！二判判頭細細聲話：「阿仔，唔好揚出去呀，我叫泥水佬一陣批層英泥沙冚住佢咪靚仔晒囉！」',
      question: '面對判頭叫你「偷雞」遮住個蜂巢，你應該點答？',
      options: [
        '「好醒目呀判頭！快啲幫我批靚佢唔好俾師爺知，大家平安收工！」',
        '「千祈唔好偷雞批灰遮住！俾師爺敲穿會變嚴重誠信醜聞大家一齊食死貓！即刻圍好柱位影相記錄，正規交 Repair Method Statement 等顧問批用 Non-shrink Grout 修補！」',
        '「不如用油漆噴灰色遮住啲石仔就算啦！」',
        '「唔關我事，我聽日即刻辭職！」'
      ],
      answer: 1,
      explanation: '絕對底線！蜂巢偷雞批英泥遮掩係香港地盤頭號大忌，一旦俾師爺用鎚仔一敲穿即刻變重大醜聞，正規報批修補先係唯一生路！'
    },
    {
      scenario: '地盤掘地基遇上極硬花崗岩，挖泥斗完全掘唔郁，科文話：「屌，舊石硬過我條命，聽日即刻叫部 200 炮機落嚟打！」',
      question: '「炮機」即係咩機械？你仲要順便提科文留意香港邊條法例？',
      options: [
        '炮機＝挖掘機裝液壓破碎錘（Hydraulic Breaker）；要提佢冇 CNP（噪音許可證）晚上 7 點後及公眾假期嚴禁打石！',
        '炮機＝巨型抽風機；要提佢記得交電費',
        '炮機＝放煙花機器；要提佢申請消防紙',
        '炮機＝石屎車；要提佢記得加多兩包英泥'
      ],
      answer: 0,
      explanation: '專業！「雞頭」換破碎錘就係「炮機」，香港市區噪音條例管得極嚴，超時無牌開炮機隨時俾環保署告上法庭！'
    },
    {
      scenario: '你負責一個香港斜坡鞏固項目，鑽孔後插入防鏽長鋼筋並高壓灌水泥漿，穿過潛在滑動面穩定整座山坡。',
      question: '呢項香港土力工程處 (GEO) 最經典嘅護坡技術叫咩？',
      options: [
        '狗臂架 (Truss-out bracket)',
        '泥釘 (Soil Nail)',
        '連續牆 (Diaphragm Wall)',
        '水馬 (Water-filled barrier)'
      ],
      answer: 1,
      explanation: '全港斜坡皇牌——「泥釘 (nai4 deng1)」！灌漿後七日仲要抽樣做拉拔測試（Pull-out test）同裝石屎泥釘頭！'
    },
    {
      scenario: '啱啱入行第一日行出地盤，見到幾位紮鐵同泥水師傅正埋頭趕工，你想問佢哋借個位拉尺對返「一米平水」。',
      question: '以下邊句開場白最地道、最唔會俾人問候你全家？',
      options: [
        '「喂三行佬！咪撚阻住晒，行開俾我拉尺！」',
        '「收貨佬，快啲過嚟幫我托住條尺！」',
        '「師傅早晨！辛苦晒，唔該借借位度少少平水線呀！」',
        '「喂戇鳩仔，你砌到咁歪點交貨呀？」'
      ],
      answer: 2,
      explanation: '醒目！地盤見到任何手藝工友一律尊稱「師傅 (Si1 Fu6)」加句「早晨／辛苦晒」，如果講 A 或 D，分分鐘未出地盤閘已經上咗全場黑名單！😂'
    },
    {
      scenario: '中電聽朝九點嚟驗「牛房」，你行去睇一眼發現釘板二判將廿塊夾板同成堆木方塞到牛房門口連門都推唔開，大電師傅即刻爆粗：「屌你老味邊個撚樣塞住牛房門口？！」',
      question: '「牛房」入面其實裝緊咩設備？點解大電師傅激動到咁？',
      options: [
        '入面養住地盤吉祥物大黃牛，唔開門會餓死隻牛',
        '「牛房」＝高壓變壓器房 (Transformer Room，香港叫變壓器做火牛)！中電驗收唔合格全棟樓冇大電用，成個項目即刻甩期！',
        '入面裝住一桶桶牛奶水俾泥水佬批盪',
        '係老總專用來食牛肉飯嘅 VIP 休息室'
      ],
      answer: 1,
      explanation: '百發百中！「火牛」＝變壓器，「牛房」＝變壓器房 (TX Room)！中電／港燈交收條件極嚴，千祈唔好俾人當雜物倉塞住門口！'
    },
    {
      scenario: '落完大雨地盤臨時菲士箱入咗少少水，全層燈同電炮啪一聲全部「跳水氣掣」黑晒！有個心急分判提議：「喂阿仔，唔好煩啦，叫電工用條銅線頂死個水氣掣唔好俾佢跳咪開到工囉！」',
      question: '面對呢個「偷雞」建議，你應該點反應？',
      options: [
        '「好提議呀師傅！快啲頂死佢唔好阻住追期！」',
        '「痴撚線你想電死人一齊坐監呀？！水氣掣 (RCD) 係保命漏電斷路器，嚴禁 Bypass！即刻叫電工用他錶逐條路度下邊部機漏電換咗佢！」',
        '「倒兩桶乾英泥粉入個菲士箱度吸乾啲水啦！」',
        '「話知佢黑唔黑，叫大家開手機電筒摸黑開電鋸！」'
      ],
      answer: 1,
      explanation: '救人一命！水氣掣 (RCD / ELCB) 係最後一條防觸電防線，絕對嚴禁 Bypass 頂死！必須用「他錶」搵出漏電源頭！'
    },
    {
      scenario: '交樓前巡廁所，收樓師爺拎住支金屬伸縮棒敲廁所牆身瓷磚，突然發出「卜、卜、卜」清脆回響，佢即刻黑面：「呢幅牆十塊磚六塊空鼓卜卜脆！」',
      question: '「空鼓」即係出現咗咩建築飾面缺陷？點解咁大件事？',
      options: [
        '瓷磚顏色太鮮艷唔襯廁所門',
        '瓷磚背後英泥漿未填滿有空腔脫離牆身（Hollow Tiles），日後隨時爆裂整塊「甩瓦」砸傷業主，必須鑿除重鋪！',
        '牆身後面收埋咗個防煙門門鼓',
        '泥水師傅鋪磚時播緊打鼓音樂'
      ],
      answer: 1,
      explanation: '準確！「空鼓 (hung1 gu2)」就係瓷磚或批盪離殼中空，敲落去「卜卜脆」，係香港交樓驗收最常見嘅執漏大魔王！'
    },
    {
      scenario: '大電、冷氣同消防啱啱穿完晒啲喉管過樓板同防火牆預留洞口，聽日消防處 (FSD) 就嚟驗收，你發現啲窿口仲係空窿窿可以伸隻手過去隔籬房！',
      question: '你應該即刻吹雞安排 Builders’ Works 做邊兩步先過到消防關？',
      options: [
        '用報紙同皺紋膠紙貼住個窿油返白色油漆遮住佢',
        '按批核防火時效規格「封窿」並填實合格紅色「防火泥」(Fire-Stopping Sealant)，貼好編號貼紙影齊前後相片交紀錄！',
        '塞兩塊發泡膠入去再唧少少普通玻璃膠算數',
        '同消防處講「啲窿特登留嚟通風散熱嘅」'
      ],
      answer: 1,
      explanation: '滿分！過牆過板「留窿」穿完喉必須用合規格「防火泥／防火封堵」封實，唔係火燭時濃煙跨層蔓延兼消防處即刻肥你佬！'
    }
  ]
};

