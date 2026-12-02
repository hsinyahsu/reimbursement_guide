const decisionData = {
  'lecture-fee-external': {
    title: '演講/出席/審查費（非校內老師）',
    description: '支付給受邀演講者、講師或外部專家的授課與演講/出席費用。',
    options: [{
      name: '演講/出席費/審查費',
      docs: ['支出憑證黏存單', '演講邀請或議程', '講師資料', '領據文件', '建檔文件（匯款通知書＋存摺封面影本，僅無建檔講者需要）'],
      steps: [
        '確認演講活動與講者身份：至領據專家系統－校外人員稅籍資料維護查詢，有資料＝曾建檔，無資料＝無建檔',
        '黏存單作法：主計系統－新增酬勞，新增完後用請購編號進領據專家系統－領據列印，印出工提二代健保的費用，再進主計系統－新增非酬勞（公提健保的受款人要填 NTHU44），最後把兩個請購單號（酬勞＆公提健保）進領據專家系統－領據列印，列印出來，會有一張兩頁的黏存單，老師簽名、所長簽名，送主計完工',
        '有建檔講者：講者在領據文件上簽名，主計系統做好黏存單，再到領據專家系統－領據資料維護填妥內容並列印領據，領據與黏存單一起送主計室',
        '無建檔講者：先跟講者索取匯款通知書與存摺封面影本，送到出納組建檔（不須所長簽名），約兩三天後建檔完成，即可在領據專家系統－校外人員稅籍資料維護中填妥講者資料，接著同「有建檔講者」流程送出'
      ],
      tips: '有建檔與無建檔的差別只在於建檔本身，曾經在清大建過檔的講者就永遠不用再建一次檔；若講者剛好是 EMBA 學員、已有學號，也不用另外建檔，可以先問清楚有沒有人剛好是 EMBA 學員。'
    }]
  },
  'lecture-fee-internal': {
    title: '演講/出席/審查費（校內老師）',
    description: '支付給校內編制內老師的出席/審查費用。',
    options: [{
      name: '出席/審查費',
      docs: ['這個路徑會從老師的校務系統的電子表單出發，不需要做紙本文件'],
      steps: [
        '確認老師為校內的編制內老師',
        '若報帳對象是校內老師，需從老師的校務系統－電子表單－計畫－新增共同主持人',
        '填妥新增共同主持人的頁面，以共同主持人的月薪支付其他老師酬勞'
      ],
      tips: '校內老師的酬勞給付方式比較特別，如果有其他更特別的需求，請直接洽詢主計室！'
    }]
  },
  meal: {
    title: '餐食',
    description: '用餐費用。基本上所有計畫都以 1 人報支 120 元用餐額度為準，但有時候計畫內會有特殊的餐費支出（有些計畫會編特定場合且額度更高的用餐額度）。',
    options: [{
      name: '餐食',
      account: '3206（食品）',
      docs: [
        '發票或收據（清大統編、學校名稱、日期）',
        '手寫收據：完全不能修改，如果有錯就要重新開一張；項目都要寫清楚（日期、餐點、金額、總額等）；數字大寫要先查清楚寫法，不然寫壞就整張沒救',
        '支出憑證黏存單：人數、時間、地點、事由，請全部寫清楚'
      ],
      tips: [
        '每個計畫對飲品的管制不太一樣，如果不確定能不能報可以先送送看。',
        '有時候會超出用餐金額上限，例如 10 人金額上限是 1200，但用餐總費用是 1300，這時只需要在黏存單的發票金額旁邊寫上「實支：1200」，並且在主計系統都以 1200 核銷就可以了！'
      ]
    }]
  },
  'office-supplies': {
    title: '辦公室用品／文具',
    description: '基本上老師會買的小東西都算是辦公事務用品，像是文件夾、訂書針、中性筆等，重要的是，金額一定要小於 6000，物品要申報到保管組，申報不難但也會絕望！',
    options: [{
      name: '辦公室用品／文具',
      account: '3201（辦公事務用品）',
      docs: ['發票（需有統編、學校名稱、日期）', '支出憑證黏存單'],
      tips: '這是很簡單的報帳，要心存感激的報辦公事務用品。'
    }]
  },
  'ink-cartridge': {
    title: '墨水、墨水匣、碳粉匣',
    description: '基本上老師會買的小東西都算是辦公事務用品，像是文件夾、訂書針、中性筆等，重要的是，金額一定要小於 6000，物品要申報到保管組，申報不難但也會絕望！',
    options: [{
      name: '墨水、墨水匣、碳粉匣',
      account: '3201（辦公事務用品）',
      reason: '墨水算是特殊耗材，需要到保管組申報，但這個申報很 easy，不要太緊張。',
      docs: ['發票', '支出憑證黏存單', '特定消耗品申報單'],
      steps: [
        '先做好支出憑證黏存單',
        '在老師的校務系統－新增財務申報－特定消耗品登陸－新增，全部填完即申報完成',
        '申報完之後列印兩份出來，申報單、黏存單共三份一起送件',
        '先會保管組再送主計室'
      ],
      tips: '暫無。'
    }]
  },
  'item-6000-9999': {
    title: '價格區間 6000–9999 的物品',
    description: '基本上老師會買的小東西都算是辦公事務用品，像是文件夾、訂書針、中性筆等，重要的是，金額一定要小於 6000，物品要申報到保管組，申報不難但也會絕望！',
    options: [{
      name: '6000–9999 的物品',
      account: '3201（辦公事務用品）',
      reason: '價格區間在 6000–9999 的東西，這個申報小痛苦。',
      docs: ['發票', '支出憑證黏存單', '物品申報單'],
      steps: [
        '先做好支出憑證黏存單',
        '在老師的校務系統－新增財務申報－物品申報－新增，全部填完即申報完成',
        '申報完之後列印兩份出來，申報單、黏存單共三份一起送件',
        '先會保管組再送主計室'
      ],
      tips: [
        '在物品申報單裡面遇到不會填的，請先看右上角的填表說明；仍不會填的話，請直接求救保管組，不要自己亂填，不然退件會退到昏頭！！！',
        'PChome 的全名是「網路家庭國際資訊股份有限公司」。',
        '財產中文名稱就不要出現英文，反之亦同。',
        '經費來源代碼同經費代號，類似「114M10……」的計畫就會是 M 類計畫，經費代號就會是「M」開頭。'
      ]
    }]
  },
  'property-10000-plus': {
    title: '價格區間 10000 以上的財產',
    description: '基本上老師會買的小東西都算是辦公事務用品，像是文件夾、訂書針、中性筆等，重要的是，金額一定要小於 6000，物品要申報到保管組，申報不難但也會絕望！',
    options: [{
      name: '10000 以上的財產',
      account: '待確認',
      reason: '價格區間在 10000 以上的東西，這個申報中等痛苦。',
      docs: ['發票', '支出憑證黏存單', '財產申報單'],
      steps: [
        '先做好支出憑證黏存單',
        '在老師的校務系統－新增財產申報－財產申報－新增，全部填完即申報完成',
        '申報完之後列印兩份出來，申報單、黏存單共三份一起送件',
        '先會保管組再送主計室'
      ],
      tips: [
        '在財產申報單裡面遇到不會填的，請先看右上角的填表說明；仍不會填的話，請直接求救保管組，不要自己亂填，不然退件會退到昏頭！！！',
        'PChome 的全名是「網路家庭國際資訊股份有限公司」。',
        '財產中文名稱就不要出現英文，反之亦同。',
        '經費來源代碼同經費代號，類似「114M10……」的計畫就會是 M 類計畫，經費代號就會是「M」開頭。'
      ]
    }]
  },
  'software-with-id': {
    title: '電腦軟體服務費with清大統編',
    description: '想像的到的電腦軟體，像是各種 AI、Adobe、統計軟體等。',
    options: [{
      name: '電腦軟體服務費with清大統編',
      account: '2810（電腦軟體服務費）',
      docs: [
        '發票（需有統編、學校名稱、日期）',
        '支出憑證黏存單',
        '若為國外廠商以外幣結帳（如 AI 軟體），需向老師索取信用卡刷卡證明，證明上會顯示台幣金額（訂單金額＋國外刷卡手續費），可用台幣金額直接報帳，需另附信用卡刷卡明細'
      ],
      tips: '記得將訂閱期間與訂閱必要性寫清楚。'
    }]
  },
  'software-no-id': {
    title: '電腦軟體服務費without清大統編',
    description: '想像的到的電腦軟體，像是各種 AI、Adobe、統計軟體等。',
    options: [{
      name: '電腦軟體服務費without清大統編',
      account: '2810（電腦軟體服務費）',
      docs: [
        '發票（需有統編、學校名稱、日期），若廠商無法提供統編（如 remarkable 等），需另附支出證明單（詳見表單，需老師簽名）',
        '支出憑證黏存單',
        '信用卡刷卡明細（若為外幣結帳，以台幣金額報帳）',
        '支出證明單（需老師簽名）'
      ],
      tips: '記得將訂閱期間與訂閱必要性寫清楚；支出證明單的承辦人欄位也需要老師簽名。'
    }]
  },
  'international-travel': {
    title: '國外差旅',
    description: '國外差旅是報帳中規定最複雜的一環，國外差旅做順了，基本上報帳就海闊天空了（?）',
    options: [{
      name: '國外差旅費',
      reason: '出國執行研究、參加國際會議等產生的機票、住宿、日支生活費等支出，屬於國外差旅費，不可報成業務費。',
      docs: [
        '國外差旅費自我檢核表（送件前逐一確認文件備齊）',
        '支出憑證黏存單',
        '國外差旅費報告表',
        '機票、住宿、交通等原始憑證與登機證',
        'conference 邀請函或會議議程',
        '出國報告（校務系統上傳，含繳交日期）',
        '匯率證明（出國前一天台銀賣出即期匯率水單）',
        '如跨計畫分攤需另附支出科目分攤表',
        '會計事項申請單（六合一表單，用途包含申請漫遊簽證、老師升艙、因公務搭計程車、搭外籍航班等）'
      ],
      steps: [
        '老師回國後會給一疊國外差旅的單據',
        '<button type="button" class="example-hover">將尺寸小於 A4 的單據貼在 A4 空白紙上（點一下看範例）<span class="hover-preview"><img src="圖片/國外差旅單據黏貼範例.jpg" alt="登機證黏貼在 A4 紙上範例（個資已模糊處理）"></span></button>',
        '進自己的校務系統－國外差旅費，輸入老師員編，點選出差內容依序填寫',
        '依老師行程分成三段：啟程（如 9/6–9/6，填該趟啟程時的交通費及辦公費）、行程內容（如 9/7–9/10，因有日支費，基本上不會有交通費及辦公費）、回程（如 9/11–9/11，填回程時的交通費及辦公費）',
        '國外差旅費填報完成後，至主計系統新增國外差旅，於用途說明下方「匯入出差系統摘要」帶入填好的國外差旅費，繼續填下面的清單內容',
        '<button type="button" class="example-hover">列印國外差旅費報告書、支出憑證黏存單（點一下看範例）<span class="hover-preview"><img src="圖片/國外差旅報告書黏存單範例.jpg" alt="國外差旅費報告書與支出憑證黏存單範例（金額已模糊處理）"></span></button>，經老師簽章後送人事室、主計室'
      ],
      extra: {
        label: '分攤表',
        items: [
          '<button type="button" class="example-hover">分攤表的範例（詳見表格，點一下看預覽）<span class="hover-preview"><img src="圖片/分攤表範例.jpg" alt="分攤表範例（金額與計畫代碼已馬賽克處理）"></span></button>',
          '有時候一次出國會分成數個計畫報支，需要附上分攤表',
          { label: '小叮嚀：', items: [
              '比較複雜的分攤表，類似行程內容會分攤不同計畫支付（例如 A 計畫支 9/7、8，B 計畫支 9/9、10，這時候在行程內容中就要分成兩段計算日支費）',
              '如果用很多不同計畫分攤，每個計畫對國外差旅的要求不同，例如國科會不支禮品費及保險費，做分攤表時要仔細歸類哪個計畫可以分攤哪些內容'
            ] }
        ]
      },
      tips: '國外差旅真的非常複雜、非常多小毛病，被退件不要灰心，常做就會比較順。'
    }]
  },
  'domestic-travel': {
    title: '國內差旅',
    description: '做過國外差旅會覺得國內差旅堪比天堂，先恭喜你來到天堂 XD',
    options: [{
      name: '國內差旅費',
      docs: [
        '出差旅費申請表（差勤系統列印）',
        '支出憑證黏存單（主計室系統列印）',
        '各種交通費票根',
        '交通費刷卡紀錄，如果沒有刷卡紀錄就要去下載高鐵／火車／捷運票價表'
      ],
      steps: [
        '老師會先給交通費單據',
        '前往老師的校務系統－差勤系統－費用申請－出差旅費申請表，勾選出差日期，填妥交通費與雜費（均一價 400 元）',
        '列印國內出差報告表及做好支出憑證黏存單，<button type="button" class="example-hover">將出差報告表貼到黏存單（點一下看範例）<span class="hover-preview"><img src="圖片/國內差旅黏存單範例.jpg" alt="出差報告表貼到黏存單範例（個資已模糊處理）"></span></button>',
        '老師簽名後，先會人事室再到主計室'
      ],
      tips: '雜費一天 400 元（無論半天或一天），但研討會不得支用雜費；老師自行開車的公里數用 Google Maps 上的距離計算，要截圖 Google Maps 以茲證明。'
    }]
  }
};

