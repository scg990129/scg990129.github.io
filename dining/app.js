(function () {
  // Full UI i18n dictionary (default: English)
  const I18N = {
    en: {
      eyebrow: 'UC Berkeley Dining · Automated Weekly Tracker',
      title: 'Featured Food Tracker Prompt Builder',
      lead: 'Customize your output language, food preferences (Remind / Ignore), recipient email, and schedule to generate a ready-to-use prompt for your AI agent.',
      foodTitle: 'Food Preferences',
      foodSub: 'Choose Remind (prioritize), Ignore (exclude), or Neutral for each category, or add your own custom dishes.',
      resetBtn: 'Reset Defaults',
      remindLabel: 'Remind',
      ignoreLabel: 'Ignore',
      neutralLabel: 'Neutral',
      customPlaceholder: 'Add custom dish or ingredient (e.g., Matcha, Poke)...',
      addRemindBtn: '+ Remind',
      addIgnoreBtn: '+ Ignore',
      emailTitle: 'Recipient Email & Delivery',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@berkeley.edu',
      emailHelp: 'Leave blank to keep the [RECIPIENT_EMAIL] placeholder in the generated prompt.',
      advancedSummary: 'Advanced Options (Meal Periods, Dining Halls & Schedule)',
      mealsLabel: 'Meal Periods to Inspect',
      hallsLabel: 'Dining Halls to Check',
      scheduleLabel: 'Optional Recurring Schedule',
      scheduleEnable: 'Include weekly recurring schedule instruction',
      previewTitle: 'Generated Prompt',
      copyBtn: 'Copy Prompt',
      downloadBtn: 'Download .txt',
      copiedMsg: 'Prompt copied to clipboard!',
      copyFailMsg: 'Unable to copy automatically — please select the text and copy manually.',
      howTitle: 'How to Use This Prompt',
      howSub: 'Three quick steps to run your weekly UC Berkeley Dining Featured Food Tracker.',
      s1Title: '1. Configure Preferences',
      s1Desc: 'Pick your output language, mark dishes as Remind or Ignore (or add custom ones), and enter your email address.',
      s2Title: '2. Copy the Prompt',
      s2Desc: 'Click "Copy Prompt" (or download the .txt file) once the preview matches what you want to track.',
      s3Title: '3. Paste into an AI Agent',
      s3Desc: 'Paste the prompt into an AI agent with HTTP/web fetch and optional email/cron scheduling to receive your verified weekly report automatically.',
      outputLangLine: 'English'
    },
    'zh-Hant': {
      eyebrow: 'UC Berkeley Dining · 每週自動追蹤工具',
      title: '精選餐點追蹤 Prompt 生成器',
      lead: '自訂輸出語言、食材偏好（提醒 / 忽略）、收件 Email 與排程，即時產生可直接貼給 AI Agent 執行的完整追蹤 Prompt。',
      foodTitle: '食材與餐點偏好',
      foodSub: '為每個類別選擇「提醒（優先追蹤）」、「忽略（排除）」或「中立」，也可以新增自訂食材。',
      resetBtn: '恢復預設',
      remindLabel: '提醒',
      ignoreLabel: '忽略',
      neutralLabel: '中立',
      customPlaceholder: '新增自訂食材或料理（例如：抹茶、Poke）...',
      addRemindBtn: '+ 提醒',
      addIgnoreBtn: '+ 忽略',
      emailTitle: '收件 Email 與寄送設定',
      emailLabel: '收件人電子郵件',
      emailPlaceholder: 'you@berkeley.edu',
      emailHelp: '留空則會在 Prompt 中保留 [RECIPIENT_EMAIL] 佔位符。',
      advancedSummary: '進階選項（餐期、餐廳與每週排程）',
      mealsLabel: '要檢查的餐期',
      hallsLabel: '要檢查的餐廳',
      scheduleLabel: '每週自動排程（選用）',
      scheduleEnable: '在 Prompt 中包含每週自動執行排程說明',
      previewTitle: '即時生成的 Prompt',
      copyBtn: '複製 Prompt',
      downloadBtn: '下載 .txt',
      copiedMsg: '已複製 Prompt 到剪貼簿！',
      copyFailMsg: '無法自動複製，請手動選取文字複製。',
      howTitle: '如何使用這個 Prompt',
      howSub: '簡單 3 步驟，開始你的 UC Berkeley 學餐每週精選追蹤。',
      s1Title: '1. 設定你的偏好',
      s1Desc: '選擇輸出語言、調整提醒或忽略的食材（也可自訂），並填入收件 Email。',
      s2Title: '2. 複製完整 Prompt',
      s2Desc: '確認右側預覽內容無誤後，點擊「複製 Prompt」或下載成 .txt 檔。',
      s3Title: '3. 貼給 AI Agent 執行',
      s3Desc: '將 Prompt 貼到支援 HTTP/網頁抓取與 Email/排程功能的 AI Agent，即可自動產生並寄送經過驗證的週報。',
      outputLangLine: 'Traditional Chinese (繁體中文)'
    },
    'zh-Hans': {
      eyebrow: 'UC Berkeley Dining · 每周自动追踪工具',
      title: '精选餐点追踪 Prompt 生成器',
      lead: '自定义输出语言、食材偏好（提醒 / 忽略）、收件 Email 与排程，实时生成可直接粘贴给 AI Agent 执行的完整追踪 Prompt。',
      foodTitle: '食材与餐点偏好',
      foodSub: '为每个类别选择“提醒（优先追踪）”、“忽略（排除）”或“中立”，也可以新增自定义食材。',
      resetBtn: '恢复默认',
      remindLabel: '提醒',
      ignoreLabel: '忽略',
      neutralLabel: '中立',
      customPlaceholder: '新增自定义食材或菜品（例如：抹茶、Poke）...',
      addRemindBtn: '+ 提醒',
      addIgnoreBtn: '+ 忽略',
      emailTitle: '收件 Email 与发送设置',
      emailLabel: '收件人电子邮箱',
      emailPlaceholder: 'you@berkeley.edu',
      emailHelp: '留空则会在 Prompt 中保留 [RECIPIENT_EMAIL] 占位符。',
      advancedSummary: '高级选项（餐期、餐厅与每周排程）',
      mealsLabel: '要检查的餐期',
      hallsLabel: '要检查的餐厅',
      scheduleLabel: '每周自动排程（可选）',
      scheduleEnable: '在 Prompt 中包含每周自动执行排程说明',
      previewTitle: '实时生成的 Prompt',
      copyBtn: '复制 Prompt',
      downloadBtn: '下载 .txt',
      copiedMsg: '已复制 Prompt 到剪贴板！',
      copyFailMsg: '无法自动复制，请手动选择文本复制。',
      howTitle: '如何使用这个 Prompt',
      howSub: '简单 3 步骤，开始你的 UC Berkeley 食堂每周精选追踪。',
      s1Title: '1. 设置你的偏好',
      s1Desc: '选择输出语言、调整提醒或忽略的食材（也可自定义），并填写收件 Email。',
      s2Title: '2. 复制完整 Prompt',
      s2Desc: '确认右侧预览内容无误后，点击“复制 Prompt”或下载为 .txt 文件。',
      s3Title: '3. 粘贴给 AI Agent 执行',
      s3Desc: '将 Prompt 粘贴到支持 HTTP/网页抓取与 Email/排程功能的 AI Agent，即可自动生成并发送经过验证的周报。',
      outputLangLine: 'Simplified Chinese (简体中文)'
    },
    both: {
      eyebrow: 'UC Berkeley Dining · Automated Weekly Tracker / 每週自動追蹤工具',
      title: 'Featured Food Tracker Prompt Builder / 精選餐點追蹤生成器',
      lead: 'Customize your output language, food preferences (Remind / Ignore), email, and schedule. / 自訂輸出語言、食材偏好（提醒 / 忽略）、Email 與排程，即時生成完整 Prompt。',
      foodTitle: 'Food Preferences / 食材偏好',
      foodSub: 'Toggle Remind, Ignore, or Neutral, or add custom dishes. / 切換「提醒 / 忽略 / 中立」，或新增自訂食材。',
      resetBtn: 'Reset / 恢復預設',
      remindLabel: 'Remind / 提醒',
      ignoreLabel: 'Ignore / 忽略',
      neutralLabel: 'Neutral / 中立',
      customPlaceholder: 'Add custom dish / 新增自訂食材...',
      addRemindBtn: '+ Remind / 提醒',
      addIgnoreBtn: '+ Ignore / 忽略',
      emailTitle: 'Recipient Email / 收件信箱',
      emailLabel: 'Email address / 電子郵件',
      emailPlaceholder: 'you@berkeley.edu',
      emailHelp: 'Leave blank to keep [RECIPIENT_EMAIL]. / 留空則保留 [RECIPIENT_EMAIL] 佔位符。',
      advancedSummary: 'Advanced Options / 進階選項 (Meals, Halls & Schedule)',
      mealsLabel: 'Meal Periods / 餐期',
      hallsLabel: 'Dining Halls / 餐廳',
      scheduleLabel: 'Recurring Schedule / 每週排程',
      scheduleEnable: 'Include weekly schedule / 包含每週排程說明',
      previewTitle: 'Generated Prompt / 即時預覽',
      copyBtn: 'Copy / 複製 Prompt',
      downloadBtn: 'Download .txt',
      copiedMsg: 'Copied to clipboard! / 已複製到剪貼簿！',
      copyFailMsg: 'Copy failed — please select and copy manually. / 請手動選取複製。',
      howTitle: 'How to Use This Prompt / 使用教學',
      howSub: 'Three quick steps. / 簡單 3 步驟即可啟動每週學餐追蹤。',
      s1Title: '1. Configure / 設定偏好',
      s1Desc: 'Select language, Remind/Ignore foods, and email. / 選擇語言、提醒或忽略的食材與 Email。',
      s2Title: '2. Copy / 複製 Prompt',
      s2Desc: 'Click Copy Prompt or download .txt. / 點擊複製或下載 .txt 檔案。',
      s3Title: '3. Run in AI Agent / 貼給 AI Agent',
      s3Desc: 'Paste into an agent with HTTP & email/cron tools. / 貼給支援 HTTP 抓取與排程寄信的 AI Agent。',
      outputLangLine: 'Bilingual (English and Traditional Chinese)'
    }
  };

  // Preset food items matching the user's exact specification
  const DEFAULT_FOODS = [
    {
      id: 'mushroom-stirfry',
      state: 'remind',
      name: {
        en: 'Mushroom stir-fry / compound mushroom-vegetable dishes',
        'zh-Hant': '炒菇／複合式菇類蔬菜料理',
        'zh-Hans': '炒菇／复合式菇类蔬菜料理'
      },
      desc: {
        en: 'e.g., sautéed mushrooms with spinach and tomatoes, miso-braised mushrooms',
        'zh-Hant': '例如：菠菜番茄炒菇、味噌燉菇（不含單純配菜炒菇與菇類義大利麵）',
        'zh-Hans': '例如：菠菜番茄炒菇、味噌炖菇（不含单纯配菜炒菇与菇类意面）'
      },
      promptText: '**Mushroom stir-fry / compound mushroom-vegetable dishes** (e.g., sautéed mushrooms with spinach and tomatoes, miso-braised mushrooms; exclude plain Sautéed Mushroom sides and mushroom pasta such as Creamy Herb Mushroom Penne Pasta).'
    },
    {
      id: 'seasoned-veg',
      state: 'remind',
      name: {
        en: 'Seasoned or compound vegetable dishes',
        'zh-Hant': '調味或複合式蔬菜料理',
        'zh-Hans': '调味或复合式蔬菜料理'
      },
      desc: {
        en: 'e.g., Korean sesame spinach, turmeric-roasted mixed vegetables, lemon broccolini',
        'zh-Hant': '例如：韓式芝麻菠菜、薑黃烤綜合蔬菜、檸檬青花筍或羽衣甘藍',
        'zh-Hans': '例如：韩式芝麻菠菜、姜黄烤综合蔬菜、柠檬西蓝花笋或羽衣甘蓝'
      },
      promptText: '**Seasoned or compound vegetable dishes** (e.g., Korean sesame spinach, turmeric-roasted mixed vegetables, lemon broccolini or baby kale; exclude plain steamed/boiled/basic roasted or sautéed sides).'
    },
    {
      id: 'risotto',
      state: 'remind',
      name: { en: 'Risotto', 'zh-Hant': '義式燉飯（Risotto）', 'zh-Hans': '意式烩饭（Risotto）' },
      desc: { en: 'Any featured risotto entrée', 'zh-Hant': '任何精選義式燉飯主餐', 'zh-Hans': '任何精选意式烩饭主菜' },
      promptText: '**Risotto**.'
    },
    {
      id: 'sushi',
      state: 'remind',
      name: { en: 'Sushi (rolls or nigiri)', 'zh-Hant': '壽司（壽司捲或握壽司）', 'zh-Hans': '寿司（寿司卷或握寿司）' },
      desc: {
        en: 'Standalone Sushi Rice counts only as a secondary note',
        'zh-Hant': '僅壽司捲或握壽司；單獨的醋飯只作附註',
        'zh-Hans': '仅寿司卷或握寿司；单独的醋饭只作附注'
      },
      promptText: '**Sushi** (rolls or nigiri only; standalone Sushi Rice counts only as a secondary note).'
    },
    {
      id: 'seasoned-rice',
      state: 'remind',
      name: { en: 'Cooked, seasoned, or topped rice dishes', 'zh-Hant': '調味／蓋飯／特色米飯料理', 'zh-Hans': '调味／盖饭／特色米饭料理' },
      desc: {
        en: 'e.g., fried rice, donburi/bowls, paella, pilaf',
        'zh-Hant': '例如：炒飯、丼飯、西班牙海鮮飯、香料抓飯',
        'zh-Hans': '例如：炒饭、丼饭、西班牙海鲜饭、香料抓饭'
      },
      promptText: '**Cooked, seasoned, or topped rice dishes** (e.g., fried rice, donburi/bowls, paella, pilaf; exclude plain White, Brown, Jasmine, Basmati, Forbidden Rice, and Red Beans & Rice).'
    },
    {
      id: 'salmon',
      state: 'remind',
      name: { en: 'Salmon', 'zh-Hant': '鮭魚（Salmon）', 'zh-Hans': '三文鱼（Salmon）' },
      desc: { en: 'Any salmon entrée or special dish', 'zh-Hant': '任何鮭魚主餐或精選料理', 'zh-Hans': '任何三文鱼主菜或精选料理' },
      promptText: '**Salmon**.'
    },
    {
      id: 'tofu',
      state: 'ignore',
      name: { en: 'Tofu', 'zh-Hant': '豆腐（Tofu）', 'zh-Hans': '豆腐（Tofu）' },
      desc: { en: 'Neutral/average — do not prioritize', 'zh-Hant': '普通／不優先追蹤', 'zh-Hans': '普通／不优先追踪' },
      promptText: '**Tofu** (neutral/average — do not prioritize).'
    },
    {
      id: 'plain-rice',
      state: 'ignore',
      name: { en: 'Plain rices & red beans and rice', 'zh-Hant': '白飯／糙米／紅豆飯等基礎米飯', 'zh-Hans': '白饭／糙米／红豆饭等基础米饭' },
      desc: {
        en: 'Brown, Jasmine, Basmati, Forbidden Rice, Red Beans & Rice',
        'zh-Hant': '糙米、茉莉香米、印度香米、紫米、紅豆飯',
        'zh-Hans': '糙米、茉莉香米、印度香米、紫米、红豆饭'
      },
      promptText: '**Plain rices & red beans and rice** (Brown, Jasmine, Basmati, Forbidden Rice, Red Beans & Rice, etc.).'
    },
    {
      id: 'plain-mushroom-pasta',
      state: 'ignore',
      name: { en: 'Plain Sautéed Mushroom sides & mushroom pasta', 'zh-Hant': '單純炒菇配菜與菇類義大利麵', 'zh-Hans': '单纯炒菇配菜与菇类意面' },
      desc: {
        en: 'e.g., Creamy Herb Mushroom Penne Pasta',
        'zh-Hant': '例如：Creamy Herb Mushroom Penne Pasta',
        'zh-Hans': '例如：Creamy Herb Mushroom Penne Pasta'
      },
      promptText: '**Plain Sautéed Mushroom sides & mushroom pasta** (e.g., Creamy Herb Mushroom Penne Pasta).'
    },
    {
      id: 'plain-veg',
      state: 'ignore',
      name: { en: 'Plain steamed or basic roasted/sautéed vegetable sides', 'zh-Hant': '清蒸／水煮／基礎烤或炒蔬菜配菜', 'zh-Hans': '清蒸／水煮／基础烤或炒蔬菜配菜' },
      desc: {
        en: 'Steamed Broccoli, Brussels Sprouts, Stir Fried Cabbage, Roasted Carrots, Green Beans, etc.',
        'zh-Hant': '水煮花椰菜、孢子甘藍、清炒高麗菜、烤紅蘿蔔、四季豆等',
        'zh-Hans': '水煮西兰花、抱子甘蓝、清炒卷心菜、烤胡萝卜、四季豆等'
      },
      promptText: '**Plain steamed or basic roasted/sautéed vegetable sides** (Steamed Broccoli, Brussels Sprouts, Stir Fried Cabbage, Roasted Carrots, Sauteed Green Beans, Grilled Eggplant, Root Vegetables, Steamed Peas and Carrots).'
    },
    {
      id: 'pork',
      state: 'neutral',
      name: { en: 'Pork', 'zh-Hant': '豬肉（Pork）', 'zh-Hans': '猪肉（Pork）' },
      desc: {
        en: 'e.g., roasted pork, char siu, pork belly, bacon, ham',
        'zh-Hant': '例如：烤豬肉、叉燒、五花肉、培根、火腿',
        'zh-Hans': '例如：烤猪肉、叉烧、五花肉、培根、火腿'
      },
      promptText: '**Pork** (e.g., roasted pork, char siu, pork belly, bacon, ham).'
    },
    {
      id: 'beef',
      state: 'neutral',
      name: { en: 'Beef', 'zh-Hant': '牛肉（Beef）', 'zh-Hans': '牛肉（Beef）' },
      desc: {
        en: 'e.g., braised beef, steak, beef stir-fry, meatballs',
        'zh-Hant': '例如：燉牛肉、牛排、炒牛肉、牛肉丸',
        'zh-Hans': '例如：炖牛肉、牛排、炒牛肉、牛肉丸'
      },
      promptText: '**Beef** (e.g., braised beef, steak, beef stir-fry, meatballs).'
    },
    {
      id: 'fish',
      state: 'neutral',
      name: { en: 'Fish (other than Salmon)', 'zh-Hant': '魚類（Fish）', 'zh-Hans': '鱼类（Fish）' },
      desc: {
        en: 'e.g., cod, tilapia, tuna, white fish entrées',
        'zh-Hant': '例如：鱈魚、吳郭魚、鮪魚等其他魚類主餐',
        'zh-Hans': '例如：鳕鱼、罗非鱼、金枪鱼等其他鱼类主菜'
      },
      promptText: '**Fish** (e.g., cod, tilapia, tuna, baked/grilled white fish entrées).'
    },
    {
      id: 'chinese',
      state: 'neutral',
      name: { en: 'Chinese cuisine', 'zh-Hant': '中式料理（Chinese）', 'zh-Hans': '中式料理（Chinese）' },
      desc: {
        en: 'e.g., stir-fries, braised dishes, dumplings, noodles',
        'zh-Hant': '例如：熱炒、紅燒、餃子、炒麵、湯麵',
        'zh-Hans': '例如：热炒、红烧、饺子、炒面、汤面'
      },
      promptText: '**Chinese cuisine** (e.g., stir-fries, braised dishes, dumplings, noodles).'
    },
    {
      id: 'japanese',
      state: 'neutral',
      name: { en: 'Japanese cuisine', 'zh-Hant': '日式料理（Japanese）', 'zh-Hans': '日式料理（Japanese）' },
      desc: {
        en: 'e.g., teriyaki, katsu, ramen, udon, miso dishes',
        'zh-Hant': '例如：照燒、炸豬排、拉麵、烏龍麵、味噌料理',
        'zh-Hans': '例如：照烧、炸猪排、拉面、乌冬面、味增料理'
      },
      promptText: '**Japanese cuisine** (e.g., teriyaki, katsu, ramen, udon, miso dishes).'
    },
    {
      id: 'european-italian',
      state: 'neutral',
      name: { en: 'European / Italian cuisine', 'zh-Hant': '歐式／義式料理（European / Italian）', 'zh-Hans': '欧式／意式料理（European / Italian）' },
      desc: {
        en: 'e.g., pasta, lasagna, roasted meats, Mediterranean herbs',
        'zh-Hant': '例如：義大利麵、千層麵、歐式燉肉、義式香草料理',
        'zh-Hans': '例如：意大利面、千层面、欧式炖肉、意式香草料理'
      },
      promptText: '**European / Italian cuisine** (e.g., pasta, lasagna, roasted entrées, herb-baked dishes).'
    },
    {
      id: 'middle-eastern',
      state: 'neutral',
      name: { en: 'Middle Eastern cuisine', 'zh-Hant': '中東料理（Middle Eastern）', 'zh-Hans': '中东料理（Middle Eastern）' },
      desc: {
        en: 'e.g., falafel, shawarma, kebab, hummus bowls, tahini',
        'zh-Hant': '例如：鷹嘴豆泥餅、沙威瑪、烤肉串、中東香料碗',
        'zh-Hans': '例如：鹰嘴豆泥饼、沙威玛、烤肉串、中东香料碗'
      },
      promptText: '**Middle Eastern cuisine** (e.g., falafel, shawarma, kebab, hummus bowls, tahini dishes).'
    },
    {
      id: 'indian-south-asian',
      state: 'neutral',
      name: { en: 'Indian / South Asian cuisine', 'zh-Hant': '印度／南亞料理（Indian / South Asian）', 'zh-Hans': '印度／南亚料理（Indian / South Asian）' },
      desc: {
        en: 'e.g., curry, tikka masala, biryani, dal, naan',
        'zh-Hant': '例如：咖哩、瑪薩拉、香料飯（Biryani）、扁豆燉菜、烤餅',
        'zh-Hans': '例如：咖喱、玛萨拉、香料饭（Biryani）、扁豆炖菜、烤饼'
      },
      promptText: '**Indian / South Asian cuisine** (e.g., curry, tikka masala, biryani, dal, naan).'
    },
    {
      id: 'halal',
      state: 'neutral',
      name: { en: 'Halal', 'zh-Hant': '清真（Halal）', 'zh-Hans': '清真（Halal）' },
      desc: {
        en: 'Dishes labeled Halal on the official dining menu',
        'zh-Hant': '官方菜單標示為 Halal 的餐點',
        'zh-Hans': '官方菜单标示为 Halal 的餐点'
      },
      promptText: '**Halal** (dishes labeled Halal on the official UC Berkeley Dining menu).'
    },
    {
      id: 'african',
      state: 'neutral',
      name: { en: 'African cuisine', 'zh-Hant': '非洲料理（African）', 'zh-Hans': '非洲料理（African）' },
      desc: {
        en: 'e.g., jollof rice, Moroccan tagine, Ethiopian stews, berbere spices',
        'zh-Hant': '例如：西非香料飯、摩洛哥塔吉鍋、衣索比亞燉菜',
        'zh-Hans': '例如：西非香料饭、摩洛哥塔吉锅、埃塞俄比亚炖菜'
      },
      promptText: '**African cuisine** (e.g., jollof rice, Moroccan tagine, Ethiopian stews, berbere-spiced dishes).'
    }
  ];

  // App state
  let currentLang = 'en'; // default English as requested
  let foods = DEFAULT_FOODS.map(f => ({ ...f, custom: false }));
  let customCounter = 1;

  // DOM refs
  const langButtons = document.querySelectorAll('.lang-btn');
  const foodListEl = document.getElementById('food-list');
  const customInput = document.getElementById('custom-food-input');
  const addRemindBtn = document.getElementById('btn-add-remind');
  const addIgnoreBtn = document.getElementById('btn-add-ignore');
  const resetBtn = document.getElementById('btn-reset-foods');
  const emailInput = document.getElementById('recipient-email');
  const scheduleToggle = document.getElementById('schedule-enabled');
  const scheduleDay = document.getElementById('schedule-day');
  const scheduleTime = document.getElementById('schedule-time');
  const promptOutput = document.getElementById('prompt-output');
  const copyBtn = document.getElementById('btn-copy-prompt');
  const downloadBtn = document.getElementById('btn-download-prompt');
  const copyFeedback = document.getElementById('copy-feedback');

  function getMealSelection() {
    const checked = Array.from(document.querySelectorAll('input[name="meal-period"]:checked')).map(el => el.value);
    const all = Array.from(document.querySelectorAll('input[name="meal-period"]')).map(el => el.value);
    const excluded = all.filter(m => !checked.includes(m));
    return { checked, excluded };
  }

  function getHallSelection() {
    return Array.from(document.querySelectorAll('input[name="dining-hall"]:checked')).map(el => el.value);
  }

  function formatList(arr) {
    if (arr.length === 0) return 'None specified';
    if (arr.length === 1) return arr[0];
    if (arr.length === 2) return `${arr[0]} and ${arr[1]}`;
    return `${arr.slice(0, -1).join(', ')}, and ${arr[arr.length - 1]}`;
  }

  function applyI18n() {
    const t = I18N[currentLang];
    document.documentElement.lang = currentLang === 'en' ? 'en' : (currentLang === 'zh-Hans' ? 'zh-Hans' : 'zh-Hant');
    langButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === currentLang));

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (t[key] !== undefined) el.textContent = t[key];
    });
    if (customInput) customInput.placeholder = t.customPlaceholder;
    if (emailInput) emailInput.placeholder = t.emailPlaceholder;
    renderFoods();
    updatePrompt();
  }

  function getFoodLabel(item) {
    if (item.custom) return item.label;
    if (currentLang === 'both') {
      return `${item.name.en} / ${item.name['zh-Hant']}`;
    }
    return item.name[currentLang] || item.name.en;
  }

  function getFoodDesc(item) {
    if (item.custom) return currentLang === 'en' ? 'Custom preference' : (currentLang === 'zh-Hans' ? '自定义偏好' : '自訂偏好');
    if (currentLang === 'both') return item.desc.en;
    return item.desc[currentLang] || item.desc.en;
  }

  function renderFoods() {
    const t = I18N[currentLang];
    foodListEl.innerHTML = '';

    foods.forEach(item => {
      const row = document.createElement('div');
      row.className = 'food-row';
      row.dataset.state = item.state;

      const info = document.createElement('div');
      info.className = 'food-info';

      const nameDiv = document.createElement('div');
      nameDiv.className = 'food-name';
      nameDiv.textContent = getFoodLabel(item);

      if (item.custom) {
        const rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'remove-custom-btn';
        rm.title = 'Remove';
        rm.textContent = '×';
        rm.addEventListener('click', () => {
          foods = foods.filter(f => f.id !== item.id);
          renderFoods();
          updatePrompt();
        });
        nameDiv.appendChild(rm);
      }

      const descDiv = document.createElement('div');
      descDiv.className = 'food-desc';
      descDiv.textContent = getFoodDesc(item);

      info.appendChild(nameDiv);
      info.appendChild(descDiv);

      const group = document.createElement('div');
      group.className = 'state-group';

      [
        { key: 'remind', label: t.remindLabel, cls: 'active-remind' },
        { key: 'ignore', label: t.ignoreLabel, cls: 'active-ignore' },
        { key: 'neutral', label: t.neutralLabel, cls: 'active-neutral' }
      ].forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'state-btn' + (item.state === opt.key ? ` ${opt.cls}` : '');
        btn.textContent = opt.label;
        btn.addEventListener('click', () => {
          item.state = opt.key;
          renderFoods();
          updatePrompt();
        });
        group.appendChild(btn);
      });

      row.appendChild(info);
      row.appendChild(group);
      foodListEl.appendChild(row);
    });
  }

  function addCustomFood(state) {
    const val = customInput.value.trim();
    if (!val) return;
    foods.push({
      id: `custom-${customCounter++}`,
      custom: true,
      label: val,
      state,
      promptText: `**${val}**.`
    });
    customInput.value = '';
    renderFoods();
    updatePrompt();
  }

  function buildPrompt() {
    const t = I18N[currentLang];
    const remindItems = foods.filter(f => f.state === 'remind');
    const ignoreItems = foods.filter(f => f.state === 'ignore');
    const email = emailInput.value.trim() || '[RECIPIENT_EMAIL]';
    const { checked: meals, excluded: excludedMeals } = getMealSelection();
    const halls = getHallSelection();

    const mealLine = meals.length > 0
      ? `4. Inspect **${formatList(meals)}** only${excludedMeals.length ? ` (exclude **${formatList(excludedMeals)}**)` : ''}. Do not switch the Location dropdown; check **${formatList(halls)}** from the default response (if any hall is missing, explicitly state it).`
      : `4. Inspect **Brunch, Lunch, and Dinner** only (exclude **Breakfast**). Do not switch the Location dropdown; check **${formatList(halls)}** from the default response (if any hall is missing, explicitly state it).`;

    const remindBlock = remindItems.length > 0
      ? remindItems.map(i => `- ${i.promptText}`).join('\n')
      : '- (No specific priority dishes selected — highlight notable featured, seasonal, or limited-time entrées.)';

    const ignoreBlock = ignoreItems.length > 0
      ? ignoreItems.map(i => `- ${i.promptText}`).join('\n')
      : '- (No explicit exclusions selected.)';

    const scheduleBlock = scheduleToggle.checked
      ? `- Optional recurring schedule: Run automatically every ${scheduleDay.value} around ${scheduleTime.value} (\`America/San_Francisco\`).\n- Do not ask me for next week's instructions after completing the run; simply wait for the next scheduled execution.`
      : `- Execution mode: One-off manual run (no recurring schedule requested).`;

    return `Run an automated weekly "UC Berkeley Dining Featured Food Tracker" for me. Complete all steps end-to-end without asking me to open web pages, switch dates, or provide screenshots.

[Output Language]
Write the final report in: ${t.outputLangLine}.
- If the report language is not English, translate dish names and meal periods into the target language and include the original English names in parentheses for verification.

[1. Data Sources]
- Daily Menus: https://dining.berkeley.edu/menus/
- Special Events: https://dining.berkeley.edu/about-us/special-events/
- Hours of Operation: https://dining.berkeley.edu/locations/hours-of-operation/
- Important Dates (2026–2027): https://dining.berkeley.edu/meal-plans/2026-2027/important-dates/

[2. Direct HTTP/AJAX Menu Retrieval & Date Verification (No Browser Needed)]
1. Perform an HTTP GET on https://dining.berkeley.edu/menus/ and read the available dates (\`YYYYMMDD\`) from \`<select id="date">\`.
2. Starting from the target Sunday, iterate through the next 7 consecutive days and call \`POST https://dining.berkeley.edu/wp-admin/admin-ajax.php\` for each day:
   - \`action=cald_filter_xml\`, \`location=\` (blank for all default locations), \`mealperiod=\` (blank for all meal periods), \`date=<YYYYMMDD>\`
   - Optionally also call \`action=get_all_mealperiods&date=<YYYYMMDD>&meal=\` to verify open meal periods for that day.
3. Parse the returned HTML and verify that \`<li class="location-name ... <YYYYMMDD>">\` and the displayed serving date match the target date exactly.
   - If the response is empty (e.g., \`<ul class="cafe-location"></ul>\`) or says "We are currently working on the menu. Please check later.", explicitly record that no menu is available yet for that date.
   - Never rely on stale cached dates. If HTTP fails or the HTML structure changes, clearly report the error before falling back to a browser.
${mealLine}

[3. Hours of Operation & Holiday/Break Cross-Check]
1. Check both https://dining.berkeley.edu/locations/hours-of-operation/ and https://dining.berkeley.edu/meal-plans/2026-2027/important-dates/.
2. Specifically check for Winter Break, Spring Break, or holiday closures.
3. If the menu page (e.g., displaying "Now Open" or auto-populated cycle menus) contradicts the Hours of Operation or Important Dates pages, explicitly present both sources side by side and highlight the discrepancy rather than trusting a single page blindly.

[4. Food Preference Filtering]
Prioritize (must be complete entrées or dishes with distinctive seasoning/compound preparation):
${remindBlock}

Explicitly exclude / do not prioritize:
${ignoreBlock}

[5. Special Events]
Check https://dining.berkeley.edu/about-us/special-events/ and summarize:
- Newly added or upcoming themed dining events, holiday meals, and limited-time offerings.
- Event dates, locations, and published dishes.
- If dishes are not yet published, explicitly mark them as "Not yet announced" (do not guess).

[6. Weekly Report Format]
Only include dishes verified on the official menu. Even if no items are an exact match, still list verified notable/featured items. Include:
- Check date/time and target serving date range (\`America/San_Francisco\`).
- Operating hours or break/closure status for ${formatList(halls.length ? halls : ['all four dining halls'])}.
- A recommendation table with columns:
  | Date | Dining Hall | Meal Period | Dish | Match Level (Exact / Similar) | Highlights |
- Spotlights on limited-time, seasonal, holiday, and new items, with a brief note on why they are worth noticing.
- Latest Special Events summary.
- Direct official links (Daily Menus, Special Events, Hours of Operation, Important Dates).

[7. Delivery & Optional Schedule]
- Email the complete report (provide both an HTML table version and a plain-text fallback) to: \`${email}\`.
- If email delivery is unavailable or fails, save the report to \`./output/berkeley_dining_report_YYYY-MM-DD.md\` and clearly note the status.
${scheduleBlock}`;
  }

  function updatePrompt() {
    promptOutput.textContent = buildPrompt();
  }

  // Event listeners
  langButtons.forEach(btn => btn.addEventListener('click', () => {
    currentLang = btn.dataset.lang;
    applyI18n();
  }));

  addRemindBtn.addEventListener('click', () => addCustomFood('remind'));
  addIgnoreBtn.addEventListener('click', () => addCustomFood('ignore'));
  customInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCustomFood('remind');
    }
  });

  resetBtn.addEventListener('click', () => {
    foods = DEFAULT_FOODS.map(f => ({ ...f, custom: false }));
    emailInput.value = '';
    document.querySelectorAll('input[name="meal-period"]').forEach(el => {
      el.checked = el.value !== 'Breakfast';
    });
    document.querySelectorAll('input[name="dining-hall"]').forEach(el => {
      el.checked = true;
    });
    scheduleToggle.checked = true;
    scheduleDay.value = 'Sunday';
    scheduleTime.value = '10:45 AM';
    renderFoods();
    updatePrompt();
  });

  emailInput.addEventListener('input', updatePrompt);
  scheduleToggle.addEventListener('change', updatePrompt);
  scheduleDay.addEventListener('change', updatePrompt);
  scheduleTime.addEventListener('change', updatePrompt);
  document.querySelectorAll('input[name="meal-period"], input[name="dining-hall"]').forEach(el => {
    el.addEventListener('change', updatePrompt);
  });

  copyBtn.addEventListener('click', async () => {
    const t = I18N[currentLang];
    try {
      await navigator.clipboard.writeText(promptOutput.textContent);
      copyFeedback.textContent = t.copiedMsg;
      setTimeout(() => { copyFeedback.textContent = ''; }, 2600);
    } catch (_) {
      copyFeedback.textContent = t.copyFailMsg;
    }
  });

  downloadBtn.addEventListener('click', () => {
    const blob = new Blob([promptOutput.textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'uc_berkeley_dining_tracker_prompt.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  // Initial render (English default)
  applyI18n();
})();
