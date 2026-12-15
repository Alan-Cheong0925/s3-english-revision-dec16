// Unit 3 & Appendix 5 Complete Study Knowledge Base
// 涵蓋 IMG_0003 (p.27), IMG_0004 (p.28), IMG_0005 (p.29), IMG_0006 (Appendix 5)

window.STUDY_DATA = {
  meta: {
    title: "S3 英文大考終極溫習站",
    subtitle: "Unit 3 發明流程與創科特質 ＋ Appendix 5 必考片語動詞",
    examDate: "2026年12月16日",
    studentClass: "S3D",
    totalCoreItems: 38
  },

  // 設計思維 5 階段流程圖數據 (與 Unit 3 p.27-28 19 個生字無縫對應)
  designThinkingStages: [
    {
      id: "empathise",
      step: "01",
      en: "Empathise & Research",
      zh: "同理觀察與分析",
      color: "#0D9488",
      desc: "研發第一步不是馬上畫圖，而是設身處地感受用家痛點、分析數據並洞察市場需求。",
      words: ["analyse", "demand", "empathise"]
    },
    {
      id: "define",
      step: "02",
      en: "Define & Ideate",
      zh: "定義問題與腦力激盪",
      color: "#E85D4A",
      desc: "清晰界定核心問題，從大自然或生活獲取靈感，團隊腦力激盪並將數據與想法視覺化，找出解決方案。",
      words: ["define the problem", "brainstorm", "inspired by", "visualise", "solution to"]
    },
    {
      id: "prototype",
      step: "03",
      en: "Design & Prototype",
      zh: "設計草圖與原型製作",
      color: "#D97706",
      desc: "將概念變成實體「原型」，明確產品的獨特賣點（特徵）與實用功能。",
      words: ["design", "prototype", "feature", "function"]
    },
    {
      id: "test",
      step: "04",
      en: "Experiment, Test & Refine",
      zh: "實驗測試與微調定稿",
      color: "#4F46E5",
      desc: "反覆進行實驗和測試，收集用家意見，不斷修改與精細打磨，直到最終定案。",
      words: ["experiment", "testing", "feedback", "modify", "refine", "finalise"]
    },
    {
      id: "launch",
      step: "05",
      en: "Launch to Market",
      zh: "正式推出市場",
      color: "#059669",
      desc: "萬事俱備後將產品正式推向市場，並持續根據市場反應展開下一輪優化。",
      words: ["launch"]
    }
  ],

  // 文化背景與大考高分秘笈
  culturalInsights: [
    {
      badge: "港式大考防伏",
      title: "英式拼寫 (-ise) vs 美式拼寫 (-ize)",
      icon: "🇬🇧",
      summary: "香港中學考試（包括 S3 統測、大考及日後 DSE）均以英式英文為標準，切忌混用美式拼寫！",
      points: [
        "本單元 4 個必背英式拼寫：<strong>analyse</strong>、<strong>empathise</strong>、<strong>finalise</strong>、<strong>visualise</strong>（全部用 <code>s</code> 而非 <code>z</code>！）",
        "留意變化形式：<code>analyse → analyses / analysing / analysed</code>；<code>finalise → finalised</code>。",
        "口訣：「英式溫柔用 <strong>S</strong>（英國紳士 Smooth），美式強硬用 Z」。"
      ]
    },
    {
      badge: "創科文化背景",
      title: "史丹福「設計思維 Design Thinking」",
      icon: "💡",
      summary: "課本 p.27–28 的 19 個字其實完整還原了 Apple、Google、IDEO 等頂尖創科公司研發產品的 5 大步驟。",
      points: [
        "<strong>以人為本 (Human-centred)</strong>：必先 <code>empathise with users</code>（同理用家）和 <code>define the problem</code>（界定問題）。",
        "<strong>快速試錯 (Fail fast)</strong>：製作 <code>prototype</code>（原型）→ 進行 <code>testing</code> → 收集 <code>feedback</code> → <code>modify / refine</code>。",
        "記憶福利：只要記住這個研發故事線，19 個生字就不會零散難記！"
      ]
    },
    {
      badge: "跨學科知識",
      title: "仿生設計 (Biomimicry) 與環保浪潮",
      icon: "🦅",
      summary: "人類最聰明的發明，往往向大自然偷師（be inspired by nature）並回應環保需求。",
      points: [
        "課本第 11 題：飛機流線型機身 <code>were inspired by birds</code>（受雀鳥啟發）；日本新幹線車頭亦受翠鳥啟發減少風阻。",
        "課本第 12 題：環保產品 <code>launched on the market</code>，呼應香港「走塑」及全球可持續發展趨勢。",
        "課本第 6 題：科學家 <code>experimenting with</code> 中藥藥方抗癌，體現傳統智慧與現代科研結合。"
      ]
    },
    {
      badge: "寫作升 Grade 武器",
      title: "連字號複合形容詞 & 片語動詞語境",
      icon: "✍️",
      summary: "p.29 的 4 個連字號形容詞和 Appendix 5 的片語動詞，是閱讀理解與寫作拉開差距的關鍵。",
      points: [
        "4 大必背連字號形容詞（漏了 <code>-</code> 隨時扣分！）：<code>forward-thinking</code>、<code>open-minded</code>、<code>results-oriented</code>、<code>self-disciplined</code>。",
        "留意語氣區別：<code>chill out</code> 偏日常口語（和朋友聊天/寫日記用）；<code>account for</code>、<code>deal with</code>、<code>focus on</code> 適合正式文章或書信。"
      ]
    }
  ],

  // 全部 38 個核心考點 + 1 個課本範文重點字 (practical)
  vocab: [
    // ==================== PART 1: Describing the invention process (p.27-28) ====================
    {
      id: "analyse",
      section: "process",
      page: "p.27 #1",
      stage: "empathise",
      word: "analyse",
      textbookForm: "analyses",
      pos: "v. 動詞",
      ipa: "/ˈæn.ə.laɪz/",
      zhMeaning: "分析、剖析",
      deepExplanation: "指有系統、仔細地拆解資料、數據或現象，找出背後的規律、原因或細節。在科技與學術語境極常用，主語可以是人（科學家、學生），也可以是系統（如自動駕駛系統）。",
      textbookSentence: "The self-driving system <strong>analyses</strong> real-time traffic data to offer a reliable driving experience.",
      sentenceZh: "這套自動駕駛系統會分析即時交通數據，以提供可靠的駕駛體驗。",
      sceneVisual: "🚗 坐在自動駕駛汽車駕駛座上，擋風玻璃與儀錶板瞬間掃描前方紅綠燈、車距與路況數據，藍色數據線不斷跳動運算。",
      memoryTrick: {
        type: "詞根拆解法",
        content: "<strong>ana-</strong>（分開、徹底）+ <strong>lyse</strong>（解開，同 loosen）→ 把複雜的數據「徹底拆開來看」就是分析！名詞是 <code>analysis</code>（複數 <code>analyses</code>，注意發音與動詞三單不同）。"
      },
      collocations: [
        { en: "analyse data / results", zh: "分析數據／結果" },
        { en: "analyse a problem / situation", zh: "分析問題／形勢" },
        { en: "real-time traffic data", zh: "即時交通數據（高頻搭配）" }
      ],
      examTrap: "香港考英式拼寫 <strong>analyse</strong>（用 s 非 z）！且主語 The self-driving system 是單數，現在式要加 s 變 <code>analyses</code>。不要和名詞 <code>analysis</code> 搞混！",
      confusable: "analyse (v. 分析) vs analysis (n. 分析報告) vs analytical (adj. 善於分析的)"
    },
    {
      id: "define-the-problem",
      section: "process",
      page: "p.27 #2",
      stage: "define",
      word: "define the problem",
      textbookForm: "defining the problem",
      pos: "v. phr. 動詞片語",
      ipa: "/dɪˈfaɪn ðə ˈprɒb.ləm/",
      zhMeaning: "界定問題、明確定義問題",
      deepExplanation: "<code>define</code> 本意是「劃定界線、下定義」。在發明與解難流程中，<code>define the problem</code> 指在動手設計之前，先弄清楚「真正要解決的痛點到底是什麼」，避免做錯方向。",
      textbookSentence: "Elaine spent a few months <strong>defining the problem</strong> that she wanted to solve before she began designing her invention.",
      sentenceZh: "Elaine 在開始設計她的發明之前，花了幾個月時間去界定她想要解決的問題。",
      sceneVisual: "📋 設計師 Elaine 站在白板前，用紅筆圈出最核心的一句難題，把旁邊雜亂無章的枝節一一劃掉。",
      memoryTrick: {
        type: "詞根拆解法",
        content: "<strong>de-</strong>（向下、明確）+ <strong>fine</strong>（界線，同 finish 終點線）→ 為問題「劃下清晰的界線」，自然就界定清楚了！"
      },
      collocations: [
        { en: "spend time + V-ing", zh: "花時間做某事（必考句型！）" },
        { en: "clearly define the problem", zh: "清楚界定問題" },
        { en: "define a term / concept", zh: "為術語／概念下定義" }
      ],
      examTrap: "留意課本句型 <strong>spent a few months defining...</strong>！<code>spend + 時間/金錢 + (in) V-ing</code>，所以 <code>define</code> 必須去 e 加 ing 變成 <code>defining</code>！",
      confusable: "define (v. 界定) vs refine (v. 改良打磨) — 兩字只差開頭 de- 與 re-，千萬別串錯！"
    },
    {
      id: "demand",
      section: "process",
      page: "p.27 #3",
      stage: "empathise",
      word: "demand",
      textbookForm: "demand",
      pos: "n. 名詞 / v. 動詞",
      ipa: "/dɪˈmɑːnd/",
      zhMeaning: "需求、需要（作名詞）；強烈要求（作動詞）",
      deepExplanation: "在課本中作名詞，指市場或大眾對某種商品、服務或資源的「需求量」。常用 <code>a rising / growing demand for sth</code> 表示「對某物日益增長的需求」。",
      textbookSentence: "There is a rising <strong>demand</strong> for online learning materials.",
      sentenceZh: "大眾對網上學習材料的需求正不斷上升。",
      sceneVisual: "💻 一名小男孩在家中專注看著平板電腦上課，背後螢幕上顯示網上課程的下載曲線節節攀升。",
      memoryTrick: {
        type: "詞根聯想法",
        content: "<strong>de-</strong>（加強）+ <strong>mand</strong>（命令，同 command 指令）→ 市場不斷「發出指令想要買」就是強烈需求！記住固定拍檔介詞 <strong>for</strong>（demand for 為了某物的需求）。"
      },
      collocations: [
        { en: "a rising / growing demand for sth", zh: "對某物日益增加的需求" },
        { en: "meet / satisfy the demand", zh: "滿足需求" },
        { en: "in high demand", zh: "非常搶手、需求極大" }
      ],
      examTrap: "名詞 <strong>demand</strong> 後面必配介詞 <strong>for</strong>（<code>demand for online learning materials</code>），切勿寫成 demand of 或 demand to！",
      confusable: "demand (n. 市場需求；需配 for) vs command (n./v. 命令、掌控)"
    },
    {
      id: "design",
      section: "process",
      page: "p.27 #4",
      stage: "prototype",
      word: "design",
      textbookForm: "design",
      pos: "n. 名詞 / v. 動詞",
      ipa: "/dɪˈzaɪn/",
      zhMeaning: "設計、設計圖（名詞）；設計（動詞）",
      deepExplanation: "既可指產品外觀與結構的「設計方案／草圖」（名詞），也可指構思與繪製的動作（動詞）。課本中 Danny 修改電動輪椅的結構設計（例如加寬輪胎），令它能在沙灘暢行無阻。",
      textbookSentence: "Danny revised the <strong>design</strong> of the electrical wheelchair so that it could move easily on sandy beaches.",
      sentenceZh: "Danny 修改了電動輪椅的設計，使它能夠輕鬆在沙灘上移動。",
      sceneVisual: "🏖️ 陽光燦爛的沙灘上，一部配備特大防滑寬胎的電動輪椅穩穩駛過柔軟細沙，不再陷進沙裡。",
      memoryTrick: {
        type: "詞根拆解法",
        content: "<strong>de-</strong>（畫出）+ <strong>sign</strong>（記號、圖形）→ 在紙上「畫出藍圖與記號」就是 design（設計）！留意 <code>g</code> 是不發音的（silent g）。"
      },
      collocations: [
        { en: "revise / modify the design of sth", zh: "修訂／修改某物的設計" },
        { en: "streamlined design", zh: "流線型設計（p.28 出現！）" },
        { en: "product designer", zh: "產品設計師" }
      ],
      examTrap: "課本同時出現動詞 <code>revise</code>（修訂）和 <code>so that</code>（以便），留意 <code>design</code> 可數也不可數，指「某物的特定設計方案」時常配 <code>the design of...</code>。",
      confusable: "design (設計) vs resign (辭職) — 讀音與字形相似，別混淆！"
    },
    {
      id: "empathise",
      section: "process",
      page: "p.27 #5",
      stage: "empathise",
      word: "empathise",
      textbookForm: "empathise",
      pos: "v. 動詞",
      ipa: "/ˈem.pə.θaɪz/",
      zhMeaning: "產生共鳴、設身處地理解（同理心）",
      deepExplanation: "指走進對方的內心，從對方的角度看世界，真正體會他們的感受與需要（不只是居高臨下的同情）。這正是設計思維最核心的第一步！",
      textbookSentence: "Product designers must be able to <strong>empathise</strong> with users or see things from their point of view in order to fully understand their needs.",
      sentenceZh: "產品設計師必須能夠與用家產生共鳴，或從他們的角度看待事物，以充分了解他們的需求。",
      sceneVisual: "🤝 設計師親自坐上輪椅體驗上斜坡的困難，真正「穿上對方的鞋子」（put oneself in someone's shoes）去感受不便。",
      memoryTrick: {
        type: "詞根拆解法",
        content: "<strong>em-</strong>（進入，= in）+ <strong>path</strong>（感受、情緒）+ <strong>-ise</strong>（動詞字尾）→「走進別人的感受裡」＝同理、共鳴！名詞是 <code>empathy</code>。"
      },
      collocations: [
        { en: "empathise with sb", zh: "與某人產生共鳴（必考介詞 with！）" },
        { en: "see things from one's point of view", zh: "從某人的角度看事物" },
        { en: "show empathy for sb", zh: "對某人展現同理心" }
      ],
      examTrap: "兩大必考陷阱：① 英式拼寫用 <strong>-ise</strong>（empathise）；② 必須配介詞 <strong>with</strong>（empathise <u>with</u> users），千萬不可直接加受詞（❌ empathise users）。",
      confusable: "empathise with (感同身受、設身處地) vs sympathise with (同情、可憐別人，帶一點旁觀距離感)"
    },
    {
      id: "experiment",
      section: "process",
      page: "p.27 #6",
      stage: "test",
      word: "experiment",
      textbookForm: "experimenting",
      pos: "v. 動詞 / n. 名詞",
      ipa: "/ɪkˈsper.ɪ.mənt/",
      zhMeaning: "進行實驗、嘗試（動詞）；實驗（名詞）",
      deepExplanation: "作動詞時常配介詞 <code>with</code>，意思是「嘗試用某種新方法、新材料或新配方來做試驗，看看效果如何」。課本中指科學家嘗試以新中藥藥方研究抗癌療法。",
      textbookSentence: "In the search for a cure for cancer, some scientists are <strong>experimenting</strong> with new traditional Chinese medicine prescriptions.",
      sentenceZh: "在尋找癌症治療方法的過程中，一些科學家正嘗試以新的傳統中醫藥方進行實驗。",
      sceneVisual: "🧪 實驗室裡，科學家將草本中藥萃取液滴入試管，透過精密儀器觀察細胞反應。",
      memoryTrick: {
        type: "詞根對比法",
        content: "<strong>ex-</strong>（出）+ <strong>peri</strong>（嘗試、風險，同 <code>experience</code> 經驗）+ <strong>-ment</strong> → 透過不斷「嘗試」取得經驗，就是做實驗！"
      },
      collocations: [
        { en: "experiment with sth", zh: "用某物做實驗／嘗試新事物" },
        { en: "conduct / carry out an experiment", zh: "進行一項實驗（作名詞用）" },
        { en: "a cure for cancer", zh: "治療癌症的方法（留意 cure for！）" }
      ],
      examTrap: "作動詞「嘗試用某物試驗」時，必配 <strong>with</strong>（<code>experimenting with</code>）！另外留意課本句裡的 <code>a cure for</code>（治療……的方法，介詞用 for）。",
      confusable: "experiment (實驗) vs experience (經驗) — 兩字拼寫接近，大考 Cloze 經常並列干擾！"
    },
    {
      id: "feature",
      section: "process",
      page: "p.27 #7",
      stage: "prototype",
      word: "feature",
      textbookForm: "feature",
      pos: "n. 名詞",
      ipa: "/ˈfiː.tʃər/",
      zhMeaning: "特色、特點、賣點",
      deepExplanation: "指一件產品、地方或事物最顯著、最獨特或最吸引人的「特點／賣點」（例如鍵盤「可摺疊」、手機「防水」）。通常用來向人介紹產品的亮點。",
      textbookSentence: "The main <strong>feature</strong> of this keyboard is that it is foldable.",
      sentenceZh: "這個鍵盤的主要特色是它可以摺疊。",
      sceneVisual: "⌨️ 一個酷炫的黑色無線鍵盤像書本一樣「啪」一聲對摺起來，輕巧放進口袋，旁邊還有迷你 USB 接收器。",
      memoryTrick: {
        type: "對比記憶法",
        content: "記住「<strong>F-F 雙胞胎</strong>」：<strong>Feature</strong> = 特色賣點（外觀/特別之處，如 foldable 可摺疊）；<strong>Function</strong> = 功能用途（它能「做什麼工作」，如打字、影相）。"
      },
      collocations: [
        { en: "the main / key feature of sth", zh: "某物的主要／核心特色" },
        { en: "safety features", zh: "安全配備／安全特色" },
        { en: "special / unique features", zh: "獨特賣點" }
      ],
      examTrap: "<strong>feature</strong> 是可數名詞，常以 <code>The main feature of... is...</code> 單數或 <code>key features</code> 複數出現。考試最常叫你分辨 <code>feature</code>（特色）和 <code>function</code>（功能）！",
      confusable: "feature (特色、賣點) vs function (功能、作用) vs future (未來，千萬別拼錯！)"
    },
    {
      id: "feedback",
      section: "process",
      page: "p.27 #8",
      stage: "test",
      word: "feedback",
      textbookForm: "feedback",
      pos: "n. 不可數名詞 [U]",
      ipa: "/ˈfiːd.bæk/",
      zhMeaning: "意見、回饋、反饋",
      deepExplanation: "指用家、顧客或老師在使用產品或看完表現後，給予的評價、建議與改進意見。發明家靠收集用家回饋來不斷升級產品。",
      textbookSentence: "Kelly will continue to improve the performance of her new microphone design based on users' <strong>feedback</strong>.",
      sentenceZh: "Kelly 將會根據用家的意見，繼續改善她新咪高峰設計的表現。",
      sceneVisual: "🎤 設計師 Kelly 拿著測試版咪高峰，電腦螢幕跳出一條條用家評語：「收音很清晰，但手柄可以再輕一點！」。",
      memoryTrick: {
        type: "拆字畫面法",
        content: "<strong>feed</strong>（餵給）+ <strong>back</strong>（回來）→ 用家把意見「餵回給」設計師作為成長養分，就是回饋（feedback）！"
      },
      collocations: [
        { en: "based on users' feedback", zh: "根據用家的回饋" },
        { en: "receive / get feedback on sth", zh: "收到關於某事的意見（p.28 #14 也出現！）" },
        { en: "positive / constructive feedback", zh: "正面／具建設性的回饋" }
      ],
      examTrap: "超級高危陷阱！！<strong>feedback 是不可數名詞</strong>，永遠不可加 <code>s</code>（❌ feedbacks），亦不可用 <code>a feedback</code>！要數的話只能說 <code>a piece of feedback</code> 或 <code>some feedback</code>。",
      confusable: "feedback [U 不可數] vs comment(s) [C 可數] / suggestion(s) [C 可數]"
    },
    {
      id: "finalise",
      section: "process",
      page: "p.27 #9",
      stage: "test",
      word: "finalise",
      textbookForm: "finalised",
      pos: "v. 動詞",
      ipa: "/ˈfaɪ.nə.laɪz/",
      zhMeaning: "最終定案、最後敲定、定稿",
      deepExplanation: "指完成所有修改與討論，把計劃、設計或合約的細節「正式敲定下來，不再改動」。課本以被動語態 <code>is not finalised yet</code> 表示「尚未定案」。",
      textbookSentence: "Keith is still making revisions to his new invention — it is not <strong>finalised</strong> yet.",
      sentenceZh: "Keith 仍在對他的新發明進行修改——它還沒有最終定案。",
      sceneVisual: "📄 設計圖紙上貼滿紅筆修改標籤，印章「FINAL APPROVED（最終定稿）」懸在半空還未蓋下去。",
      memoryTrick: {
        type: "詞根拆解法",
        content: "<strong>final</strong>（最後的）+ <strong>-ise</strong>（使……成為）→「使它成為最終版本」＝定案、定稿！記住和 <code>make revisions</code>（做修改）是前後對比關係。"
      },
      collocations: [
        { en: "finalise a design / plan / schedule", zh: "敲定設計／計劃／時間表" },
        { en: "be finalised (passive voice)", zh: "已最終定案" },
        { en: "make revisions to sth", zh: "對某物作出修訂" }
      ],
      examTrap: "① 英式拼寫用 <strong>s</strong>（<code>finalise / finalised</code>）；② 當主語是物件（it / the design / the plan）時，通常要用被動語態 <code>is (not) finalised</code>！",
      confusable: "finalise (v. 敲定最終版本) vs finish (v. 完成普通動作，語氣較口語)"
    },
    {
      id: "function",
      section: "process",
      page: "p.27 #10",
      stage: "prototype",
      word: "function",
      textbookForm: "functions",
      pos: "n. 名詞 / v. 動詞",
      ipa: "/ˈfʌŋk.ʃən/",
      zhMeaning: "功能、用途、作用（名詞）；運作（動詞）",
      deepExplanation: "作名詞時指機器、軟件或器官「實際能執行的功用與目的」（可數名詞，多項功能用 <code>functions</code>）。作動詞時指「正常運作」（如 The machine functions well）。",
      textbookSentence: "Compared to those of the past, mobile phones these days are thinner, lighter and have far more <strong>functions</strong>.",
      sentenceZh: "與過去的相比，現今的手提電話更薄、更輕，而且擁有遠多得多的功能。",
      sceneVisual: "📱 左邊是厚重如磚頭、只能打電話的舊式「大哥大」，右邊是超薄智能手機，彈出影相、地圖、AI、音樂等無數功能圖示。",
      memoryTrick: {
        type: "聯想對比法",
        content: "<strong>fun</strong> + <strong>action</strong>（動作）→ 能做出各種好玩動作的「功能」！而且課本句有 <code>far more ___</code>（修飾可數名詞複數），立刻提示要加 <strong>s</strong> 變 <code>functions</code>！"
      },
      collocations: [
        { en: "have far more functions", zh: "擁有遠多得多的功能" },
        { en: "perform / serve a function", zh: "發揮功能／起作用" },
        { en: "function properly / smoothly", zh: "正常／順暢運作（動詞）" }
      ],
      examTrap: "留意修飾比較級的副詞 <strong>far</strong>（<code>far more functions</code> = 多得多），以及可數名詞複數要加 <strong>s</strong>！另留意句首分詞構句 <code>Compared to...</code>（與……相比）。",
      confusable: "function (功能、實際用途) vs feature (特色、突出賣點)"
    },
    {
      id: "inspired-by",
      section: "process",
      page: "p.28 #11",
      stage: "define",
      word: "inspired by",
      textbookForm: "inspired by",
      pos: "v. phr. 動詞片語（常用被動）",
      ipa: "/ɪnˈspaɪəd baɪ/",
      zhMeaning: "受……啟發、靈感來自……",
      deepExplanation: "原型動詞是 <code>inspire</code>（激發靈感、鼓舞）。描述某項設計、藝術品或發明從某事物獲得靈感時，必用被動結構 <code>be inspired by + 靈感來源</code>。",
      textbookSentence: "The streamlined designs of aircraft were <strong>inspired by</strong> birds.",
      sentenceZh: "飛機的流線型設計是受到雀鳥的啟發。",
      sceneVisual: "✈️ 一架充滿未來感的深藍色流線型飛機在空中滑翔，機翼弧度猶如展翅高飛的飛鳥。",
      memoryTrick: {
        type: "詞根故事法",
        content: "<strong>in-</strong>（進入）+ <strong>spire</strong>（呼吸、氣息，同 spirit 精神）→ 彷彿有一股靈感之氣「吹進腦袋裡」＝獲得啟發！名詞是 <code>inspiration</code>（靈感）。"
      },
      collocations: [
        { en: "be inspired by nature / birds", zh: "受大自然／雀鳥啟發" },
        { en: "draw / get inspiration from", zh: "從……汲取靈感" },
        { en: "inspire sb to do sth", zh: "激勵某人做某事" }
      ],
      examTrap: "看清主語是「靈感來源」還是「作品」：若是作品作主語（The designs...），必須用被動 <strong>were inspired by</strong>；若漏了 be 動詞或介詞 by 都會失分！",
      confusable: "inspired (受啟發的，形容人或作品) vs inspiring (鼓舞人心的，形容事物/演講)"
    },
    {
      id: "launch",
      section: "process",
      page: "p.28 #12",
      stage: "launch",
      word: "launch",
      textbookForm: "launched",
      pos: "v. 動詞 / n. 名詞",
      ipa: "/lɔːntʃ/",
      zhMeaning: "推出（新產品）、發起（活動）；發射（火箭）",
      deepExplanation: "原意是「發射火箭／船隻下水」，引申為隆重地把新產品、新服務「推出市場」或正式「啟動」一項計劃。",
      textbookSentence: "Many eco-friendly products have been <strong>launched</strong> on the market as people are increasingly paying more attention to the environment.",
      sentenceZh: "隨著人們越來越關注環境，許多環保產品已經推出市場。",
      sceneVisual: "🌿 桌面上擺滿全新上市的環保網袋、竹製餐具、可重用咖啡杯與布袋，象徵綠色新產品正式面世。",
      memoryTrick: {
        type: "畫面聯想法",
        content: "想像太空火箭倒數 3、2、1 <strong>LAUNCH</strong>（發射）升空！新產品推出市場就像發射火箭一樣萬眾矚目。切記和午餐 <code>lunch</code> 分開（多了一個 <strong>a</strong>，像火箭尖頭 A！）"
      },
      collocations: [
        { en: "be launched on the market", zh: "推出市場（必考介詞 on！）" },
        { en: "launch a new product / campaign", zh: "推出新產品／發起活動" },
        { en: "product launch", zh: "產品發布會" }
      ],
      examTrap: "① 千萬別拼成 <code>lunch</code>（午餐）！② 留意現在完成被動式 <code>have been launched</code>（已經被推出）以及固定配搭 <code>on the market</code>（在市場上）。",
      confusable: "launch (推出、發射) vs lunch (午餐)"
    },
    {
      id: "modify",
      section: "process",
      page: "p.28 #13",
      stage: "test",
      word: "modify",
      textbookForm: "modified",
      pos: "v. 動詞",
      ipa: "/ˈmɒd.ɪ.faɪ/",
      zhMeaning: "修改、改動、調整",
      deepExplanation: "指對原有的設計、計劃或結構作出「局部改動或調整」，通常是為了達成特定目標（如降低成本、更適合某環境或更安全），而不是整個推倒重來。",
      textbookSentence: "The design of the table was <strong>modified</strong> to keep costs down.",
      sentenceZh: "這張桌子的設計經過修改，以控制／降低成本。",
      sceneVisual: "🪑 設計師擦去桌子過於繁複的雕花桌腳，改用簡約穩固的結構，成本預算表立刻由紅轉綠。",
      memoryTrick: {
        type: "詞根拆解法",
        content: "<strong>mod</strong>（模式 mode / 尺度）+ <strong>-ify</strong>（使……化）→「改變它的模式／尺寸」就是修改！過去式要變 y 為 i 再加 ed → <strong>modified</strong>。"
      },
      collocations: [
        { en: "modify a design / plan", zh: "修改設計／計劃" },
        { en: "keep costs down", zh: "壓低成本（實用高分片語！）" },
        { en: "make modifications to sth", zh: "對某物作修改（名詞形式）" }
      ],
      examTrap: "拼寫變化陷阱：子音+y 結尾的動詞，過去式與過去分詞要去 y 變 <strong>ied</strong>（<code>modify → modified</code>），不可寫成 modifyed！",
      confusable: "modify (作出局部改動，如為減成本/改用途) vs refine (精細打磨，使本來不錯的變得更流暢完美)"
    },
    {
      id: "prototype",
      section: "process",
      page: "p.28 #14",
      stage: "prototype",
      word: "prototype",
      textbookForm: "prototype",
      pos: "n. 名詞",
      ipa: "/ˈprəʊ.tə.taɪp/",
      zhMeaning: "原型、初版模型、樣品",
      deepExplanation: "指在大量生產之前，按照設計圖製造出來的「第一個實體測試版本／樣品」，專門用來測試功能並收集修改意見。",
      textbookSentence: "Benny is tweaking his design of the chair after receiving feedback on the <strong>prototype</strong>.",
      sentenceZh: "Benny 在收到關於原型的意見後，正在微調他的椅子設計。",
      sceneVisual: "📐 工作室木桌上鋪著椅子手繪設計圖，一雙手正仔細擺弄一張 1:5 的立體迷你椅子原型模型。",
      memoryTrick: {
        type: "詞根拆解法",
        content: "<strong>proto-</strong>（第一、原始）+ <strong>type</strong>（類型、模型）→「第一代原始模型」＝原型（prototype）！順便認識課本原句的 <code>tweak</code>＝小微調！"
      },
      collocations: [
        { en: "build / create a prototype", zh: "製作原型" },
        { en: "test a prototype", zh: "測試原型" },
        { en: "feedback on the prototype", zh: "對原型的回饋（留意介詞 on！）" }
      ],
      examTrap: "留意發音和拼寫：中間是 <strong>o-t-o</strong>（<code>pr<u>oto</u>type</code>），不要漏掉第二個 o！且針對某事物的意見配介詞 <strong>on</strong>（<code>feedback on the prototype</code>）。",
      confusable: "prototype (產品原型樣品) vs stereotype (刻板印象)"
    },
    {
      id: "refine",
      section: "process",
      page: "p.28 #15",
      stage: "test",
      word: "refine",
      textbookForm: "refined",
      pos: "v. 動詞",
      ipa: "/rɪˈfaɪn/",
      zhMeaning: "精煉、細緻改良、微調使其更完美",
      deepExplanation: "指把一件已經成型的產品、技術或想法「精雕細琢、去蕪存菁」，令它運作更流暢、更精準、品質更上一層樓。",
      textbookSentence: "Morris <strong>refined</strong> the robotic arm so that it can move more smoothly.",
      sentenceZh: "Morris 改良了機械臂，令它能夠移動得更順暢。",
      sceneVisual: "🦾 兩名工程師全神貫注地調校一隻黑色機械手掌的精密電線與關節，機械手指隨即優雅流暢地彎曲。",
      memoryTrick: {
        type: "詞根拆解法",
        content: "<strong>re-</strong>（再次）+ <strong>fine</strong>（精細、美好）→「再次把它弄得更精細美好」＝精煉、細緻改良！看到語境出現 <code>more smoothly / better</code>，首選 <strong>refine</strong>！"
      },
      collocations: [
        { en: "refine a design / technique / system", zh: "改良設計／技術／系統" },
        { en: "move more smoothly", zh: "移動得更順暢" },
        { en: "refine one's skills", zh: "磨練技巧" }
      ],
      examTrap: "考試最常把 <strong>refine</strong>（精益求精，令其更順暢優質）和 <strong>modify</strong>（為成本或條件而修改）放在同題對比，要看清句子的目的提示詞！",
      confusable: "refine (改良使其更精細完美) vs define (界定問題) vs modify (修改結構/條件)"
    },
    {
      id: "solution-to",
      section: "process",
      page: "p.28 #16",
      stage: "define",
      word: "solution to",
      textbookForm: "solution to",
      pos: "n. phr. 名詞片語",
      ipa: "/səˈluː.ʃən tuː/",
      zhMeaning: "……的解決方案／解決辦法",
      deepExplanation: "由動詞 <code>solve</code>（解決）演變而成的名詞，表示解決某個難題、危機或挑戰的具體辦法。記住它像鎖匙配鎖一樣，永遠配介詞 <strong>to</strong>！",
      textbookSentence: "Driverless vehicles offer a <strong>solution to</strong> road safety issues through avoiding human errors.",
      sentenceZh: "無人駕駛汽車透過避免人為錯誤，為道路安全問題提供了解決方案。",
      sceneVisual: "🛣️ 繁忙的城市公路上，無人駕駛汽車井然有序地保持安全距離，電腦偵測零失誤，化險為夷。",
      memoryTrick: {
        type: "口訣配對法",
        content: "英文「鑰匙／答案／解決方案」三兄弟全部配 <strong>to</strong>：<code>the key to</code>、<code>the answer to</code>、<code>a solution to</code>！見到 <code>solution</code> 立刻反射填 <strong>to</strong>！"
      },
      collocations: [
        { en: "offer / provide a solution to sth", zh: "為某事提供解決方案" },
        { en: "find a practical solution to", zh: "找出切實可行的解決辦法" },
        { en: "through + V-ing", zh: "透過做某事（例：through avoiding）" }
      ],
      examTrap: "香港學生最易中伏：中文說「問題<strong>的</strong>解決方案」，很多人錯寫成 ❌ solution <u>of</u> / <u>for</u>！正確答案永遠是 <strong>solution to</strong>！",
      confusable: "solution to (n. ……的解決方法，要配 to) vs solve (v. 解決，及物動詞直接加名詞，❌ solve to)"
    },
    {
      id: "testing",
      section: "process",
      page: "p.28 #17",
      stage: "test",
      word: "testing",
      textbookForm: "testing",
      pos: "n. 不可數名詞 [U]",
      ipa: "/ˈtes.tɪŋ/",
      zhMeaning: "測試、檢驗過程",
      deepExplanation: "指在產品正式推出前，對其功能、安全性或耐用度進行反覆檢驗的整個活動或階段。課本用 <code>do some testing of sth</code> 表示「對某物進行了一些測試」。",
      textbookSentence: "I have done some <strong>testing</strong> of the headset to make sure that it works well.",
      sentenceZh: "我已對這款耳機進行了一些測試，以確保它運作良好。",
      sceneVisual: "🎧 測試員戴上頭戴式耳機，對著儀表板測試音質、降噪與藍牙連線穩定度，確認每項指標打勾。",
      memoryTrick: {
        type: "語感對比法",
        content: "<code>a test</code> 是一次測驗／考試（可數）；加上 <code>-ing</code> 的 <strong>testing</strong> 代表「整個測試工序／一連串檢驗」（不可數），所以前面可配 <code>some</code> 而無需加 s！"
      },
      collocations: [
        { en: "do / carry out some testing of sth", zh: "對某物進行測試" },
        { en: "product / safety testing", zh: "產品／安全測試" },
        { en: "make sure that...", zh: "確保……" }
      ],
      examTrap: "留意課本搭配 <code>have done some testing of...</code>：因為 <code>some</code> 後面如果接不可數名詞就不加 s；若寫 <code>some tests</code> 雖文法通順，但測產品研發工序通常考課本詞 <strong>testing</strong>！",
      confusable: "testing (n. 測試工序 [U]) vs test (n. 測驗 [C])"
    },
    {
      id: "brainstorm",
      section: "process",
      page: "p.28 #18",
      stage: "define",
      word: "brainstorm",
      textbookForm: "brainstorm",
      pos: "v. 動詞",
      ipa: "/ˈbreɪn.stɔːm/",
      zhMeaning: "腦力激盪、集思廣益",
      deepExplanation: "指一群人聚在一起，自由、快速地拋出大量創意點子去解決問題或改進產品，過程中不急著批評，重在激發靈感火花。",
      textbookSentence: "Rachel is meeting with her team to <strong>brainstorm</strong> ways of improving user experience of their app.",
      sentenceZh: "Rachel 正與她的團隊開會，集思廣益探討改善其應用程式用家體驗的方法。",
      sceneVisual: "💡 俯瞰會議桌：四位設計師圍坐一圈，桌上貼滿七彩便利貼、App 介面草圖與「TRENDS」「5G」標記，大家熱烈指點討論。",
      memoryTrick: {
        type: "拆字畫面法",
        content: "<strong>brain</strong>（大腦）+ <strong>storm</strong>（暴風雨）→ 讓大腦刮起一場「靈感大風暴」，點子像雨點般湧出來＝腦力激盪！"
      },
      collocations: [
        { en: "brainstorm ideas / ways of doing sth", zh: "集思廣益想點子／方法" },
        { en: "brainstorming session", zh: "腦力激盪會議" },
        { en: "improve user experience (UX)", zh: "改善用家體驗" }
      ],
      examTrap: "<strong>brainstorm</strong> 本身就是及物動詞，後面直接接名詞（<code>brainstorm ways / ideas</code>），不需加 about！亦留意 <code>ways of + V-ing</code>（改善的方法）。",
      confusable: "brainstorm (v. 腦力激盪想點子) vs think about (v. phr. 個人仔細考慮選項)"
    },
    {
      id: "visualise",
      section: "process",
      page: "p.28 #19",
      stage: "define",
      word: "visualise",
      textbookForm: "visualise",
      pos: "v. 動詞",
      ipa: "/ˈvɪʒ.u.ə.laɪz/",
      zhMeaning: "使視覺化、將……形象化；在腦海想像",
      deepExplanation: "有兩大用法：① 把抽象數據透過圖表、圖像呈現出來，讓人一眼看懂（課本用法）；② 在腦海中清晰地想像出某個畫面或未來情景。",
      textbookSentence: "Joe helped the audience <strong>visualise</strong> the data he had collected from his research by presenting them in charts.",
      sentenceZh: "Joe 透過以圖表呈現方式，幫助觀眾將他從研究中收集的數據視覺化。",
      sceneVisual: "📊 原本密密麻麻的數字表格，在簡報投影幕上瞬間轉化為色彩鮮明的棒形圖與圓餅圖，台下觀眾頓時豁然開朗。",
      memoryTrick: {
        type: "詞根拆解法",
        content: "<strong>vis</strong>（看，同 vision 視力、visit 參觀）+ <strong>-ual</strong>（形容詞）+ <strong>-ise</strong>（使……化）→「使抽象資料變得看得到」＝視覺化！"
      },
      collocations: [
        { en: "visualise the data", zh: "將數據視覺化" },
        { en: "present data in charts / graphs", zh: "以圖表呈現數據" },
        { en: "help sb (to) visualise sth", zh: "幫助某人想像／看懂某事" }
      ],
      examTrap: "① 英式拼寫用 <strong>-ise</strong>（<code>visualise</code>）！② 留意 <code>help + sb + 原形動詞</code>（helped the audience <u>visualise</u>），以及過去完成式 <code>had collected</code>（先收集、後呈現）。",
      confusable: "visualise (v. 視覺化／腦海想像) vs visual (adj. 視覺的) vs visible (adj. 肉眼可見的)"
    },

    // ==================== PART 2: Qualities of successful innovators (p.29) ====================
    {
      id: "ambitious",
      section: "qualities",
      page: "p.29 #1",
      stage: "qualities",
      word: "ambitious",
      textbookForm: "ambitious",
      pos: "adj. 形容詞",
      ipa: "/æmˈbɪʃ.əs/",
      zhMeaning: "有雄心的、有抱負的、具野心的",
      deepExplanation: "形容人擁有遠大目標和強烈成功慾望，不怕挑戰高難度任務（在正面語境指「有抱負、上進」）；也可形容一個計劃規模宏大、極具挑戰性。",
      textbookSentence: "Mona plans to finish her research in a year. She's very <strong>ambitious</strong>.",
      sentenceZh: "Mona 計劃在一年內完成她的研究。她非常有抱負。",
      sceneVisual: "🔬 實驗室裡，女科學家 Mona 目光堅定地俯身觀察顯微鏡，日曆上圈著「一年內完成突破」的宏大目標。",
      memoryTrick: {
        type: "聯想拆解法",
        content: "名詞 <strong>ambition</strong>（抱負／野心）去掉 ion 加 <strong>-ious</strong> → <strong>ambitious</strong>！想像諧音「俺必勝（am-bi-tious）」＝有強烈企圖心要成功！"
      },
      collocations: [
        { en: "an ambitious person / inventor", zh: "有抱負的人／發明家" },
        { en: "an ambitious plan / goal", zh: "宏大的計劃／目標" },
        { en: "show a strong desire to succeed", zh: "展現強烈的成功慾望（p.29 範文同義解釋！）" }
      ],
      examTrap: "留意字尾拼寫是 <strong>-tious</strong>（<code>ambi<u>tious</u></code>），不是 -cious！閱讀理解常以 <code>strong desire to succeed</code>（強烈渴望成功）作為它的同義線索。",
      confusable: "ambitious (adj. 有抱負的) vs ambition (n. 抱負／野心)"
    },
    {
      id: "courageous",
      section: "qualities",
      page: "p.29 #2",
      stage: "qualities",
      word: "courageous",
      textbookForm: "courageous",
      pos: "adj. 形容詞",
      ipa: "/kəˈreɪ.dʒəs/",
      zhMeaning: "勇敢的、無畏的",
      deepExplanation: "比 <code>brave</code> 更書面、更有份量，形容人在面對風險、恐懼或重大人生抉擇（例如辭職追夢）時依然敢於行動。",
      textbookSentence: "It was <strong>courageous</strong> of Nick to quit his job and pursue his dream to be an inventor.",
      sentenceZh: "Nick 辭去工作去追尋成為發明家的夢想，這非常勇敢。",
      sceneVisual: "🛠️ Nick 毅然脫下西裝領帶，在佈滿零件與工具的工作台前全心投入研發自己的夢想發明。",
      memoryTrick: {
        type: "詞根防錯法",
        content: "<strong>courage</strong>（勇氣）+ <strong>-ous</strong>（充滿……的）→ <strong>courageous</strong>！超級重要：中間的 <strong>e 一定要保留</strong>（<code>courag<u>e</u>ous</code>），因為要保住 g 讀 /dʒ/ 音！"
      },
      collocations: [
        { en: "It is/was courageous of sb to do sth", zh: "某人做某事真勇敢（必考句型！）" },
        { en: "a courageous decision / act", zh: "勇敢的決定／舉動" },
        { en: "pursue one's dream", zh: "追尋夢想" }
      ],
      examTrap: "兩大考試地雷：① 拼寫必留 <strong>e</strong>（<code>courageous</code>，❌ couragous）；② 形容人的品格時，句型 <code>It was + adj. + <strong>of</strong> + sb + to V</code> 必用 <strong>of</strong>（不可用 for！）。",
      confusable: "It is courageous OF sb to do sth (讚人性格) vs It is important FOR sb to do sth (說事情本身)"
    },
    {
      id: "dynamic",
      section: "qualities",
      page: "p.29 #3",
      stage: "qualities",
      word: "dynamic",
      textbookForm: "dynamic",
      pos: "adj. 形容詞",
      ipa: "/daɪˈnæm.ɪk/",
      zhMeaning: "充滿活力的、精力充沛且富創意的",
      deepExplanation: "形容人總是精力充沛、思維活躍、不斷帶來新點子與正能量（不只是體力好，更強調思維與行動上的「動感與生命力」）。",
      textbookSentence: "Martha is always full of energy and ideas. She's a <strong>dynamic</strong> person.",
      sentenceZh: "Martha 總是充滿活力和點子。她是一個充滿幹勁的人。",
      sceneVisual: "✨ 笑容燦爛的 Martha 靈感大爆發，頭頂湧出五彩繽紛的齒輪、燈泡、星星與創意塗鴉！",
      memoryTrick: {
        type: "詞根聯想法",
        content: "詞根 <strong>dynam</strong> = 力量、動力（想想 <code>dynamite</code> 炸藥的爆發力！）。人充滿動能與點子，就是 <strong>dynamic</strong>（活力爆棚）！"
      },
      collocations: [
        { en: "a dynamic and energetic person", zh: "充滿活力與幹勁的人（p.29 範文）" },
        { en: "full of energy and ideas", zh: "充滿活力與創意（考試必考提示句！）" },
        { en: "a dynamic leader / team", zh: "充滿活力的領袖／團隊" }
      ],
      examTrap: "看到題目出現線索詞 <code>full of energy and ideas</code> 或 <code>energetic</code>，立刻鎖定答案 <strong>dynamic</strong>！",
      confusable: "dynamic (精力充沛、富創新活力) vs energetic (單純精力充沛，兩字常並用)"
    },
    {
      id: "flexible",
      section: "qualities",
      page: "p.29 #4",
      stage: "qualities",
      word: "flexible",
      textbookForm: "flexible",
      pos: "adj. 形容詞",
      ipa: "/ˈflek.sə.bəl/",
      zhMeaning: "靈活變通的、彈性的",
      deepExplanation: "本意指物件「容易彎曲而不斷裂」（例如可屈曲螢幕）；形容人的性格時，指能根據不同情況迅速調整策略、懂得隨機應變，不死板固執。",
      textbookSentence: "Jacob is a <strong>flexible</strong> person who can adapt and react to different situations quickly.",
      sentenceZh: "Jacob 是一個靈活變通的人，能夠迅速適應和應對不同的情況。",
      sceneVisual: "🔄 辦公室裡計劃突變，Jacob 與團隊圍著手提電腦迅速商討，面帶微笑立即切換到 Plan B。",
      memoryTrick: {
        type: "詞根拆解法",
        content: "<strong>flex</strong>（彎曲、伸展，做 gym 會 flex 肌肉！）+ <strong>-ible</strong>（能夠……的）→ 遇事能屈能伸、隨機應變＝靈活變通！反義詞加 <code>in-</code> 變 <code>inflexible</code>。"
      },
      collocations: [
        { en: "adapt and react to different situations", zh: "適應並應對不同情況（考試提示詞！）" },
        { en: "flexible working hours", zh: "彈性工作時間" },
        { en: "be flexible about changes", zh: "對轉變持彈性態度" }
      ],
      examTrap: "留意字尾是 <strong>-ible</strong>（<code>flex<u>ible</u></code>），不是 -able！題目見到 <code>adapt to</code>（適應）或 <code>react quickly</code> 就是考它。",
      confusable: "flexible (靈活變通、應變快) vs open-minded (思想開放、樂於接受新意見)"
    },
    {
      id: "forward-thinking",
      section: "qualities",
      page: "p.29 #5",
      stage: "qualities",
      word: "forward-thinking",
      textbookForm: "Forward-thinking",
      pos: "adj. 複合形容詞",
      ipa: "/ˌfɔː.wədˈθɪŋ.kɪŋ/",
      zhMeaning: "具前瞻性的、目光遠大的",
      deepExplanation: "形容人不只著眼於眼前，而是懂得為未來作長遠規劃、預見趨勢並積極擁抱新思維與新科技。",
      textbookSentence: "<strong>Forward-thinking</strong> people plan for the future and embrace new ideas — that's what an inventor needs to be.",
      sentenceZh: "具前瞻性的人會為未來作規劃並擁抱新想法——這正是發明家需要具備的特質。",
      sceneVisual: "🥽 一位少年戴著 VR 虛擬實境眼罩，舉起一隻高科技黑色仿生機械手，彷彿正觸摸著未來世界。",
      memoryTrick: {
        type: "直譯畫面法",
        content: "<strong>forward</strong>（向前、面向未來）+ <code>-</code> + <strong>thinking</strong>（思考）→「永遠向前看、往未來思考」＝具前瞻性！記住中間那條<strong>連字號 `-`</strong> 是連接未來與現在的橋！"
      },
      collocations: [
        { en: "plan for the future", zh: "為未來作規劃（核心線索詞！）" },
        { en: "embrace new ideas", zh: "擁抱新想法" },
        { en: "rather than just focusing on the present", zh: "而非只著眼於當下（p.29 範文線索！）" }
      ],
      examTrap: "<strong>必考連字號！</strong>一定要寫成 <code>forward-thinking</code>（不可漏掉連字號，也不可把 forward 寫成 forwards）。",
      confusable: "forward-thinking (著眼未來規劃、前瞻) vs open-minded (願意嘗試和接納不同新事物)"
    },
    {
      id: "open-minded",
      section: "qualities",
      page: "p.29 #6",
      stage: "qualities",
      word: "open-minded",
      textbookForm: "open-minded",
      pos: "adj. 複合形容詞",
      ipa: "/ˌəʊ.pənˈmaɪn.dɪd/",
      zhMeaning: "思想開明的、虛心接受新事物的",
      deepExplanation: "形容人沒有偏見，樂於聆聽不同意見、願意嘗試陌生事物並接受新可能性。反義詞是 <code>narrow-minded</code>（思想狹隘的）。",
      textbookSentence: "Irene is willing to try and accept new things. She's an <strong>open-minded</strong> person.",
      sentenceZh: "Irene 願意嘗試和接受新事物。她是一個思想開明的人。",
      sceneVisual: "🌌 Irene 戴著 VR 裝置，張開雙手驚喜地觸碰空中閃耀的點點光粒，完全敞開心扉體驗全新世界。",
      memoryTrick: {
        type: "拆字對比法",
        content: "<strong>open</strong>（敞開）+ <code>-</code> + <strong>mind</strong>（心智）+ <strong>-ed</strong> → 把頭腦大門「打開」迎接新事物！一併背反義詞 <code>narrow-minded</code>（狹隘）超好用！"
      },
      collocations: [
        { en: "be willing to try and accept new things", zh: "願意嘗試及接納新事物" },
        { en: "be open-minded about new possibilities", zh: "對新可能性持開放態度（p.29 範文，留意 about！）" },
        { en: "keep an open mind", zh: "保持開放態度" }
      ],
      examTrap: "三個小細節：① 中間有連字號；② <strong>minded 要加 -ed</strong>（❌ open-mind）；③ 前面用不定冠詞時是 <strong>an</strong> open-minded person（元音開頭）！",
      confusable: "open-minded (樂於接納新事物/意見) vs forward-thinking (為未來作長遠規劃)"
    },
    {
      id: "persistent",
      section: "qualities",
      page: "p.29 #7",
      stage: "qualities",
      word: "persistent",
      textbookForm: "persistent",
      pos: "adj. 形容詞",
      ipa: "/pəˈsɪs.tənt/",
      zhMeaning: "堅持不懈的、鍥而不捨的",
      deepExplanation: "形容人即使面對重重困難或屢次失敗，仍絕不輕言放棄、繼續努力直至成功。發明家愛迪生試了過千次燈絲就是最佳例子！",
      textbookSentence: "Karl is not giving up, no matter how many times he fails. He's very <strong>persistent</strong>.",
      sentenceZh: "無論失敗多少次，Karl 都絕不放棄。他非常堅持不懈。",
      sceneVisual: "🤖 柔和檯燈下，男生 Karl 眉頭緊鎖卻眼神專注，屢敗屢戰地用工具仔細修理桌上的模型機械人。",
      memoryTrick: {
        type: "詞根拆解法",
        content: "<strong>per-</strong>（從頭到尾、貫穿）+ <strong>sist</strong>（站立 stand）+ <strong>-ent</strong> → 無論跌倒幾次依然「從頭到尾站著不倒」＝堅持不懈！"
      },
      collocations: [
        { en: "not give up / never give up", zh: "絕不放棄（必考線索詞！）" },
        { en: "no matter how many times he fails", zh: "無論他失敗多少次" },
        { en: "persistent efforts", zh: "持之以恆的努力" }
      ],
      examTrap: "留意字尾是 <strong>-ent</strong>（<code>persist<u>ent</u></code>），不是 -ant！名詞是 <code>persistence</code>（堅持）；動詞是 <code>persist (in doing sth)</code>。",
      confusable: "persistent (面對失敗不放棄) vs self-disciplined (自律、自覺按計劃行事)"
    },
    {
      id: "results-oriented",
      section: "qualities",
      page: "p.29 #8",
      stage: "qualities",
      word: "results-oriented",
      textbookForm: "results-oriented",
      pos: "adj. 複合形容詞",
      ipa: "/rɪˈzʌlts ˌɔː.ri.en.tɪd/",
      zhMeaning: "以成果為導向的、注重實際成效的",
      deepExplanation: "形容人做事目標明確，高度專注於達成具體成果與預設目標（targets），而不是漫無目的地瞎忙。",
      textbookSentence: "Nadia is a <strong>results-oriented</strong> person. She works hard to achieve all the targets that she has set for her project.",
      sentenceZh: "Nadia 是一個注重成果的人。她努力工作以達成她為專題所設定的所有目標。",
      sceneVisual: "🎯 課室裡，Nadia 一邊盯著手提電腦的進度清單，一邊組裝機械零件，將每一個 Project Target 逐一打勾達成。",
      memoryTrick: {
        type: "拆字防錯法",
        content: "<strong>results</strong>（成果，記得有 <strong>s</strong>！）+ <code>-</code> + <strong>oriented</strong>（以……為方向／導向）→ 像指南針（orient 東方/定位）一樣牢牢指向「成果」＝注重成效！"
      },
      collocations: [
        { en: "achieve all the targets", zh: "達成所有目標（必考線索詞！）" },
        { en: "set targets for a project", zh: "為專題設定目標" },
        { en: "a results-oriented approach", zh: "以成果為本的方法" }
      ],
      examTrap: "超級容易漏字母！課本拼法是 <strong>results-oriented</strong>（留意 <code>results</code> 有 <strong>s</strong>、中間有連字號、<code>oriented</code> 結尾有 <strong>-ed</strong>）！",
      confusable: "results-oriented (以達成目標成果為核心) vs ambitious (志向遠大)"
    },
    {
      id: "self-disciplined",
      section: "qualities",
      page: "p.29 #9",
      stage: "qualities",
      word: "self-disciplined",
      textbookForm: "self-disciplined",
      pos: "adj. 複合形容詞",
      ipa: "/ˌselfˈdɪs.ə.plɪnd/",
      zhMeaning: "自律的、能自我約束的",
      deepExplanation: "形容人不需要別人催促或監督，就能自覺控制自己的時間與行為，每天按部就班完成該做的事（例如天天放學自發留校做研究、考前自動溫書！）。",
      textbookSentence: "Beth stays after school to work on her invention every day. She's very <strong>self-disciplined</strong>.",
      sentenceZh: "Beth 每天放學後都留下來研究她的發明。她非常自律。",
      sceneVisual: "📚 放學鐘聲響過、課室變得安靜，身穿校服的 Beth 依然每天自動自覺坐在電腦與實驗器材前專心鑽研。",
      memoryTrick: {
        type: "拼寫拆解法",
        content: "<strong>self</strong>（自我）+ <code>-</code> + <strong>dis-ci-plined</strong>（紀律）→ 特別注意 <strong>dis + ci + pline + d</strong>，中間有 <code>sc</code>（像 science 科學一樣）＋ 結尾必有 <strong>-d</strong>！"
      },
      collocations: [
        { en: "work on one's invention every day", zh: "每天致力於自己的發明" },
        { en: "stay after school", zh: "放學後留校" },
        { en: "require a high level of self-discipline", zh: "需要高度自律（名詞無 d）" }
      ],
      examTrap: "全單元最易串錯字頭號榜首！記清拼法：<code>self-dis<strong>ci</strong>pline<strong>d</strong></code>（不可漏 <code>c</code>，不可漏連字號，作形容詞時不可漏字尾 <code>d</code>）！",
      confusable: "self-disciplined (adj. 自律的) vs self-discipline (n. 自律能力)"
    },
    {
      id: "practical",
      section: "qualities",
      page: "p.29 範文重點",
      stage: "qualities",
      word: "practical",
      textbookForm: "practical",
      pos: "adj. 形容詞",
      ipa: "/ˈpræk.tɪ.kəl/",
      zhMeaning: "實際的、切實可行的、實用的",
      deepExplanation: "出現在 p.29 紫色範文方框的重點粗體字！形容點子、方法或產品不只天馬行空，而是在現實生活中真正用得著、行得通。",
      textbookSentence: "My friend Eve is a dynamic and energetic person who can think up fun and <strong>practical</strong> ideas effortlessly.",
      sentenceZh: "我的朋友 Eve 是一個充滿活力與幹勁的人，能毫不費力地想出既有趣又實用的點子。",
      sceneVisual: "💡 一個既可愛又真的能每天解決生活煩惱的發明草圖，旁邊寫著「Fun + Useful in real life!」。",
      memoryTrick: {
        type: "詞族聯想法",
        content: "來自 <strong>practice</strong>（實踐／練習）→ 經得起「實踐」考驗的＝<strong>practical</strong>（實用的、切實可行的）！反義詞：<code>impractical</code>（不切實際的）。"
      },
      collocations: [
        { en: "practical ideas / solutions", zh: "實用點子／切實可行的方案" },
        { en: "think up ideas effortlessly", zh: "毫不費力地想出點子" },
        { en: "practical experience", zh: "實戰經驗" }
      ],
      examTrap: "p.29 紫色方框內的粗體字往往會出現在大考 Cloze 或 Vocabulary 題！注意拼寫是 <code>practi<strong>cal</strong></code>，不要和名詞 <code>practice</code> 混淆。",
      confusable: "practical (adj. 實用的、切實的) vs practice (n. 實踐/練習，英式動詞作 practise)"
    },

    // ==================== PART 3: Appendix 5 Phrasal Verbs ====================
    {
      id: "account-for",
      section: "phrasal",
      page: "Appendix 5 #1",
      stage: "phrasal",
      word: "account for",
      textbookForm: "account for",
      pos: "phr. v. 片語動詞",
      ipa: "/əˈkaʊnt fɔːr/",
      zhMeaning: "解釋……的原因、交代清楚；（亦常解「佔……比例」）",
      deepExplanation: "課本考查其核心意思「<strong>解釋原因、作出交代</strong>」（= explain the reason for），通常用於正式或嚴肅場合，例如老師問為何缺席、警方問資金去向。此外在數據圖表寫作中亦常解作「佔某個百分比」（如 account for 30%）。",
      textbookSentence: "Can you <strong>account for</strong> your absence last Friday?",
      sentenceZh: "你能解釋一下你上星期五缺席的原因嗎？",
      sceneVisual: "🏫 課室門口，班主任拿著點名簿認真地問同學：「上星期五為何缺席，可以交代一下原因嗎？」",
      memoryTrick: {
        type: "聯想故事法",
        content: "<strong>account</strong>（帳目、敘述）+ <strong>for</strong>（為了）→ 把「來龍去脈像報帳一樣交代清楚」＝解釋原因！"
      },
      collocations: [
        { en: "account for one's absence / behaviour", zh: "解釋缺席／行為的原因" },
        { en: "account for the delay / mistake", zh: "解釋延誤／失誤的原因" },
        { en: "account for 40% of the total", zh: "佔總數的 40%（進階常見義）" }
      ],
      examTrap: "不可拆分！必須把名詞放在 <code>for</code> 後面（<code>account for your absence</code>）。而且同義詞是 <strong>explain</strong>，考試若考同義替換或情境題（absence / mistake / strange noise），首選 <code>account for</code>！",
      confusable: "account for (解釋原因；佔比例) vs count on (依賴、指望)"
    },
    {
      id: "focus-on",
      section: "phrasal",
      page: "Appendix 5 #2",
      stage: "phrasal",
      word: "focus on",
      textbookForm: "focus on",
      pos: "phr. v. 片語動詞",
      ipa: "/ˈfəʊ.kəs ɒn/",
      zhMeaning: "專注於、集中注意力於",
      deepExplanation: "把全部注意力、精力或時間集中在某件特定事情上，不被其他雜務分心。等同於 <code>concentrate on</code>。",
      textbookSentence: "She decided to <strong>focus on</strong> her studies to improve her grades this semester.",
      sentenceZh: "她決定專注於學業，以提升這個學期的成績。",
      sceneVisual: "📖 柔和檯燈下，女生把手機調成靜音放在一旁，全神貫注於書桌上的英文筆記與溫習重點。",
      memoryTrick: {
        type: "畫面聯想法",
        content: "相機鏡頭對準目標「對焦（focus）」並牢牢鎖定「在……之上（on）」→ 專注於某事！"
      },
      collocations: [
        { en: "focus on one's studies / work", zh: "專注於學業／工作" },
        { en: "focus on + V-ing", zh: "專注於做某事（例：focusing on the present，p.29 範文也出現！）" },
        { en: "stay focused on", zh: "保持專注於" }
      ],
      examTrap: "介詞必用 <strong>on</strong>（❌ focus in / focus at）！而且若後面跟動詞，必須用動名詞 <strong>V-ing</strong>（例如 <code>focus on improving</code>）。",
      confusable: "focus on (= concentrate on 專注於) vs depend on (取決於、依賴)"
    },
    {
      id: "chill-out",
      section: "phrasal",
      page: "Appendix 5 #3",
      stage: "phrasal",
      word: "chill out",
      textbookForm: "chilling out",
      pos: "phr. v. 片語動詞 [不及物]",
      ipa: "/tʃɪl aʊt/",
      zhMeaning: "放鬆一下、歇一歇、冷靜下來（口語）",
      deepExplanation: "非常地道、輕鬆的日常口語片語，指在忙碌或壓力過後「完全放鬆休息、舒舒服服放空」（例如攤在梳化看電視、聽音樂），也可以勸激動的人「別緊張、放鬆點」。",
      textbookSentence: "I'm just <strong>chilling out</strong> in front of the TV.",
      sentenceZh: "我只是在電視機前放鬆休息一下。",
      sceneVisual: "🛋️ 考完試的週末午後，抱著軟綿綿的抱枕舒服地窩在梳化上，悠閒地看著喜愛的電視節目。",
      memoryTrick: {
        type: "畫面聯想法",
        content: "<strong>chill</strong>（涼爽、降溫）+ <strong>out</strong>（徹底地）→ 給發燙的大腦「徹底降降溫」＝放鬆歇息（香港人平時也常說「好 chill」！）"
      },
      collocations: [
        { en: "chill out in front of the TV", zh: "在電視前放鬆放空" },
        { en: "chill out with friends", zh: "跟朋友輕鬆聚聚" },
        { en: "just chill out!", zh: "放輕鬆點！別那麼緊張！" }
      ],
      examTrap: "<code>chill out</code> 是<strong>不及物片語</strong>，後面<strong>不能直接加受詞</strong>（❌ chill out the TV），只能加地點或對象介詞片語（如 <code>in front of the TV</code> / <code>with friends</code>）。",
      confusable: "chill out (悠閒放鬆、日常口語) vs calm down (從緊張／憤怒／驚慌中平靜下來)"
    },
    {
      id: "deal-with",
      section: "phrasal",
      page: "Appendix 5 #4",
      stage: "phrasal",
      word: "deal with",
      textbookForm: "deal with",
      pos: "phr. v. 片語動詞",
      ipa: "/diːl wɪð/",
      zhMeaning: "處理、應付、解決",
      deepExplanation: "指採取行動去面對並處理問題、壓力、投訴或難纏的人事。語氣中性偏正式，在議論文和日常生活都超級高頻！",
      textbookSentence: "I need to find a way to <strong>deal with</strong> the stress.",
      sentenceZh: "我需要找個方法來應付這些壓力。",
      sceneVisual: "🧘 面對堆成小山的考試試卷與壓力烏雲，學生拿出時間表條理分明地將任務逐一拆解消化。",
      memoryTrick: {
        type: "動詞三態口訣",
        content: "記住不規則三態：<strong>deal – dealt – dealt</strong>（讀音變短音 /delt/！）常和 <code>stress / problems / complaints</code> 做老拍檔！"
      },
      collocations: [
        { en: "deal with stress / pressure", zh: "應付壓力" },
        { en: "deal with a problem / crisis", zh: "處理問題／危機" },
        { en: "how to deal with... (留意用 how，不用 what！)", zh: "如何處理……" }
      ],
      examTrap: "大考文法必殺技：① 過去式／過去分詞是 <strong>dealt</strong>（❌ dealed）；② 疑問詞必配 <strong>how</strong>（<code>how to deal with it</code>），因為 <code>do with</code> 才配 <code>what</code>（<code>what to do with it</code>）！",
      confusable: "how to deal with (如何處理) vs what to do with (如何處置)"
    },
    {
      id: "combine-with",
      section: "phrasal",
      page: "Appendix 5 #5",
      stage: "phrasal",
      word: "combine with",
      textbookForm: "combine with",
      pos: "phr. v. 片語動詞",
      ipa: "/kəmˈbaɪn wɪð/",
      zhMeaning: "與……結合、將……混合",
      deepExplanation: "指把兩種或以上的食材、元素、想法或優點「混合／結合在一起」，創造出更好的新組合。標準句型是 <code>combine A with B</code>（把 A 和 B 結合）。",
      textbookSentence: "You can <strong>combine with</strong> fresh fruits and yogurt to make a delicious smoothie.",
      sentenceZh: "你可以把新鮮水果和乳酪混合起來，製作一杯美味的果昔。",
      sceneVisual: "🍓 廚房流理台上，新鮮士多啤梨、香蕉塊與香滑乳酪倒進攪拌機，打成一杯粉紅香甜的果昔！",
      memoryTrick: {
        type: "詞根拆解法",
        content: "<strong>com-</strong>（一起）+ <strong>bi-</strong>（二，同 bicycle 兩個輪）→ 把「兩樣東西合在一起」就是 combine，必配介詞 <strong>with</strong>！"
      },
      collocations: [
        { en: "combine A with B", zh: "將 A 與 B 結合（最標準文法！）" },
        { en: "be combined with sth", zh: "與某物結合（被動式）" },
        { en: "combine work with pleasure", zh: "寓工作於娛樂" }
      ],
      examTrap: "⚠️ 小提示：課本原句寫了 <code>combine with fresh fruits and yogurt</code>，大家要認得這句課本例句；但在自己寫作或改錯題時，最標準的英文用法是 <strong>combine A with B</strong>（例如 <code>combine fresh fruits with yogurt</code> 或 <code>A combines with B</code>）！",
      confusable: "combine ... with (與……結合，介詞用 with) vs connect ... to/with (連接)"
    },
    {
      id: "calm-down",
      section: "phrasal",
      page: "Appendix 5 #6",
      stage: "phrasal",
      word: "calm down",
      textbookForm: "Calm down",
      pos: "phr. v. 片語動詞",
      ipa: "/kɑːm daʊn/",
      zhMeaning: "冷靜下來、平靜下來",
      deepExplanation: "指當人感到緊張（nervous）、憤怒、激動或恐慌時，把情緒壓下來回復平靜。既可自己冷靜（不及物：Calm down!），也可安撫別人（及物：calm someone down）。",
      textbookSentence: "Don't be nervous! <strong>Calm down</strong> and answer the questions.",
      sentenceZh: "別緊張！冷靜下來，回答問題吧。",
      sceneVisual: "😌 考場裡手心冒汗時，老師溫柔地拍拍肩膀示意：「別緊張，靜下心來一步一步作答！」",
      memoryTrick: {
        type: "畫面聯想法",
        content: "情緒波濤洶湧往上衝時，叫它 <strong>down</strong>（降下來）回到 <strong>calm</strong>（風平浪靜）！注意 <code>calm</code> 裡面的 <strong>l 不發音</strong>（/kɑːm/）。"
      },
      collocations: [
        { en: "Calm down!", zh: "冷靜點！" },
        { en: "calm sb down (代名詞放中間：calm him down)", zh: "讓某人冷靜下來" },
        { en: "take a deep breath to calm down", zh: "深呼吸讓自己冷靜下來" }
      ],
      examTrap: "若要安撫別人且用代名詞（him / her / yourself），代名詞必須放在中間：<strong>calm yourself down</strong>（❌ calm down yourself）！明天考場緊張時也記得這招！",
      confusable: "calm down (從緊張/憤怒中平靜) vs chill out (輕鬆放空休閒)"
    },
    {
      id: "put-off",
      section: "phrasal",
      page: "Appendix 5 #7",
      stage: "phrasal",
      word: "put off",
      textbookForm: "put off",
      pos: "phr. v. 片語動詞",
      ipa: "/pʊt ɒf/",
      zhMeaning: "推遲、拖延（= postpone / delay）",
      deepExplanation: "指把本來應該做的事情（如功課、會議、決定）延後到較遲的時間才做。是中學英文考試出現率 TOP 3 的明星片語動詞！",
      textbookSentence: "Don't <strong>put off</strong> your homework until the last minute. Try to finish it early.",
      sentenceZh: "不要把功課拖延到最後一刻。盡量早點完成它。",
      sceneVisual: "⏰ 日曆上的死線近在眼前，提醒自己別當「拖延症患者」，趁早把功課與溫習搞定！",
      memoryTrick: {
        type: "畫面對比法",
        content: "把要做的事「放（put）到時間表外（off）」→ 就是<strong>推遲、拖延</strong>！同義詞是 <code>postpone</code>。記得「不要把今天的事推遲到明天」：Never put off till tomorrow..."
      },
      collocations: [
        { en: "put off sth until the last minute", zh: "把某事拖延到最後一刻" },
        { en: "put off + V-ing", zh: "推遲做某事（必考動名詞！如 put off doing homework）" },
        { en: "put it off (代名詞放中間！)", zh: "把它推遲" }
      ],
      examTrap: "三大必考陷阱：① <code>put off</code> 後接動詞<strong>必用 V-ing</strong>（❌ put off to do → ✅ put off <u>doing</u>）；② 代名詞必放中間（<code>put it off</code>）；③ 三態同形 <code>put – put – put</code>！",
      confusable: "put off (推遲) vs put out (撲滅火焰) vs put on (穿上) vs put up with (忍受)"
    },
    {
      id: "look-for",
      section: "phrasal",
      page: "Appendix 5 #8",
      stage: "phrasal",
      word: "look for",
      textbookForm: "look for",
      pos: "phr. v. 片語動詞",
      ipa: "/lʊk fɔːr/",
      zhMeaning: "尋找（強調「找的過程」）",
      deepExplanation: "指試圖找到遺失的物件、合適的人或機會（= search for）。注意它強調的是「尋找的動作過程」，而非「找到的結果」（找到是 <code>find</code>）。",
      textbookSentence: "I am going to <strong>look for</strong> my keys. I can't find them anywhere.",
      sentenceZh: "我要去找我的鎖匙。我到處都找不到它們。",
      sceneVisual: "🔑 出門前翻開書包、梳化縫隙和書桌抽屜，四處尋找不見蹤影的鎖匙。",
      memoryTrick: {
        type: "Look 家族一次過",
        content: "<strong>look for</strong>＝尋找（為了某物而看）；<strong>look after</strong>＝照顧（跟在身後看顧）；<strong>look up</strong>＝查字典（抬頭翻查）；<strong>look forward to + V-ing</strong>＝期待！"
      },
      collocations: [
        { en: "look for keys / a job / clues", zh: "找鎖匙／找工作／找線索" },
        { en: "can't find sth anywhere", zh: "到處都找不到某物" }
      ],
      examTrap: "課本原句剛好同時示範了 <code>look for</code>（尋找過程）和 <code>find</code>（找到結果）的區別！另外 <code>look for</code> 不可拆開（❌ look my keys for）。",
      confusable: "look for (尋找動作) vs find (找到結果) vs look after (照顧)"
    },
    {
      id: "think-about",
      section: "phrasal",
      page: "Appendix 5 #9",
      stage: "phrasal",
      word: "think about",
      textbookForm: "think about",
      pos: "phr. v. 片語動詞",
      ipa: "/θɪŋk əˈbaʊt/",
      zhMeaning: "考慮、仔細思考",
      deepExplanation: "指在做決定之前，花時間在腦中反覆思量各個選項的利弊（= consider），或者心中想起某人某事。",
      textbookSentence: "I need to <strong>think about</strong> my options before making a decision.",
      sentenceZh: "在作決定之前，我需要仔細考慮我的選項。",
      sceneVisual: "🤔 站在十字路口的思想泡泡中，一邊衡量選項 A，一邊衡量選項 B，冷靜權衡後才下決定。",
      memoryTrick: {
        type: "對比記憶法",
        content: "<strong>think about</strong> = 圍繞（about）一件事反覆思考、權衡考慮；<strong>think of</strong> = 突然想到點子／對某事的評價；<strong>think up</strong>（p.29 範文）= 想出創意點子！"
      },
      collocations: [
        { en: "think about one's options", zh: "考慮自己的選項" },
        { en: "before making a decision", zh: "在作決定前（留意 before + V-ing 及 make a decision！）" },
        { en: "think about + V-ing", zh: "考慮做某事" }
      ],
      examTrap: "留意動詞不規則三態 <code>think – thought – thought</code>，且介詞 <code>about</code> 後面如果接動詞必須加 <strong>-ing</strong>（如 <code>think about joining the club</code>）。",
      confusable: "think about (仔細考慮選項) vs think up (想出新點子，見 p.29) vs think over (反覆深思熟慮)"
    },
    {
      id: "breathe-in-out",
      section: "phrasal",
      page: "Appendix 5 #10",
      stage: "phrasal",
      word: "breathe in / out",
      textbookForm: "breathe in ... breathe out",
      pos: "phr. v. 片語動詞",
      ipa: "/briːð ɪn / aʊt/",
      zhMeaning: "吸氣／呼氣",
      deepExplanation: "指將空氣吸入肺部（<code>breathe in</code> = inhale）再慢慢吐出（<code>breathe out</code> = exhale）。常用於運動、瑜伽、正念減壓或紓緩緊張情緒。",
      textbookSentence: "She instructed the class to <strong>breathe in</strong> through their noses and <strong>breathe out</strong> through their mouths.",
      sentenceZh: "她指導全班同學用鼻子吸氣，並用嘴巴呼氣。",
      sceneVisual: "🌬️ 窗邊微風輕拂，同學們閉上雙眼，隨著清新的氣流用鼻深深吸氣（in）、用口緩緩吐氣（out），身心徹底放鬆。",
      memoryTrick: {
        type: "拼寫救命口訣",
        content: "超級易混淆字：<strong>breath</strong>（無 e，短音 /breθ/，名詞「呼吸」）；<strong>breathe</strong>（有 e，長音 /briːð/，動詞「呼吸」）！口訣：「<strong>有 e 才能拉長氣（長音）做動作！</strong>」"
      },
      collocations: [
        { en: "breathe in deeply through one's nose", zh: "用鼻子深吸一口氣" },
        { en: "breathe out slowly through one's mouth", zh: "用嘴巴慢慢呼氣" },
        { en: "instruct sb to do sth", zh: "指導／指示某人做某事" }
      ],
      examTrap: "全頁最大串字地雷！！作動詞 <code>breathe in / out</code> 時，<strong>絕對不能漏掉字尾的 e</strong>（❌ breath in → ✅ <strong>breathe in</strong>）！同時留意介詞 <code>through</code>（透過鼻子/嘴巴）。",
      confusable: "breathe (v. 呼吸，有 e) vs breath (n. 氣息，無 e，例：take a deep breath)"
    }
  ],

  // P.29 紫色範文拆解 (閱讀/寫作/Cloze 高分寶庫)
  modelParagraph: {
    title: "Unit 3 (p.29) 必讀高分範文精析：My Friend Eve",
    intro: "課本 p.29 底部紫色方框把 7 個核心創科者形容詞串連成一段極具考試價值的段落，非常容易被改編成大考 Cloze（綜合填空）或寫作參考範本！",
    segments: [
      { text: "My friend Eve is a ", highlight: false },
      { text: "dynamic", highlight: true, wordId: "dynamic", note: "充滿活力與創意" },
      { text: " and energetic person who can ", highlight: false },
      { text: "think up", highlight: false, bonus: "片語：想出（點子）" },
      { text: " fun and ", highlight: false },
      { text: "practical", highlight: true, wordId: "practical", note: "實用的、切實可行的" },
      { text: " ideas effortlessly. She is also ", highlight: false },
      { text: "ambitious", highlight: true, wordId: "ambitious", note: "有抱負的" },
      { text: " and ", highlight: false },
      { text: "courageous", highlight: true, wordId: "courageous", note: "勇敢的" },
      { text: ", while being ", highlight: false },
      { text: "flexible", highlight: true, wordId: "flexible", note: "靈活變通的" },
      { text: " at the same time. She always shows a strong desire to succeed, as well as a willingness to try out new ways of doing things. Furthermore, rather than just focusing on the present, Eve is ", highlight: false },
      { text: "forward-thinking", highlight: true, wordId: "forward-thinking", note: "具前瞻性的（記得連字號！）" },
      { text: " and ", highlight: false },
      { text: "open-minded", highlight: true, wordId: "open-minded", note: "思想開明的（記得 -ed！）" },
      { text: " about new possibilities. She has what it takes to be a promising inventor. I'm eager to hear about her next innovative idea.", highlight: false }
    ],
    translation: "我的朋友 Eve 是一個充滿活力與幹勁的人，能夠毫不費力地想出既有趣又實用的點子。她既有抱負又勇敢，同時亦靈活變通。她總是展現出強烈的成功慾望，以及嘗試新做事方式的意願。此外，Eve 不只著眼於當下，而是對新可能性充滿前瞻性且思想開明。她具備成為一位前途無量的發明家所需的條件。我非常期待聽到她下一個創新點子。",
    bonusPhrases: [
      { en: "think up (ideas)", zh: "想出（新點子）", tip: "比 think of 更有「發揮創意構思」的感覺" },
      { en: "effortlessly", zh: "毫不費力地", tip: "副詞修飾動詞 think up，寫作超加分！" },
      { en: "rather than + V-ing", zh: "而不是……", tip: "連接對比句，例：rather than just focusing on..." },
      { en: "has what it takes to be...", zh: "具備成為……所需的條件／潛質", tip: "神級萬用寫作金句！" },
      { en: "a promising inventor", zh: "一位前途無量／甚具潛力的發明家", tip: "promising = 有前途的、大有可為的" },
      { en: "be eager to do sth", zh: "熱切期待做某事", tip: "比 want to 更高級！" }
    ]
  }
};