decisionData['salary-personnel'] = {
  title: '薪水_人事費',
  description: '特色：報支方式簡單，報一次可以支整段工作期間。',
  options: [{
    name: '薪水_人事費',
    reason: '老師想給月薪 & 計畫的核定清單內有人事費。',
    docs: ['研發處獎助生學習計畫書（詳見表單）'],
    steps: [
      '跟老師確認要用哪個計畫支薪水',
      '核對計薪期間與金額',
      '學生在校務系統－助理登錄系統中填妥資料（人事室人員處理表、獎助生）、上傳研發處學習計畫書',
      '在老師的校務系統－助理審核系統送出審核即完成'
    ],
    tips: '因為這個方式的審核速度很快，一定要在助理審核系統中仔細確認輸入日期和薪水有沒有錯。'
  }]
};

decisionData['salary-accounting'] = {
  title: '薪水_主計室領據',
  description: '前幾次很絕望，但是做久就習慣了。',
  options: [{
    name: '薪水_主計室領據',
    reason: '計畫沒編人事費、或人事費更動超麻煩的計畫（教育部）、或老師突發奇想想要支薪、或老師原本就想用時薪支小額薪水。',
    docs: [
      '研發處獎助生學習計畫書（詳見表單）',
      '支出憑證黏存單（主要是創造領據資料維護中的請購編號，一定要先做這一步，但不須把這張單據送出）',
      '<button type="button" class="example-hover">列印出來的領據（這個是真的要送到主計室的，點一下看預覽）<span class="hover-preview"><img src="圖片/領據範例.png" alt="領據列印範例（個資已馬賽克處理）"></span></button>'
    ],
    steps: [
      '跟老師確認要用哪個計畫支薪水',
      '核對計薪期間與金額',
      '讓同學在校務系統－助理登錄系統中填妥資料（主計室領據、獎助生）、上傳研發處學習計畫書',
      '在老師的校務系統－助理審核系統送出審核',
      '審核完成後，學生要自己開卡，即在自己的校務資訊系統－臨時工時登錄系統新增工作時數',
      '進領據專家系統－時數申報系統－臨時工時登錄系統，核可學生開卡的時數',
      '再到主計系統做酬勞領據',
      '核可後到領據專家系統－領據資料維護，把該填的東西填好',
      '填好後在領據專家系統－領據列印，把領據印出來',
      '把領據送到主計室'
    ],
    tips: '列印出來的領據需要學生與老師簽名，但如果學生不在，可以寫或蓋「逕付受款人」的印章加快程序。'
  }]
};

