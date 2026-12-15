// 互動刷題＋拆題糾錯＋同類鞏固出題引擎
// 涵蓋 Unit 3 (p.27-29) 及 Appendix 5 全部 38 個核心考點

window.QUIZ_BANK = {
  // 主題庫：情境 MC、介詞防伏、詞形填空
  questions: [
    // ==================== 1. Invention Process (MC & Trap & Fill) ====================
    {
      id: "q-analyse-1",
      type: "mc",
      category: "process",
      targetWordId: "analyse",
      badge: "情境選擇題",
      prompt: "The AI traffic system ______ thousands of live camera feeds every second to predict traffic jams accurately.",
      clue: "thousands of live camera feeds every second to predict",
      options: ["analyses", "finalises", "launches", "visualises"],
      answer: "analyses",
      wrongReasons: {
        "finalises": "finalise 指「最終定案、定稿」，系統每秒都在不斷運算即時數據，不是「定稿」。",
        "launches": "launch 指「推出市場／發射」，不能搭配 live camera feeds（即時鏡頭畫面）。",
        "visualises": "visualise 指「將數據以圖表呈現出來令人看見」，這裡系統是在背後「分析運算以作預測」，非製作圖表。"
      },
      breakdown: "① 先看主語：The AI traffic system（第三人稱單數）＋時間狀語 every second（現在簡單式）→ 動詞要加 -s。② 題眼線索：處理大量 live camera feeds 去「預測塞車」＝需要「分析數據」，因此選英式拼寫 <strong>analyses</strong>。",
      memoryHook: "ana（拆開）+ lyse（解開）→ 把大量即時數據拆開運算！記住香港大考用英式 s：analyse。",
      followUp: {
        prompt: "Before designing the new app, the team carefully ______ the survey results from 500 teenagers.",
        clue: "survey results from 500 teenagers / Before designing",
        options: ["analysed", "launched", "empathised", "refined"],
        answer: "analysed",
        wrongReasons: {
          "launched": "問卷結果（survey results）是用來分析的，不是推出市場的產品。",
          "empathised": "empathise 必須配介詞 with 且對象通常是人（users），不可直接接 survey results。",
          "refined": "refine 是改良產品／技術，不可用於 survey results。"
        },
        breakdown: "題眼：<strong>survey results（問卷結果）</strong>＋在設計前（Before designing）的準備工序 → 對數據結果進行「分析」，過去式為 <strong>analysed</strong>。"
      }
    },
    {
      id: "q-empathise-1",
      type: "trap",
      category: "process",
      targetWordId: "empathise",
      badge: "介詞＆拼寫防伏",
      prompt: "To create truly useful products for the elderly, designers need to ______ them and understand their daily struggles.",
      clue: "understand their daily struggles / products for the elderly",
      options: ["empathise with", "empathise to", "empathise for", "empathize"],
      answer: "empathise with",
      wrongReasons: {
        "empathise to": "介詞錯誤！empathise 固定配介詞 with，絕不配 to。",
        "empathise for": "介詞錯誤！只有名詞 empathy 才配 for（show empathy for sb），動詞必須用 empathise with。",
        "empathize": "兩大錯誤：① 用了美式拼寫 -ize；② 漏了必要介詞 with，不能直接接 them！"
      },
      breakdown: "① 語境線索：理解長者的日常困難（understand their daily struggles）＝設身處地產生共鳴。② 雙重防伏：香港考英式 <strong>empathise</strong>（用 s），且動詞必配介詞 <strong>with</strong>！",
      memoryHook: "em（進入）+ path（感受）+ ise + WITH → 與用家「一起（with）」進入他們的感受！",
      followUp: {
        prompt: "Good inventors can ______ visually impaired users by testing their designs blindfolded.",
        clue: "testing their designs blindfolded（蒙眼親自體驗）",
        options: ["empathise with", "experiment for", "inspire by", "solution to"],
        answer: "empathise with",
        wrongReasons: {
          "experiment for": "experiment 必配 with（experiment with sth），且對象是新材料／方法，非視障人士。",
          "inspire by": "語意及語態不符，主語是發明家主動去理解用家。",
          "solution to": "solution 是名詞，can 後面必須接原形動詞！"
        },
        breakdown: "題眼：<strong>testing blindfolded（蒙眼親身體驗）</strong>正正就是「從對方角度感受困難」＝<strong>empathise with</strong>！"
      }
    },
    {
      id: "q-define-1",
      type: "fill",
      category: "process",
      targetWordId: "define-the-problem",
      badge: "詞形變化填空",
      prompt: "Elaine spent two weeks ______ (define) the problem clearly before sketching her first draft.",
      clue: "spent two weeks + ___ / before sketching",
      acceptedAnswers: ["defining"],
      displayAnswer: "defining",
      breakdown: "① 黃金文法句型：<strong>spend + 時間/金錢 + (in) V-ing</strong>！② 動詞 <code>define</code> 以不發音的 e 結尾，加 ing 時必須「去 e 加 ing」→ <strong>defining</strong>。",
      memoryHook: "記口訣：「spend 時間 + V-ing」！而且 define 去 e 變 defining。",
      followUp: {
        prompt: "Before jumping straight into coding, the engineers spent hours ______ the core problem.",
        clue: "spent hours + ___ / the core problem",
        options: ["defining", "define", "to define", "refining"],
        answer: "defining",
        wrongReasons: {
          "define": "spend 後面不能接原形動詞！",
          "to define": "常見港生陷阱：spend time 後面必須接 V-ing，不可用 to-infinitive！",
          "refining": "refine 是把已有產品改良得更精細，這裡是動手寫程式前先「界定核心問題」。"
        },
        breakdown: "題眼：<strong>spent hours + V-ing</strong>＋<strong>the core problem</strong> → 必須選動名詞 <strong>defining</strong>。"
      }
    },
    {
      id: "q-demand-1",
      type: "trap",
      category: "process",
      targetWordId: "demand",
      badge: "介詞配搭必考",
      prompt: "With more students studying from home, there has been a sharp rise in the ______ online revision tools.",
      clue: "a sharp rise in the ___ online revision tools",
      options: ["demand for", "demand of", "demand to", "demand with"],
      answer: "demand for",
      wrongReasons: {
        "demand of": "受中文「……的需求」干擾最易錯選 of！英文「對某物的需求」固定用 for。",
        "demand to": "demand to 後面通常接動詞（demand to know），名詞「對物品的需求」不用 to。",
        "demand with": "沒有 demand with 這個搭配。"
      },
      breakdown: "課本原句：<code>a rising demand <strong>for</strong> online learning materials</code>。看到「對某產品／資源的需求上升」，介詞鎖定 <strong>for</strong>！",
      memoryHook: "demand FOR = 為了（for）買到某物而產生的需求！",
      followUp: {
        prompt: "Electric cars are in high ______ as fuel prices continue to increase.",
        clue: "in high ___ / fuel prices continue to increase",
        options: ["demand", "feedback", "prototype", "testing"],
        answer: "demand",
        wrongReasons: {
          "feedback": "feedback 是意見回饋，沒有 in high feedback 的說法。",
          "prototype": "prototype 是初版原型，與油價上升導致電動車搶手無關。",
          "testing": "testing 是測試工序，不配 in high。"
        },
        breakdown: "固定高頻片語 <strong>in high demand</strong>＝「需求極高、非常搶手」。"
      }
    },
    {
      id: "q-feature-function-1",
      type: "mc",
      category: "process",
      targetWordId: "feature",
      badge: "易混淆雙胞胎對決",
      prompt: "The most eye-catching ______ of this new umbrella is its built-in LED flashlight in the handle.",
      clue: "most eye-catching ___ / built-in LED flashlight（獨特賣點）",
      options: ["feature", "function", "feedback", "demand"],
      answer: "feature",
      wrongReasons: {
        "function": "function 強調「基本功用／能執行的任務」（如雨傘的功能是擋雨），而 eye-catching（最吸睛的賣點／設計特色）是指 feature！",
        "feedback": "feedback 是用家意見，語意完全不合。",
        "demand": "demand 是市場需求，不能形容雨傘手把上的內置電筒。"
      },
      breakdown: "題眼：<strong>most eye-catching（最吸睛）</strong>＋某樣特別配備（built-in LED）→ 強調產品的「獨特特色／賣點」用單數可數名詞 <strong>feature</strong>！",
      memoryHook: "Feature = 特色賣點（foldable / built-in LED）；Function = 功能用途（far more functions）。",
      followUp: {
        prompt: "Compared to old calculators, modern smartphones are much faster and have far more ______.",
        clue: "far more ___（修飾可數名詞複數！）",
        options: ["functions", "function", "feedbacks", "design"],
        answer: "functions",
        wrongReasons: {
          "function": "far more 後面接可數名詞必須用複數 functions！",
          "feedbacks": "超級地雷！feedback 是不可數名詞，永遠不能加 s！",
          "design": "語意不符，且沒加複數。"
        },
        breakdown: "題眼：<strong>far more（遠多得多）</strong>修飾可數名詞複數＋比較舊計算機與現代手機的實用功用 → <strong>functions</strong>！"
      }
    },
    {
      id: "q-feedback-1",
      type: "trap",
      category: "process",
      targetWordId: "feedback",
      badge: "可數／不可數超級地雷",
      prompt: "After the trial run, the app developer collected ______ from beta testers to fix the bugs.",
      clue: "collected ___ from beta testers to fix the bugs",
      options: ["a lot of feedback", "many feedbacks", "several feedbacks", "a feedback"],
      answer: "a lot of feedback",
      wrongReasons: {
        "many feedbacks": "雙重致命錯誤！feedback 不可數，既不能用 many，也不能加 s！",
        "several feedbacks": "several 只配可數複數名詞，feedback 不可加 s。",
        "a feedback": "不可數名詞不可直接加不定冠詞 a，只能說 a piece of feedback。"
      },
      breakdown: "大考 Proofreading 頭號常客：<strong>feedback 永遠是不可數名詞 [U]</strong>！因此必須用 <code>some / much / a lot of / useful + feedback</code>（絕無 s）。",
      memoryHook: "把 feedback 當成 water（水）：你不會說 many waters，同樣絕不說 many feedbacks！",
      followUp: {
        prompt: "Kelly decided to upgrade the microphone battery based on ______ from musicians.",
        clue: "based on ___ from musicians",
        options: ["feedback", "feedbacks", "prototype", "solution"],
        answer: "feedback",
        wrongReasons: {
          "feedbacks": "不可數名詞切忌加 s！",
          "prototype": "prototype 是樣品原型，不是來自音樂家的意見。",
          "solution": "solution 是解決方案，且單數可數名詞缺冠詞 a。"
        },
        breakdown: "題眼：<strong>based on ___ from musicians</strong>（根據音樂家的回饋意見），選不可數名詞原形 <strong>feedback</strong>。"
      }
    },
    {
      id: "q-experiment-1",
      type: "trap",
      category: "process",
      targetWordId: "experiment",
      badge: "介詞＆詞義辨析",
      prompt: "To make healthier ice cream, the chef is currently ______ plant-based milk and natural fruit sweeteners.",
      clue: "chef is currently ___ plant-based milk（嘗試新材料試驗）",
      options: ["experimenting with", "experiencing with", "experimenting to", "empathising with"],
      answer: "experimenting with",
      wrongReasons: {
        "experiencing with": "字形干擾陷阱！experience 是「經歷／體驗」，不解作「用新材料做實驗」，亦不配 with。",
        "experimenting to": "介詞錯誤！用某種新材料／方法進行試驗，必配介詞 with。",
        "empathising with": "empathise with 的對象是人（同理某人），廚師不可能同理植物奶！"
      },
      breakdown: "① 語境：廚師嘗試用植物奶和天然果糖研製健康雪糕 → 動詞 <code>experiment</code>。② 現在進行式 <code>is currently ___</code>＋固定介詞 <strong>with</strong> → <strong>experimenting with</strong>。",
      memoryHook: "看到科學家、廚師或設計師「嘗試用新配方／新材料」＝ experiment WITH！",
      followUp: {
        prompt: "Scientists have been ______ new biodegradable plastics to replace single-use packaging.",
        clue: "new biodegradable plastics to replace",
        options: ["experimenting with", "inspired by", "putting off", "accounting for"],
        answer: "experimenting with",
        wrongReasons: {
          "inspired by": "被動語意不合（been inspired by 意為「被啟發」，主語科學家是主動試驗新物料）。",
          "putting off": "put off 是推遲拖延，意思完全相反。",
          "accounting for": "account for 是解釋原因，不合語境。"
        },
        breakdown: "題眼：<strong>Scientists have been ___ new biodegradable plastics</strong> → 科學家一直在用新可降解塑膠做試驗＝<strong>experimenting with</strong>。"
      }
    },
    {
      id: "q-finalise-1",
      type: "fill",
      category: "process",
      targetWordId: "finalise",
      badge: "被動語態＆英式拼寫",
      prompt: "The team is still making last-minute changes to the poster — the design has not been ______ (finalise) yet.",
      clue: "still making changes / has not been ___ yet（被動＋英式拼寫）",
      acceptedAnswers: ["finalised"],
      displayAnswer: "finalised",
      breakdown: "① 線索：仍在作最後修改（still making changes）→ 設計「還未被最終定案」。② 文法結構：<code>has not been + 過去分詞 (p.p.)</code>。③ 英式拼寫用 <strong>s</strong> → <strong>finalised</strong>！",
      memoryHook: "final（最後）+ ised（英式被動）＝ 敲定成最終版本！",
      followUp: {
        prompt: "Once the safety rules are ______, the company will announce the official launch date.",
        clue: "Once the safety rules are ___ / announce the official launch date",
        options: ["finalised", "finalized", "brainstormed", "empathised"],
        answer: "finalised",
        wrongReasons: {
          "finalized": "香港中學大考標準為英式英文，切記使用 -ised！",
          "brainstormed": "公布正式上市日期前，安全規則是要「最終敲定」，而非還在腦力激盪階段。",
          "empathised": "語意完全不合。"
        },
        breakdown: "題眼：在正式公布上市日期前（announce the official launch date），規則必須先「最終定案」→ 被動式 <strong>finalised</strong>。"
      }
    },
    {
      id: "q-inspired-1",
      type: "mc",
      category: "process",
      targetWordId: "inspired-by",
      badge: "仿生設計與被動語態",
      prompt: "The nose of Japan's high-speed Shinkansen bullet train was ______ the streamlined beak of a kingfisher.",
      clue: "nose of bullet train was ___ the beak of a kingfisher（模仿大自然）",
      options: ["inspired by", "inspiring by", "experimented with", "launched on"],
      answer: "inspired by",
      wrongReasons: {
        "inspiring by": "語態錯誤！車頭是「受到啟發」（被動，用 -ed），inspiring 是「令人鼓舞的」且不配 by。",
        "experimented with": "主語是新幹線車頭（物件），不是科學家，不會「用鳥喙做實驗」。",
        "launched on": "launch on the market 指推出市場，語意不合。"
      },
      breakdown: "題眼：新幹線車頭模仿翠鳥鳥喙（仿生設計 Biomimicry）→ 主語是設計作品，必用被動結構 <strong>was inspired by</strong>！",
      memoryHook: "in（進入）+ spire（氣息）→ 靈感吹入設計之中！記牢：be inspired BY。",
      followUp: {
        prompt: "Velcro (魔術貼) was invented in 1941 after a Swiss engineer was ______ tiny plant burrs sticking to his dog's fur.",
        clue: "tiny plant burrs sticking to his dog's fur（從植物獲得靈感）",
        options: ["inspired by", "modified by", "visualised by", "put off by"],
        answer: "inspired by",
        wrongReasons: {
          "modified by": "工程師不可能「被植物毛刺修改」。",
          "visualised by": "語意不合。",
          "put off by": "put off by 解作「感到反感／打退堂鼓」，與由此發明魔術貼相反。"
        },
        breakdown: "題眼：看到毛刺黏在狗毛上而發明魔術貼 → 受大自然啟發＝<strong>inspired by</strong>。"
      }
    },
    {
      id: "q-launch-1",
      type: "mc",
      category: "process",
      targetWordId: "launch",
      badge: "產品上市＆拼寫防錯",
      prompt: "A new series of solar-powered backpacks will be ______ on the market next spring.",
      clue: "will be ___ on the market next spring",
      options: ["launched", "lunched", "refined", "defined"],
      answer: "launched",
      wrongReasons: {
        "lunched": "超級常見串字烏龍！lunch 是午餐，launch 才有字母 a（像火箭尖頭）代表「推出／發射」！",
        "refined": "refine 是改良打磨，不配 on the market。",
        "defined": "define 是界定問題，不配 on the market。"
      },
      breakdown: "題眼：<strong>on the market（在市場上）</strong>＋<strong>next spring（下個春天）</strong>＋被動式 <code>will be + p.p.</code> → 新產品「推出市場」必用 <strong>launched</strong>！",
      memoryHook: "火箭尖頭是 A → l<strong>a</strong>unch（發射／上市），千萬別拼成午餐 lunch！",
      followUp: {
        prompt: "The start-up plans to ______ its eco-friendly water bottle right before Earth Day.",
        clue: "plans to ___ its eco-friendly water bottle right before Earth Day",
        options: ["launch", "launched", "analyse", "empathise"],
        answer: "launch",
        wrongReasons: {
          "launched": "文法錯誤！plans to 後面必須接原形動詞（bare infinitive）！",
          "analyse": "不會在地球日前「分析」自己的環保水樽，而是「推出」它。",
          "empathise": "語意及介詞均不符。"
        },
        breakdown: "題眼：<code>plans to + 原形動詞</code>＋在地球日前推出新環保產品 → <strong>launch</strong>。"
      }
    },
    {
      id: "q-modify-refine-1",
      type: "mc",
      category: "process",
      targetWordId: "modify",
      badge: "Modify vs Refine 精準辨析",
      prompt: "Because the original wooden frame was too expensive to produce, the factory ______ the design to keep costs down.",
      clue: "too expensive / keep costs down（為控制成本而修改結構）",
      options: ["modified", "brainstormed", "visualised", "empathised"],
      answer: "modified",
      wrongReasons: {
        "brainstormed": "brainstorm 是集思廣益想點子，不能直接說 brainstorm the design to keep costs down。",
        "visualised": "visualise 是把數據視覺化，無法降低生產成本。",
        "empathised": "empathise 需配 with 且對象是人。"
      },
      breakdown: "題眼：<strong>too expensive / keep costs down（壓低成本）</strong>→ 課本 p.28 #13 經典情境！為了降低成本或配合條件而調整原有設計＝<strong>modified</strong>（注意去 y 變 ied）。",
      memoryHook: "modify（改變模式／條件，如減成本）；refine（re + fine，再打磨令其更流暢精緻）。",
      followUp: {
        prompt: "After several trials, Morris ______ the robotic arm's joints so that it could pick up fragile eggs much more smoothly.",
        clue: "pick up fragile eggs much more smoothly（令運作更流暢精細）",
        options: ["refined", "defined", "launched", "demanded"],
        answer: "refined",
        wrongReasons: {
          "defined": "define 是界定問題，和「移動更順暢」無關。",
          "launched": "launch 是推出市場，不會因為推出而令機械關節動得更順。",
          "demanded": "demand 是要求，語意完全不合。"
        },
        breakdown: "題眼：<strong>much more smoothly（更順暢）</strong>＋<strong>fragile eggs（精密控制）</strong>→ 精雕細琢打磨改良＝<strong>refined</strong>！"
      }
    },
    {
      id: "q-prototype-1",
      type: "mc",
      category: "process",
      targetWordId: "prototype",
      badge: "發明工序核心詞",
      prompt: "Before mass-producing the smart watch, engineers built a working ______ to test its battery life and comfort.",
      clue: "Before mass-producing / built a working ___ to test",
      options: ["prototype", "feedback", "solution", "demand"],
      answer: "prototype",
      wrongReasons: {
        "feedback": "feedback 是用家意見（不可數，且不能 build a working feedback）。",
        "solution": "solution 是解決方案，不能說 build a working solution to test its battery life。",
        "demand": "demand 是需求，無法用實體製作（build）來測試電量。"
      },
      breakdown: "題眼：<strong>Before mass-producing（大量生產前）</strong>＋<strong>built a working ___ to test</strong> → 專供測試的初版實體樣品＝<strong>prototype</strong>！",
      memoryHook: "proto（第一／原始）+ type（模型）→ 第一個做出來試用的「原型」！",
      followUp: {
        prompt: "Benny received helpful feedback ______ his chair prototype and tweaked the armrests.",
        clue: "feedback ___ his chair prototype（介詞精準配搭！）",
        options: ["on", "to", "with", "at"],
        answer: "on",
        wrongReasons: {
          "to": "solution 才配 to；針對某作品／原型的意見配 on。",
          "with": "empathise / experiment 才配 with。",
          "at": "不與 feedback 搭配。"
        },
        breakdown: "課本 p.28 #14 原句再現：<code>receiving feedback <strong>on</strong> the prototype</code>！針對某事物的回饋用介詞 <strong>on</strong>。"
      }
    },
    {
      id: "q-solution-1",
      type: "trap",
      category: "process",
      targetWordId: "solution-to",
      badge: "介詞必殺防伏",
      prompt: "Smart traffic lights offer an effective ______ urban congestion during rush hours.",
      clue: "offer an effective ___ urban congestion",
      options: ["solution to", "solution of", "solution for", "solve to"],
      answer: "solution to",
      wrongReasons: {
        "solution of": "中式英文頭號陷阱！不要把「……的」直譯成 of！",
        "solution for": "雖然偶見口語，但香港中學課本與標準考試永遠只認 solution to！",
        "solve to": "雙重錯誤：an effective 後必須接名詞，且動詞 solve 後不能加 to！"
      },
      breakdown: "① 冠詞＋形容詞 <code>an effective ___</code> → 必接名詞 <code>solution</code>。② 記牢「鎖匙／答案／方案」三兄弟永遠配 <strong>to</strong> → <strong>solution to</strong>！",
      memoryHook: "the key TO / the answer TO / a solution TO — 全部都配 TO！",
      followUp: {
        prompt: "Driverless cars help prevent accidents ______ avoiding human fatigue and distraction.",
        clue: "prevent accidents ___ avoiding human fatigue（p.28 #16 句型複習）",
        options: ["through", "on", "of", "for"],
        answer: "through",
        wrongReasons: {
          "on": "on avoiding 語意不成立。",
          "of": "of 不表示「透過某種方式」。",
          "for": "for 表示目的，不是「透過某種手段／途徑」。"
        },
        breakdown: "課本 p.28 #16 原句亮點結構：<code><strong>through + V-ing</strong></code>（透過做某事），表示達成目標的方法途徑！"
      }
    },
    {
      id: "q-testing-1",
      type: "mc",
      category: "process",
      targetWordId: "testing",
      badge: "不可數工序詞",
      prompt: "We have done thorough ______ of the new noise-cancelling headset to ensure it works flawlessly.",
      clue: "done thorough ___ of the new headset to ensure it works",
      options: ["testing", "brainstorm", "designing", "empathy"],
      answer: "testing",
      wrongReasons: {
        "brainstorm": "brainstorm 主要是動詞（腦力激盪），且耳機已造好，現在是檢查它是否運作良好。",
        "designing": "done thorough designing 不符合搭配，設計階段已在製造之前完成。",
        "empathy": "empathy 是同理心，與檢查耳機是否正常運作無關。"
      },
      breakdown: "題眼：<strong>done thorough ___ of... to ensure it works（確保它運作正常）</strong> → 課本 p.28 #17 固定搭配 <code>do some testing of sth</code>，選 <strong>testing</strong>！",
      memoryHook: "do some testing of sth = 對產品進行一連串「測試工序」（不可數，無需加 s）。",
      followUp: {
        prompt: "Before the electric wheelchair could be sold, it had to pass strict safety ______.",
        clue: "pass strict safety ___",
        options: ["testing", "brainstorming", "visualising", "chilling"],
        answer: "testing",
        wrongReasons: {
          "brainstorming": "安全標準不會用腦力激盪去「通過」。",
          "visualising": "visualise 是把數據圖表化。",
          "chilling": "chill out 是放鬆，完全無關。"
        },
        breakdown: "常見創科搭配：<strong>safety testing（安全測試）</strong>／<strong>product testing（產品測試）</strong>。"
      }
    },
    {
      id: "q-brainstorm-1",
      type: "mc",
      category: "process",
      targetWordId: "brainstorm",
      badge: "團隊合作情境",
      prompt: "Let's gather around the whiteboard and ______ fresh ideas to make our school website more interactive.",
      clue: "gather around the whiteboard / fresh ideas",
      options: ["brainstorm", "account for", "finalise", "put off"],
      answer: "brainstorm",
      wrongReasons: {
        "account for": "account for 是解釋原因，不能配 fresh ideas。",
        "finalise": "圍著白板想「新鮮點子」是構思初期，不是最終定案（finalise）。",
        "put off": "put off 是拖延，與團隊積極想點子相反。"
      },
      breakdown: "題眼：<strong>gather around the whiteboard（圍著白板）</strong>＋<strong>fresh ideas（新鮮點子）</strong> → 團隊集思廣益＝<strong>brainstorm</strong>（及物動詞，直接接 ideas，不加 about）！",
      memoryHook: "brain（大腦）+ storm（風暴）＝ 在白板前掀起創意大風暴！",
      followUp: {
        prompt: "Rachel is meeting her design team to brainstorm ways of ______ the app's user experience.",
        clue: "ways of + ___（介詞後動詞形態！）",
        options: ["improving", "improve", "improved", "to improve"],
        answer: "improving",
        wrongReasons: {
          "improve": "介詞 of 後面不可接原形動詞！",
          "improved": "此處需要動名詞作 of 的受詞，不是過去式。",
          "to improve": "留意：ways TO improve 可用 to，但題目已寫了 ways OF，介詞 of 後必用 V-ing！"
        },
        breakdown: "課本 p.28 #18 必考語法點：<strong>ways of + V-ing</strong>（改善的方法）＝ <strong>improving</strong>！"
      }
    },
    {
      id: "q-visualise-1",
      type: "fill",
      category: "process",
      targetWordId: "visualise",
      badge: "英式拼寫填空",
      prompt: "Using colourful pie charts and timelines helped the students ______ (visual) the historical data much more easily.",
      clue: "pie charts and timelines / helped the students ___ the data",
      acceptedAnswers: ["visualise"],
      displayAnswer: "visualise",
      breakdown: "① 文法結構：<code>help + sb + 原形動詞</code>（不加 to 亦可）。② 題眼：用圓餅圖和時間軸把數據呈現出來令人看懂 → 動詞「使視覺化」。③ 香港考英式拼寫 <strong>-ise</strong> → <strong>visualise</strong>！",
      memoryHook: "vis（看）+ ual + ise（英式動詞）＝ 把枯燥數字變成「看得見的圖表」！",
      followUp: {
        prompt: "Joe presented his research findings in infographics so that the audience could easily ______ the trends.",
        clue: "presented in infographics / easily ___ the trends",
        options: ["visualise", "visualize", "empathise", "modify"],
        answer: "visualise",
        wrongReasons: {
          "visualize": "美式拼寫！香港大考請務必選英式 visualise。",
          "empathise": "empathise 需配 with 且對象是人。",
          "modify": "觀眾看資訊圖表不是去「修改」趨勢，而是「看懂／視覺化」趨勢。"
        },
        breakdown: "題眼：<strong>infographics（資訊圖表）</strong>＋<strong>could easily + 原形動詞</strong> → 英式拼寫 <strong>visualise</strong>！"
      }
    },

    // ==================== 2. Qualities of Successful Innovators (p.29) ====================
    {
      id: "q-ambitious-1",
      type: "mc",
      category: "qualities",
      targetWordId: "ambitious",
      badge: "創科特質辨析",
      prompt: "Even as a secondary student, Mona aims to build a satellite and win an international science award. She is truly ______.",
      clue: "aims to build a satellite and win an international award（宏大目標）",
      options: ["ambitious", "flexible", "chill", "cautious"],
      answer: "ambitious",
      wrongReasons: {
        "flexible": "flexible 指能靈活適應突發變化，這裡強調的是「遠大志向與企圖心」。",
        "chill": "chill 是悠閒放鬆，與立志贏國際大獎正好相反。",
        "cautious": "cautious 是小心謹慎，未能表達強烈的遠大抱負。"
      },
      breakdown: "題眼：還是中學生就立志造衛星、奪國際獎 → 展現極強的目標與企圖心＝<strong>ambitious（有抱負／有雄心的）</strong>！",
      memoryHook: "諧音「俺必勝（am-bi-tious）」＝ 有強烈成功慾望（strong desire to succeed）！",
      followUp: {
        prompt: "Which phrase from the textbook paragraph best explains the meaning of 'ambitious'?",
        clue: "p.29 範文同義解釋對照",
        options: [
          "shows a strong desire to succeed",
          "can adapt and react quickly",
          "stays after school every day",
          "is willing to accept new things"
        ],
        answer: "shows a strong desire to succeed",
        wrongReasons: {
          "can adapt and react quickly": "這是 flexible（靈活變通）的定義。",
          "stays after school every day": "這是 self-disciplined（自律）的例子。",
          "is willing to accept new things": "這是 open-minded（思想開明）的定義。"
        },
        breakdown: "p.29 紫色範文金句：<code>shows a strong desire to succeed</code> 正是 <strong>ambitious</strong> 的標準英文釋義！"
      }
    },
    {
      id: "q-courageous-1",
      type: "trap",
      category: "qualities",
      targetWordId: "courageous",
      badge: "句型介詞＆拼寫雙重防伏",
      prompt: "It was very ______ Nick to leave his stable, well-paid job to start his own green-tech company.",
      clue: "It was very ___ Nick to leave his stable job",
      options: ["courageous of", "courageous for", "couragous of", "courage of"],
      answer: "courageous of",
      wrongReasons: {
        "courageous for": "超級經典文法陷阱！形容「人的品格／性格」（courageous, kind, brave, wise）必須用 It is + adj. + OF + sb！",
        "couragous of": "拼寫陷阱！courageous 中間的字母 e 絕對不能刪掉（courage + ous）！",
        "courage of": "very 後面必須接形容詞 courageous，不能接名詞 courage。"
      },
      breakdown: "① 放棄穩定高薪去創業追夢 → 非常勇敢（courageous，記得保留字母 <strong>e</strong>）。② 句型 <code>It was + 品格形容詞 + <strong>of</strong> + sb + to V</code> → <strong>courageous of</strong>！",
      memoryHook: "courage（保留 e！）+ ous ＋ 讚人品格用 OF！",
      followUp: {
        prompt: "Spelling check! Type the correct adjective meaning 'very brave' (from the noun 'courage'):",
        clue: "Remember to keep the silent 'e' before '-ous'!",
        options: ["courageous", "couragous", "couragious", "corageous"],
        answer: "courageous",
        wrongReasons: {
          "couragous": "漏了 e！沒有 e 的話 g 就會發硬音 /g/。",
          "couragious": "字尾是 -ous 不是 -ious。",
          "corageous": "漏了開頭的 u（courage）。"
        },
        breakdown: "把名詞 <strong>courage</strong> 完整寫出來，直接貼上 <strong>ous</strong> → <strong>courageous</strong>！"
      }
    },
    {
      id: "q-dynamic-1",
      type: "mc",
      category: "qualities",
      targetWordId: "dynamic",
      badge: "特質線索配對",
      prompt: "Martha brings excitement to every meeting — she is always bursting with energy and creative ideas. She is a truly ______ teammate.",
      clue: "bursting with energy and creative ideas",
      options: ["dynamic", "persistent", "self-disciplined", "results-oriented"],
      answer: "dynamic",
      wrongReasons: {
        "persistent": "persistent 強調「屢敗屢戰不放棄」，這裡沒有提到失敗。",
        "self-disciplined": "self-disciplined 強調「自我約束、每天規律努力」。",
        "results-oriented": "results-oriented 強調「以達成項目目標與成效為先」。"
      },
      breakdown: "題眼：<strong>full of / bursting with energy and ideas（充滿活力與點子）</strong> → 課本 p.29 #3 直接對應 <strong>dynamic</strong>！",
      memoryHook: "dynam（力量／炸藥 dynamite）→ 精力與創意如火山般爆發的活力達人！",
      followUp: {
        prompt: "In the p.29 model paragraph, Eve is described as 'a ______ and energetic person who can think up fun and practical ideas effortlessly'.",
        clue: "___ and energetic person / think up fun and practical ideas",
        options: ["dynamic", "courageous", "persistent", "self-disciplined"],
        answer: "dynamic",
        wrongReasons: {
          "courageous": "與 energetic 並列形容思維活躍有幹勁的是 dynamic。",
          "persistent": "p.29 範文沒有在此空用 persistent。",
          "self-disciplined": "與「毫不費力想出有趣點子」的語境不符。"
        },
        breakdown: "黃金並列組合：<strong>dynamic and energetic（充滿活力與幹勁）</strong>！"
      }
    },
    {
      id: "q-flexible-1",
      type: "mc",
      category: "qualities",
      targetWordId: "flexible",
      badge: "特質線索配對",
      prompt: "When the outdoor robot competition was suddenly moved indoors due to heavy rain, Jacob quickly adjusted his robot's sensors. He is very ______.",
      clue: "suddenly moved indoors / quickly adjusted（迅速應變）",
      options: ["flexible", "ambitious", "self-disciplined", "results-oriented"],
      answer: "flexible",
      wrongReasons: {
        "ambitious": "這裡展示的不是遠大野心，而是面對突發狀況的應變能力。",
        "self-disciplined": "不是講日常自律習慣，而是臨場隨機應變。",
        "results-oriented": "強調的是快速適應環境轉變，最精準是 flexible。"
      },
      breakdown: "題眼：<strong>suddenly moved（突發變化）＋ quickly adjusted（迅速調整適應）</strong> → 能夠迅速適應不同情況＝<strong>flexible（靈活變通的）</strong>！",
      memoryHook: "flex（彎曲伸展）+ ible（注意不是 able！）→ 遇突變能屈能伸、即刻切換 Plan B！",
      followUp: {
        prompt: "A ______ innovator does not panic when plans change; instead, they adapt smoothly to new circumstances.",
        clue: "when plans change / adapt smoothly",
        options: ["flexible", "flexable", "persistent", "ambitious"],
        answer: "flexible",
        wrongReasons: {
          "flexable": "拼寫陷阱！字尾是 -ible，不是 -able！",
          "persistent": "persistent 是面對失敗堅持不放棄，而 adapt to changes 考的是 flexible。",
          "ambitious": "語意不合。"
        },
        breakdown: "看到關鍵動詞 <strong>adapt to（適應）</strong>與 <strong>plans change（計劃有變）</strong>，必選 <strong>flexible</strong>（字尾 -ible）。"
      }
    },
    {
      id: "q-forward-open-1",
      type: "mc",
      category: "qualities",
      targetWordId: "forward-thinking",
      badge: "連字號複合詞辨析",
      prompt: "Rather than only solving today's problems, ______ inventors anticipate the challenges of the next decade and design for the future.",
      clue: "anticipate the challenges of the next decade / design for the future",
      options: ["forward-thinking", "open-minded", "self-disciplined", "results-oriented"],
      answer: "forward-thinking",
      wrongReasons: {
        "open-minded": "open-minded 強調「虛心接納不同意見／願意嘗試新事物」，這裡特指「預測未來十年、為未來作規劃」。",
        "self-disciplined": "self-disciplined 是自律，與預測未來無關。",
        "results-oriented": "results-oriented 是以達成當下目標成果為先。"
      },
      breakdown: "題眼：<strong>next decade（未來十年）＋ design for the future（為未來設計）</strong> → 著眼長遠未來＝<strong>forward-thinking（具前瞻性的）</strong>！",
      memoryHook: "forward（向前／未來）+ 連字號 + thinking（思考）＝ 目光投向未來！",
      followUp: {
        prompt: "Even though she disagreed at first, Irene listened carefully and was willing to try her classmate's unusual method. She is truly ______.",
        clue: "listened carefully / willing to try unusual method（願意接納新事物）",
        options: ["open-minded", "open-mind", "forward-thinking", "ambitious"],
        answer: "open-minded",
        wrongReasons: {
          "open-mind": "拼寫陷阱！作複合形容詞必須加 -ed 變 open-minded！",
          "forward-thinking": "語境沒講「規劃未來」，而是講「不固執、願意聆聽並嘗試新方法」。",
          "ambitious": "與虛心接受他人新點子無關。"
        },
        breakdown: "題眼：<strong>willing to try unusual method（願意嘗試新方法）</strong> → 思想開明＝<strong>open-minded</strong>（記得連字號與 -ed）！"
      }
    },
    {
      id: "q-persistent-1",
      type: "mc",
      category: "qualities",
      targetWordId: "persistent",
      badge: "特質線索配對",
      prompt: "Thomas Edison failed over a thousand times before creating a working light bulb, yet he refused to give up. He was remarkably ______.",
      clue: "failed over a thousand times / refused to give up",
      options: ["persistent", "persistant", "flexible", "open-minded"],
      answer: "persistent",
      wrongReasons: {
        "persistant": "高頻串字陷阱！字尾是 -ent（persistent），絕不是 -ant！",
        "flexible": "這裡強調的不是應變，而是「失敗一千次仍絕不放棄」。",
        "open-minded": "與屢敗屢戰的毅力無關。"
      },
      breakdown: "題眼：<strong>failed over a thousand times（失敗過千次）＋ refused to give up（絕不放棄）</strong> → 堅持不懈＝<strong>persistent</strong>！",
      memoryHook: "per（從頭到尾）+ sist（站穩）+ ENT（不是 ant！）→ 跌倒千次依然站起來！",
      followUp: {
        prompt: "Karl keeps testing his code every time it crashes, never losing hope. Which quality best describes Karl?",
        clue: "every time it crashes, never losing hope",
        options: ["persistent", "dynamic", "courageous", "practical"],
        answer: "persistent",
        wrongReasons: {
          "dynamic": "dynamic 強調精力充沛與點子多。",
          "courageous": "courageous 強調無懼風險的膽量（如辭職追夢）。",
          "practical": "practical 通常形容點子或方法「實用」，少用來形容失敗不放棄的毅力。"
        },
        breakdown: "題眼：<strong>every time it crashes, never losing hope（每次當機都不灰心繼續試）</strong>＝<strong>persistent</strong>。"
      }
    },
    {
      id: "q-results-self-1",
      type: "fill",
      category: "qualities",
      targetWordId: "self-disciplined",
      badge: "終極拼寫魔王題",
      prompt: "Without anyone reminding her, Beth stays after school every single day to refine her robot. She is extremely ______ (self + discipline 的複合形容詞).",
      clue: "Without anyone reminding her / every single day（自律）",
      acceptedAnswers: ["self-disciplined"],
      displayAnswer: "self-disciplined",
      breakdown: "① 題眼：無需人提醒、每天放學自發留校努力 → 「自律的」。② 拼寫三大檢查點：連字號 <code>-</code> ＋ 中間 <strong>sc</strong>（<code>dis<strong>ci</strong>pline</code>）＋ 形容詞字尾 <strong>-d</strong> → <strong>self-disciplined</strong>！",
      memoryHook: "記住「self - dis - ci（似 science）- pline - d」，三個位零失誤！",
      followUp: {
        prompt: "Nadia tracks every milestone on her checklist and works hard to achieve all the targets she sets. She is very ______.",
        clue: "achieve all the targets she sets（達成所有預設目標）",
        options: ["results-oriented", "result-orient", "open-minded", "forward-thinking"],
        answer: "results-oriented",
        wrongReasons: {
          "result-orient": "雙重漏字錯誤！課本標準拼法是 results（有 s）-oriented（有 -ed）！",
          "open-minded": "與追蹤清單達成既定目標無關。",
          "forward-thinking": "這裡焦點在「達成設定的專案目標」，而非遠眺未來趨勢。"
        },
        breakdown: "題眼：<strong>achieve all the targets（達成所有目標）</strong> → 以成果為導向＝<strong>results-oriented</strong>（記得 s 和 -ed）！"
      }
    },

    // ==================== 3. Appendix 5 Phrasal Verbs ====================
    {
      id: "q-account-for-1",
      type: "mc",
      category: "phrasal",
      targetWordId: "account-for",
      badge: "Appendix 5 片語實戰",
      prompt: "The principal asked Tim to ______ his sudden absence from the final rehearsal yesterday.",
      clue: "asked Tim to ___ his sudden absence（解釋缺席原因）",
      options: ["account for", "look for", "put off", "chill out"],
      answer: "account for",
      wrongReasons: {
        "look for": "look for 是「尋找」遺失物品，不可能「尋找你的缺席」。",
        "put off": "put off 是「推遲」，昨天的缺席已是過去事實，無法推遲。",
        "chill out": "chill out 是不及物片語「放鬆」，不能接 his sudden absence。"
      },
      breakdown: "題眼：校長要求學生對「突然缺席（sudden absence）」作出解釋交代 → 同義於 explain，必選 <strong>account for</strong>！",
      memoryHook: "account（報帳交代）+ for → 把缺席或失誤的來龍去脈「交代清楚」！",
      followUp: {
        prompt: "How do you ______ the missing $500 from the club's budget?",
        clue: "the missing $500 from the club's budget（交代原因）",
        options: ["account for", "focus on", "deal with", "think about"],
        answer: "account for",
        wrongReasons: {
          "focus on": "focus on 是專注於，問句是要對方「解釋為何少了錢」。",
          "deal with": "deal with 是處理問題，但問「How do you ___ the missing money」在正式語境是追問原因解釋。",
          "think about": "think about 是考慮，不能解釋錢為何不翼而飛。"
        },
        breakdown: "題眼：追問 <strong>missing $500（不見了的五百元）</strong>的原因交代 → <strong>account for</strong>！"
      }
    },
    {
      id: "q-put-off-1",
      type: "trap",
      category: "phrasal",
      targetWordId: "put-off",
      badge: "片語動詞文法王牌",
      prompt: "Don't ______ your English revision until midnight — start reviewing now so you get enough sleep!",
      clue: "until midnight / start reviewing now（不要拖延）",
      options: ["put off", "put out", "calm down", "breathe out"],
      answer: "put off",
      wrongReasons: {
        "put out": "超級常考混淆詞！put out 是「撲滅火焰／熄燈」，不是拖延！",
        "calm down": "calm down 是冷靜下來，語意不合。",
        "breathe out": "breathe out 是呼氣，語意不合。"
      },
      breakdown: "題眼：<strong>until midnight（拖到午夜）＋ start reviewing now（現在就開始）</strong> → 拖延／推遲＝<strong>put off</strong>（= postpone）！",
      memoryHook: "put（放）+ off（推離時間表外）＝ 拖延！順便記：put off + V-ing！",
      followUp: {
        prompt: "Grammar trap! Because of the typhoon, the school had to put off ______ the sports day.",
        clue: "put off + ___（片語動詞後的動詞形態！）",
        options: ["holding", "to hold", "hold", "held"],
        answer: "holding",
        wrongReasons: {
          "to hold": "超級陷阱！put off 裡的 off 是介詞／副詞，後面接動詞一定要用動名詞 V-ing！",
          "hold": "不可接原形動詞。",
          "held": "不可接過去式。"
        },
        breakdown: "必背鐵律：<strong>put off + V-ing</strong>（推遲做某事）→ <strong>holding</strong>！"
      }
    },
    {
      id: "q-deal-with-1",
      type: "trap",
      category: "phrasal",
      targetWordId: "deal-with",
      badge: "不規則三態＆句型防伏",
      prompt: "Last term, Alan learned healthy ways to ______ exam stress, and he ______ all the tough questions calmly.",
      clue: "exam stress / Last term（過去式！）",
      options: ["deal with ... dealt with", "deal with ... dealed with", "do with ... did with", "chill out ... chilled out"],
      answer: "deal with ... dealt with",
      wrongReasons: {
        "deal with ... dealed with": "拼寫重災區！deal 是不規則動詞，過去式是 dealt，絕無 dealed！",
        "do with ... did with": "do with 通常配 what（what to do with），單獨說 ways to do with stress 不自然。",
        "chill out ... chilled out": "chill out 是不及物動詞，後面不能直接加 exam stress 和 questions！"
      },
      breakdown: "① 第一空 <code>to + 原形</code> → <strong>deal with</strong>（應付壓力）。② 第二空時間狀語 <strong>Last term（上學期）</strong>→ 過去式不規則變化 <strong>dealt with</strong>！",
      memoryHook: "大聲讀三次：deal – dealt – dealt（讀 /delt/），配 how to deal with！",
      followUp: {
        prompt: "Could you tell me ______ to deal with this complicated maths problem?",
        clue: "___ to deal with（疑問詞經典考題！）",
        options: ["how", "what", "which", "who"],
        answer: "how",
        wrongReasons: {
          "what": "超級大考陷阱！what 配 do with（what to do with），而 deal with 必配 how（how to deal with）！",
          "which": "語法不合。",
          "who": "語意不合。"
        },
        breakdown: "口訣秒殺：<strong>HOW to deal with</strong> vs <strong>WHAT to do with</strong>！見到 deal with 零猶豫選 <strong>how</strong>！"
      }
    },
    {
      id: "q-chill-calm-1",
      type: "mc",
      category: "phrasal",
      targetWordId: "calm-down",
      badge: "Calm down vs Chill out 精準對決",
      prompt: "Before walking into the oral exam room, take a deep breath and tell yourself to ______ — panicking will only make you forget your lines.",
      clue: "panicking / oral exam room（從緊張恐慌中平靜下來）",
      options: ["calm down", "put off", "look for", "combine with"],
      answer: "calm down",
      wrongReasons: {
        "put off": "put off 是推遲，總不能走進口試室前叫自己推遲考試。",
        "look for": "look for 是尋找，後缺受詞且語意不合。",
        "combine with": "combine with 是與……混合，語意不合。"
      },
      breakdown: "題眼：<strong>panicking（恐慌緊張）＋ take a deep breath</strong> → 把緊張焦慮的情緒降下來回復鎮定＝<strong>calm down</strong>！",
      memoryHook: "緊張／生氣時要 <strong>calm down</strong>（情緒降溫）；考完試癱在梳化看電視才是 <strong>chill out</strong>！",
      followUp: {
        prompt: "After finishing all five exams this week, I can't wait to ______ on the sofa and watch my favourite anime!",
        clue: "finishing all five exams / on the sofa and watch anime（悠閒放空）",
        options: ["chill out", "account for", "deal with", "focus on"],
        answer: "chill out",
        wrongReasons: {
          "account for": "解釋原因，完全不合。",
          "deal with": "處理壓力，考完試已經不用應付壓力了。",
          "focus on": "語境強調考完後的徹底放鬆，而且後面是 on the sofa（地點）而非 watch 的受詞。"
        },
        breakdown: "題眼：<strong>on the sofa and watch anime（窩在梳化看動漫）</strong>＋不及物用法 → 輕鬆放空＝<strong>chill out</strong>！"
      }
    },
    {
      id: "q-breathe-1",
      type: "trap",
      category: "phrasal",
      targetWordId: "breathe-in-out",
      badge: "breathe vs breath 救命防伏",
      prompt: "The yoga coach instructed everyone to ______ slowly through their noses and ______ through their mouths.",
      clue: "instructed everyone to ___（to 後必接動詞！）",
      options: ["breathe in ... breathe out", "breath in ... breath out", "breathe out ... breathe in", "breathing in ... breathing out"],
      answer: "breathe in ... breathe out",
      wrongReasons: {
        "breath in ... breath out": "全頁最大串字地雷！breath（無 e）是名詞「氣息」，作動詞呼吸必須有字尾 e：breathe！",
        "breathe out ... breathe in": "課本標準順序是鼻吸口呼（breathe in through noses and breathe out through mouths）。",
        "breathing in ... breathing out": "instruct sb TO + 原形動詞，不可加 ing！"
      },
      breakdown: "① 文法結構：<code>instruct sb to + 原形動詞</code>。② 拼寫生死線：<strong>動詞呼吸有 e（breathe）</strong>，名詞呼吸無 e（breath）！③ 鼻吸口呼 → <strong>breathe in ... breathe out</strong>。",
      memoryHook: "口訣：「有 <strong>e</strong> 才能拉長氣（長音 /briːð/）做動詞！」",
      followUp: {
        prompt: "Fill in the blank: Take a deep ______ (breath / breathe) and then ______ (breath / breathe) out slowly.",
        clue: "a deep [名詞] / then [祈使句動詞]",
        options: ["breath ... breathe", "breathe ... breath", "breath ... breath", "breathe ... breathe"],
        answer: "breath ... breathe",
        wrongReasons: {
          "breathe ... breath": "剛好顛倒了！a deep 後面要名詞（無 e），then 後面是動作（有 e）。",
          "breath ... breath": "第二空是動詞片語 breathe out，必須有 e！",
          "breathe ... breathe": "第一空有冠詞 a 和形容詞 deep，必須是名詞 breath（無 e）！"
        },
        breakdown: "一次徹底分清兩兄弟：<code>a deep <strong>breath</strong></code>（名詞，無 e）vs <code><strong>breathe</strong> out</code>（動詞，有 e）！"
      }
    },
    {
      id: "q-focus-combine-1",
      type: "mc",
      category: "phrasal",
      targetWordId: "focus-on",
      badge: "學習＆生活片語綜合",
      prompt: "Please turn off your phone notifications so that you can ______ revising for tomorrow's English exam.",
      clue: "turn off phone notifications / revising for exam",
      options: ["focus on", "look for", "put off", "account for"],
      answer: "focus on",
      wrongReasons: {
        "look for": "關掉手機通知不是為了「尋找」溫習，而是「專注於」溫習。",
        "put off": "語意正好相反（拖延溫習）。",
        "account for": "解釋原因，語意不合。"
      },
      breakdown: "題眼：<strong>turn off notifications（關通知免分心）＋ revising（動名詞 V-ing）</strong> → 專注於某事＝<strong>focus on</strong>（介詞 on 後接 V-ing）！",
      memoryHook: "相機鏡頭對焦 focus ON 目標，別讓手機通知搶走焦點！",
      followUp: {
        prompt: "To make a healthy breakfast smoothie, simply ______ fresh berries ______ low-fat yogurt in a blender.",
        clue: "fresh berries / low-fat yogurt in a blender（把 A 與 B 混合）",
        options: ["combine ... with", "focus ... on", "deal ... with", "account ... for"],
        answer: "combine ... with",
        wrongReasons: {
          "focus ... on": "語意不合。",
          "deal ... with": "deal with 不可拆開把名詞塞在中間。",
          "account ... for": "account for 不可拆開且語意不合。"
        },
        breakdown: "題眼：把新鮮莓果和低脂乳酪放進攪拌機混合 → 標準句型 <strong>combine A with B</strong>！"
      }
    },
    {
      id: "q-look-think-1",
      type: "mc",
      category: "phrasal",
      targetWordId: "think-about",
      badge: "Look for vs Think about",
      prompt: "Choosing elective subjects for S4 is important, so I really need time to ______ all my options carefully before deciding.",
      clue: "all my options carefully before deciding（權衡考慮選項）",
      options: ["think about", "look for", "chill out", "breathe in"],
      answer: "think about",
      wrongReasons: {
        "look for": "look for 是「尋找」不見的東西或職位，選項已經在面前，現在是要「仔細考慮」。",
        "chill out": "不及物片語，後面不能加 all my options。",
        "breathe in": "吸氣，完全不合語境。"
      },
      breakdown: "課本 Appendix 5 #9 經典句型：<code><strong>think about</strong> my options before making a decision</code>（作決定前仔細考慮選項）！",
      memoryHook: "遇到 options（選項）＋ making a decision（作決定）＝ <strong>think about</strong>！",
      followUp: {
        prompt: "I've been ______ my student ID card for twenty minutes, yet I still can't find it anywhere!",
        clue: "for twenty minutes / still can't find it anywhere（強調尋找過程）",
        options: ["looking for", "finding", "thinking about", "accounting for"],
        answer: "looking for",
        wrongReasons: {
          "finding": "find 強調「找到的結果」，不可說 have been finding for twenty minutes 還找不到！",
          "thinking about": "不見了學生證是要「找」它，不是光想著它。",
          "accounting for": "語意不合。"
        },
        breakdown: "題眼：<strong>for twenty minutes（持續過程）＋ can't find it（結果未找到）</strong> → 強調尋找過程用 <strong>looking for</strong>！"
      }
    }
  ],

  // P.29 紫色範文實戰 Cloze 挑戰
  clozePassage: {
    title: "P.29 課本高分範文 Cloze 實戰演練",
    instruction: "請從下拉選單中選出最適合的詞語填滿空格（完全還原課本 p.29 紫色方框高分範文，大考極易照搬或改編出題！）。",
    blanks: [
      {
        id: "c1",
        answer: "dynamic",
        options: ["dynamic", "persistent", "finalised", "accounted"],
        hint: "線索：後面緊接 'and energetic person who can think up fun ideas' → 充滿活力與創意！"
      },
      {
        id: "c2",
        answer: "practical",
        options: ["practical", "practice", "flexible", "chilling"],
        hint: "線索：fun and ___ ideas → 既有趣又「實用、切實可行」的點子（形容詞）！"
      },
      {
        id: "c3",
        answer: "ambitious",
        options: ["ambitious", "self-disciplined", "visualised", "cautious"],
        hint: "線索：下句解釋她 'shows a strong desire to succeed'（強烈成功慾望）→ 有抱負的！"
      },
      {
        id: "c4",
        answer: "courageous",
        options: ["courageous", "couragous", "courage", "calm"],
        hint: "線索：與 ambitious 並列讚美她的膽識，小心拼寫保留字母 e！"
      },
      {
        id: "c5",
        answer: "flexible",
        options: ["flexible", "flexable", "persistent", "modified"],
        hint: "線索：下句提到 'willingness to try out new ways' 且字尾是 -ible！"
      },
      {
        id: "c6",
        answer: "forward-thinking",
        options: ["forward-thinking", "forward thinking", "results-oriented", "look-for"],
        hint: "線索：前句對比 'rather than just focusing on the present'（不只著眼當下）→ 具前瞻性（必加連字號！）"
      },
      {
        id: "c7",
        answer: "open-minded",
        options: ["open-minded", "open-mind", "self-disciplined", "narrow-minded"],
        hint: "線索：後接 'about new possibilities'（對新可能性敞開心扉）→ 記得連字號與 -ed！"
      }
    ]
  }
};