const decisionTypeMap = {
  compensation: { source: 'lecture-fee-external' },
  office: { source: 'office-supplies' },
  software: { source: 'software-with-id' }
};

const searchInput = document.querySelector('#searchInput');
const categoryTabsEl = document.querySelector('#categoryTabs');
const faqListEl = document.querySelector('#faqList');
const resultCount = document.querySelector('#resultCount');
const emptyState = document.querySelector('#emptyState');
const toast = document.querySelector('#toast');
const decisionTitle = document.querySelector('#decisionTitle');
const decisionDescription = document.querySelector('#decisionDescription');
const decisionOptions = document.querySelector('#decisionOptions');
const documentButtons = [...document.querySelectorAll('.document-button')];
const subtypeButtons = [...document.querySelectorAll('.subtype-button')];
const compensationPicker = document.querySelector('#compensationPicker');
const officePicker = document.querySelector('#officePicker');
const softwarePicker = document.querySelector('#softwarePicker');

// 分類標籤：要新增/刪除分類，改這裡就好（標籤文字與順序），下面 faqData 的題目再標上對應分類 key 即可。
// 沒有任何題目用到的分類，標籤不會顯示；全新分類 key 只要出現在 faqData 裡，也會自動出現對應標籤。
const categoryLabels = {
  overseas: '國外差旅相關',
  salary: '薪資相關',
  taxi: '計程車相關',
  special: '特殊情況'
};

// FAQ 題庫：要新增/刪除題目，直接增減這個陣列就好，題號、分類標籤數字都會自動重算，不用手動對數字。
const faqData = [
  { category: 'overseas', question: '出國前一定要先申請差旅嗎？', answer: '這個老師都會自己處理好，不用擔心！', keywords: '出國 申請 事前 老師處理' },
  { category: 'overseas', question: '外幣支出要用哪一天的匯率？', answer: '刷卡支出以信用卡帳單上的新臺幣金額為準；現金支付則以現金賣出。每一筆支出請標示原幣別、金額與換算依據（小數點後兩位、四捨五入），避免日後查核困難。（只要要換算匯率的，全都要附上台灣銀行的匯率表）', keywords: '匯率 外幣 換匯 現金賣出 台灣銀行' },
  { category: 'overseas', question: '住宿費需要附哪些證明？', answer: '請附住宿發票或收據、訂房明細及付款證明。', keywords: '住宿 飯店 發票 訂房' },
  { category: 'overseas', question: '回國後多久要完成報帳？', answer: '請於回國後 10 個工作日內完成差旅費報告表與附件整理，送交主管簽核。逾期可能影響帳務結算，若有特殊原因請事先向行政窗口說明。', keywords: '報帳期限 核銷 回國 10天' },
  { category: 'overseas', question: '電子發票可以直接上傳嗎？', answer: '要列印成紙本。並且列印出來的電子發票老師需要在上面簽名或蓋章，會計意義是老師承諾這張發票只會用這一次。', keywords: '電子發票 收據 紙本 簽名' },
  { category: 'overseas', question: '一趟出差有多個專案，要怎麼分攤？', answer: '詳閱國外差旅－分攤（見上方判斷器「國外差旅」內容）。', keywords: '分攤表 專案 國外差旅' },
  { category: 'overseas', question: '收據遺失了，還能申請嗎？', answer: '填寫「支出證明單」，附上刷卡紀錄或付款截圖。', keywords: '遺失 收據 支出證明單 刷卡紀錄' },
  { category: 'overseas', question: '因公取消或改票，手續費可以報嗎？', answer: '特殊情況請直接洽詢負責該業務的主計室人員。', keywords: '取消 改票 退票 手續費 主計室' },
  { category: 'salary', question: '同學的薪資何時入帳？', answer: [
      '人事費薪資：人事費會在年初或期初報支，例如 1 月時就報 1–6 月的薪水，若在 1 月前完成報帳程序，同學 1 月做滿一個月後，2/15 會入帳 1 月的薪水。',
      '人事費補發薪資：來不及在核帳前完成報帳程序時會有「補發」環節，例如 1 月薪水在 2 月初才報完，來不及在 2/15 前審核出帳，就會在 3/1 補發 1 月薪水；若 2 月仍有薪水，會在 3/15 收到 2 月薪水。',
      '時薪待補。'
    ], keywords: '薪資 入帳 補發 人事費 時薪' },
  { category: 'salary', question: '同學要怎麼知道自己有沒有領到錢？', answer: [
      '刷簿子（基本上自己要有網銀或刷簿子的習慣）。',
      '時薪查詢：校務資訊系統－出納傳票付款查詢－匯款明細查詢。',
      '月薪查詢：校務資訊系統－所得相關查詢－月所得查詢。',
      '注意！以上三種查詢都是薪水入帳才查得到，如果還沒入帳，可以參考上一題推敲入帳時間。'
    ], keywords: '查詢 入帳 匯款明細 月所得 網銀' },
  { category: 'taxi', question: '什麼時候可以搭計程車？', answer: [
      '通勤時間已沒有大眾運輸時。',
      '出差地偏遠沒有大眾運輸時。',
      '老師的公務繁忙到沒辦法等候大眾運輸時。',
      '基本上有大眾就搭大眾運輸，萬不得已沒有大眾運輸才搭計程車，且要寫六合一表單。'
    ], keywords: '計程車 大眾運輸 六合一表單' },
  { category: 'taxi', question: '計程車報帳科目？', answer: [
      '國外差旅－國內計程車：大眾運輸費',
      '國外差旅－國外計程車：雜費',
      '國內差旅：交通費－汽車/捷運'
    ], keywords: '計程車 科目 大眾運輸費 雜費 交通費' }
];

let activeCategory = 'all';
let faqItems = [];
let categoryButtons = [];
let toastTimer;

function renderListItems(items) {
  return items
    .map((item) =>
      typeof item === 'string'
        ? `<li>${item}</li>`
        : `<li>${item.label}<ul>${renderListItems(item.items)}</ul></li>`
    )
    .join('');
}

function renderDecision(documentKey) {
  const mapped = decisionTypeMap[documentKey];
  const current = decisionData[mapped?.source || documentKey];
  if (!current) return;

  decisionTitle.textContent = current.title;
  decisionDescription.textContent = current.description;

  decisionOptions.innerHTML = current.options
    .map(
      (option) => `
        <article class="decision-card">
          <div class="decision-card-head">
            <h4>${option.name}</h4>
            <span class="chip">推薦項目</span>
          </div>
          ${option.account ? `<p class="account-line"><strong>會計科目：</strong>${option.account}</p>` : ''}
          ${option.reason ? `<p><strong>判斷理由：</strong> ${option.reason}</p>` : ''}
          <div class="mini-list">
            <span>必要文件</span>
            <ul>
              ${option.docs.map((doc) => `<li>${doc}</li>`).join('')}
            </ul>
          </div>
          ${option.steps ? `
          <div class="mini-list">
            <span>流程步驟</span>
            <ol>
              ${option.steps.map((step) => `<li>${step}</li>`).join('')}
            </ol>
          </div>` : ''}
          ${option.extra ? `
          <div class="mini-list">
            <span>${option.extra.label}</span>
            <ul>
              ${renderListItems(option.extra.items)}
            </ul>
          </div>` : ''}
          <div class="tip-box">${Array.isArray(option.tips)
            ? `<ol class="tip-list">${option.tips.map((tip) => `<li>${tip}</li>`).join('')}</ol>`
            : option.tips}</div>
        </article>
      `
    )
    .join('');
}

documentButtons.forEach((button) => {
  button.addEventListener('click', () => {
    documentButtons.forEach((item) => item.classList.toggle('active', item === button));
    compensationPicker.hidden = button.dataset.document !== 'compensation';
    officePicker.hidden = button.dataset.document !== 'office';
    softwarePicker.hidden = button.dataset.document !== 'software';
    renderDecision(button.dataset.document);
  });
});

subtypeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const group = button.closest('.subtype-picker');
    group.querySelectorAll('.subtype-button').forEach((item) => item.classList.toggle('active', item === button));
    renderDecision(button.dataset.document);
  });
});

renderDecision('lecture-fee-external');

// ===== 圖片燈箱：點範例連結 → 全畫面顯示圖片，Esc / 點背景 / ✕ 關閉 =====
const lightbox = document.createElement('dialog');
lightbox.className = 'lightbox';
lightbox.setAttribute('aria-label', '範例圖片');
lightbox.innerHTML = `
  <button type="button" class="lightbox-close" aria-label="關閉">×</button>
  <figure class="lightbox-figure">
    <img src="" alt="">
    <figcaption></figcaption>
  </figure>`;
document.body.appendChild(lightbox);
const lightboxImg = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('figcaption');

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightboxCaption.textContent = alt;
  lightbox.showModal();
}

// ===== 側邊抽屜：點範例連結 → 圖片從左側滑出，可邊看步驟邊對照 =====
// 抽屜開著時點別的範例會直接換圖；點抽屜裡的圖片 → 開燈箱看大圖
const drawer = document.createElement('aside');
drawer.className = 'example-drawer';
drawer.setAttribute('aria-label', '範例圖片');
drawer.setAttribute('aria-hidden', 'true');
drawer.innerHTML = `
  <div class="drawer-head">
    <span class="drawer-title">範例</span>
    <button type="button" class="drawer-close" aria-label="關閉範例">×</button>
  </div>
  <button type="button" class="drawer-zoom" aria-label="放大圖片">
    <img src="" alt="">
  </button>
  <p class="drawer-caption"></p>
  <p class="drawer-hint">點圖片可放大 · Esc 關閉</p>`;
document.body.appendChild(drawer);
const drawerImg = drawer.querySelector('img');
const drawerCaption = drawer.querySelector('.drawer-caption');
let activeTrigger = null;

function openDrawer(trigger) {
  const sourceImg = trigger.querySelector('.hover-preview img');
  if (!sourceImg) return;
  drawerImg.src = sourceImg.getAttribute('src');
  drawerImg.alt = sourceImg.alt;
  drawerCaption.textContent = sourceImg.alt;
  if (activeTrigger) activeTrigger.classList.remove('is-active');
  activeTrigger = trigger;
  trigger.classList.add('is-active');
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeDrawer() {
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  if (activeTrigger) {
    activeTrigger.classList.remove('is-active');
    activeTrigger.focus();
    activeTrigger = null;
  }
}

decisionOptions.addEventListener('click', (event) => {
  const trigger = event.target.closest('.example-hover');
  if (!trigger) return;
  // 再點一次同一個連結 → 收起抽屜
  if (trigger === activeTrigger && drawer.classList.contains('is-open')) closeDrawer();
  else openDrawer(trigger);
});

drawer.querySelector('.drawer-close').addEventListener('click', closeDrawer);
drawer.querySelector('.drawer-zoom').addEventListener('click', () => {
  openLightbox(drawerImg.getAttribute('src'), drawerImg.alt);
});
document.addEventListener('keydown', (event) => {
  // 燈箱開著時，Esc 只關燈箱，抽屜保留
  if (event.key === 'Escape' && !lightbox.open && drawer.classList.contains('is-open')) closeDrawer();
});

// 點圖片以外的地方（背景、說明文字、✕）都關閉
lightbox.addEventListener('click', (event) => {
  if (event.target !== lightboxImg) lightbox.close();
});
lightbox.addEventListener('close', () => { lightboxImg.src = ''; });

function renderCategoryTabs() {
  const counts = { all: faqData.length };
  Object.keys(categoryLabels).forEach((cat) => { counts[cat] = 0; });
  faqData.forEach((item) => { counts[item.category] = (counts[item.category] || 0) + 1; });

  const tabs = [`<button class="category active" data-category="all" role="tab" aria-selected="true">全部 <span>${counts.all}</span></button>`];
  Object.keys(categoryLabels).forEach((cat) => {
    if (counts[cat] > 0) {
      tabs.push(`<button class="category" data-category="${cat}" role="tab" aria-selected="false">${categoryLabels[cat]} <span>${counts[cat]}</span></button>`);
    }
  });
  categoryTabsEl.innerHTML = tabs.join('');
}

function renderFaqList() {
  faqListEl.innerHTML = faqData
    .map((item, index) => {
      const num = String(index + 1).padStart(2, '0');
      const answerHtml = Array.isArray(item.answer)
        ? `<ul>${item.answer.map((line) => `<li>${line}</li>`).join('')}</ul>`
        : `<p>${item.answer}</p>`;
      return `
        <article class="faq-item" data-category="${item.category}" data-keywords="${item.keywords}">
          <button class="faq-question" type="button" aria-expanded="false"><span><b>${num}</b> ${item.question}</span><i>＋</i></button>
          <div class="faq-answer" hidden>${answerHtml}</div>
        </article>
      `;
    })
    .join('');
}

function bindFaqInteractions() {
  faqItems = [...document.querySelectorAll('.faq-item')];
  categoryButtons = [...document.querySelectorAll('.category')];

  categoryButtons.forEach((button) => {
    button.addEventListener('click', () => {
      // 點任何分類 = 想換個角度看 → 解開搜尋，只用分類篩選
      searchInput.value = '';
      setCategory(button.dataset.category);
      filterFaqs();
    });
  });

  document.querySelectorAll('.faq-question').forEach((question) => {
    question.addEventListener('click', () => {
      const item = question.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      question.setAttribute('aria-expanded', String(isOpen));
      item.querySelector('.faq-answer').hidden = !isOpen;
    });
  });
}

function setCategory(category) {
  activeCategory = category;
  categoryButtons.forEach((button) => {
    const isActive = button.dataset.category === category;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-selected', String(isActive));
  });
}

// ===== 搜尋狀態：讓使用者在 FAQ 區也看得到「目前正在搜尋什麼」，並能一鍵清除 =====
// 1. 分類標籤下方的「搜尋「xxx」✕」標籤（只在有搜尋時出現）
const searchStatus = document.createElement('div');
searchStatus.className = 'search-status';
searchStatus.hidden = true;
searchStatus.innerHTML = `
  <button type="button" class="search-chip" aria-label="清除搜尋">
    搜尋「<span class="search-chip-text"></span>」<span class="search-chip-x" aria-hidden="true">✕</span>
  </button>`;
categoryTabsEl.insertAdjacentElement('afterend', searchStatus);
const searchChipText = searchStatus.querySelector('.search-chip-text');

// 3. 找不到結果時，給一個「顯示全部問題」的出口
emptyState.insertAdjacentHTML('beforeend', '<br><button type="button" class="empty-reset">清除搜尋，顯示全部問題</button>');

function clearSearch() {
  searchInput.value = '';
  setCategory('all');
  filterFaqs();
}

searchStatus.querySelector('.search-chip').addEventListener('click', () => {
  clearSearch();
  categoryButtons[0]?.focus(); // 焦點回到「全部」，鍵盤使用者不會迷路
});
emptyState.querySelector('.empty-reset').addEventListener('click', () => {
  clearSearch();
  categoryButtons[0]?.focus();
});

function filterFaqs() {
  const rawQuery = searchInput.value.trim();
  const query = rawQuery.toLowerCase();

  // 搜尋標籤：有搜尋才顯示
  searchStatus.hidden = !rawQuery;
  searchChipText.textContent = rawQuery;

  // 4. 熱門搜尋：目前選中的那顆變色
  document.querySelectorAll('.quick-search').forEach((button) => {
    const isOn = !!rawQuery && button.dataset.search === rawQuery;
    button.classList.toggle('is-active', isOn);
    button.setAttribute('aria-pressed', String(isOn));
  });

  let visibleCount = 0;
  faqItems.forEach((item) => {
    const matchesCategory = activeCategory === 'all' || item.dataset.category === activeCategory;
    const searchableText = `${item.textContent} ${item.dataset.keywords}`.toLowerCase();
    const matchesSearch = !query || searchableText.includes(query);
    const shouldShow = matchesCategory && matchesSearch;
    item.hidden = !shouldShow;
    if (shouldShow) visibleCount += 1;
  });
  resultCount.textContent = `${visibleCount} 個問題`;
  emptyState.hidden = visibleCount !== 0;
}

renderCategoryTabs();
renderFaqList();
bindFaqInteractions();
filterFaqs();

function scrollToFaq() {
  document.querySelector('#faq').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// 頂部搜尋列是「全站搜尋」：開始搜尋時分類自動回到「全部」，避免只在某個分類裡找
function searchAllCategories() {
  if (searchInput.value.trim() && activeCategory !== 'all') setCategory('all');
}
searchInput.addEventListener('input', () => {
  searchAllCategories();
  filterFaqs();
});
searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    filterFaqs();
    scrollToFaq();
  }
});
document.querySelectorAll('.quick-search').forEach((button) => {
  button.addEventListener('click', () => {
    // 4. 再點一次已選中的熱門搜尋 → 取消搜尋（像開關一樣）
    if (searchInput.value.trim() === button.dataset.search) {
      clearSearch();
      return;
    }
    searchInput.value = button.dataset.search;
    searchInput.focus();
    searchAllCategories();
    filterFaqs();
    scrollToFaq();
  });
});

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput.focus();
  }
});

document.querySelectorAll('[data-toast]').forEach((button) => {
  button.addEventListener('click', () => {
    toast.textContent = button.dataset.toast;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
  });
});
