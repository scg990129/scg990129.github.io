(function () {
  'use strict';

  const APPS = [
    { id: 'Word', defaultChecked: true },
    { id: 'Excel', defaultChecked: true },
    { id: 'PowerPoint', defaultChecked: true },
    { id: 'Access', defaultChecked: false },
    { id: 'Groove', defaultChecked: false },
    { id: 'InfoPath', defaultChecked: false },
    { id: 'Lync', defaultChecked: false },
    { id: 'OneDrive', defaultChecked: false },
    { id: 'OneNote', defaultChecked: false },
    { id: 'Outlook', defaultChecked: false },
    { id: 'Project', defaultChecked: false },
    { id: 'Publisher', defaultChecked: false },
    { id: 'SharePointDesigner', defaultChecked: false },
    { id: 'Teams', defaultChecked: false },
    { id: 'Visio', defaultChecked: false },
  ];

  const PRESET_LANGS = [
    { id: 'zh-tw', label: 'zh-tw (繁中)', defaultChecked: true },
    { id: 'en-us', label: 'en-us (EN)', defaultChecked: false },
    { id: 'zh-cn', label: 'zh-cn (简中)', defaultChecked: false },
  ];

  const VALID_LANGS = ['both', 'zh-Hant', 'zh-Hans', 'en'];
  let currentLang = 'both';
  let currentXml = '';
  let toastTimer = null;

  const appsGrid = document.getElementById('apps-grid');
  const langsGrid = document.getElementById('langs-grid');
  const customLangInput = document.getElementById('custom-lang-input');
  const editionSelect = document.getElementById('edition-select');
  const productInput = document.getElementById('product-input');
  const pinVersionToggle = document.getElementById('pin-version-toggle');
  const versionInput = document.getElementById('version-input');
  const channelInput = document.getElementById('channel-input');
  const keepCommentsToggle = document.getElementById('keep-comments-toggle');
  const xmlOutput = document.getElementById('xml-output');
  const promptOutput = document.getElementById('prompt-output');
  const batPreview = document.getElementById('bat-preview');
  const toastEl = document.getElementById('toast');
  const langButtons = document.querySelectorAll('.lang-btn');

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function copiedMessage() {
    if (currentLang === 'en') return 'Copied to clipboard!';
    if (currentLang === 'zh-Hans') return '已复制到剪贴板！';
    return '已複製到剪貼簿！';
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    showToast(copiedMessage());
  }

  function escapeXmlAttr(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderCheckboxes() {
    appsGrid.innerHTML = '';
    APPS.forEach((app) => {
      const label = document.createElement('label');
      label.className = 'check-pill';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.value = app.id;
      input.checked = app.defaultChecked;
      input.dataset.kind = 'app';
      input.addEventListener('change', updateOutputs);
      const span = document.createElement('span');
      span.textContent = app.id;
      label.appendChild(input);
      label.appendChild(span);
      appsGrid.appendChild(label);
    });

    langsGrid.innerHTML = '';
    PRESET_LANGS.forEach((lang) => {
      const label = document.createElement('label');
      label.className = 'check-pill';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.value = lang.id;
      input.checked = lang.defaultChecked;
      input.dataset.kind = 'lang';
      input.addEventListener('change', updateOutputs);
      const span = document.createElement('span');
      span.className = 'mono';
      span.style.fontSize = '0.78rem';
      span.textContent = lang.label;
      label.appendChild(input);
      label.appendChild(span);
      langsGrid.appendChild(label);
    });
  }

  function parseCustomLangs() {
    return customLangInput.value
      .split(/[\s,;]+/)
      .map((s) => s.trim().toLowerCase())
      .filter((s) => /^[a-z]{2,3}(-[a-z0-9]{2,4})*$/.test(s));
  }

  function buildXml() {
    const edition = escapeXmlAttr(editionSelect.value || '64');
    const product = escapeXmlAttr(productInput.value.trim() || 'O365ProPlusRetail');
    const pinVersion = pinVersionToggle.checked;
    const version = escapeXmlAttr(versionInput.value.trim() || '16.0.12325.20298');
    const channel = escapeXmlAttr(channelInput.value.trim() || 'Monthly');
    const keepComments = keepCommentsToggle.checked;

    const addAttrs = [`SourcePath=""`, `OfficeClientEdition="${edition}"`];
    if (pinVersion) {
      addAttrs.push(`Channel="${channel}"`);
      addAttrs.push(`Version="${version}"`);
    }

    const lines = [];
    lines.push('<Configuration>');
    lines.push(`    <Add ${addAttrs.join(' ')}>`);
    lines.push(`        <Product ID="${product}">`);

    // Languages
    const presetChecks = Array.from(langsGrid.querySelectorAll('input[data-kind="lang"]'));
    const presetIds = new Set(PRESET_LANGS.map((l) => l.id));
    const activePresetLangs = new Set();

    presetChecks.forEach((cb) => {
      if (cb.checked) {
        activePresetLangs.add(cb.value);
        lines.push(`            <Language ID="${escapeXmlAttr(cb.value)}" />`);
      } else if (keepComments) {
        lines.push(`            <!-- <Language ID="${escapeXmlAttr(cb.value)}" /> -->`);
      }
    });

    const customSeen = new Set();
    parseCustomLangs().forEach((id) => {
      if (presetIds.has(id) || customSeen.has(id)) return;
      customSeen.add(id);
      lines.push(`            <Language ID="${escapeXmlAttr(id)}" />`);
    });

    // Ensure at least one language hint if none selected
    if (activePresetLangs.size === 0 && customSeen.size === 0) {
      lines.push('            <!-- Please uncomment or add at least one <Language ID="..." /> -->');
    }

    lines.push('');

    // Apps (deduplicated)
    const appChecks = Array.from(appsGrid.querySelectorAll('input[data-kind="app"]'));
    appChecks.forEach((cb) => {
      const id = escapeXmlAttr(cb.value);
      if (cb.checked) {
        if (keepComments) {
          lines.push(`            <!-- <ExcludeApp ID="${id}" /> -->`);
        }
      } else {
        lines.push(`            <ExcludeApp ID="${id}" />`);
      }
    });

    lines.push('        </Product>');
    lines.push('    </Add>');
    lines.push('</Configuration>');
    lines.push('');
    lines.push('<!-- Download : .\\setup.exe /download office365config.xml -->');
    lines.push('<!-- Configure: .\\setup.exe /configure office365config.xml -->');

    return lines.join('\n');
  }

  function buildPrompt(xml) {
    if (currentLang === 'en') {
      return [
        'You are a Microsoft Office Deployment Tool (ODT) assistant helping me configure office365config.xml for Windows 7.',
        '',
        'My requested changes:',
        '- Apps I want to INSTALL: [e.g. Word, Excel, PowerPoint, Outlook]',
        '- Languages I want to INSTALL: [e.g. en-us, zh-tw]',
        '- Edition (32 or 64): [64 / 32]',
        '- Pin Version/Channel for Windows 7? [Yes: Version="16.0.12325.20298" Channel="Monthly" / No]',
        '',
        'Rules:',
        '1. Output a clean, valid, UTF-8 XML file with NO duplicate <ExcludeApp> tags.',
        '2. Remember: commenting out <ExcludeApp> means INSTALL that app; uncommenting it means EXCLUDE that app.',
        '3. Remind me that Windows 7 works best with officesetup.exe version 16.0.14527.20234.',
        '4. After the XML, briefly explain the exact commands to run:',
        '   setup.exe /download office365config.xml',
        '   setup.exe /configure office365config.xml',
        '',
        'Current office365config.xml:',
        '```xml',
        xml,
        '```',
      ].join('\n');
    }

    if (currentLang === 'zh-Hans') {
      return [
        '你是一位熟悉 Microsoft Office 部署工具（ODT）的 IT 助手，请帮我修改适用于 Windows 7 的 office365config.xml。',
        '',
        '我的修改需求：',
        '- 想要安装的组件：[例如 Word, Excel, PowerPoint, Outlook]',
        '- 想要安装的语言：[例如 zh-cn, zh-tw, en-us]',
        '- 系统位数（64 或 32）：[64 / 32]',
        '- 是否锁定 Windows 7 版本与频道？[是：Version="16.0.12325.20298" Channel="Monthly" / 否]',
        '',
        '请遵守以下规则：',
        '1. 输出干净、有效、无重复 <ExcludeApp> 标签的 XML。',
        '2. 注意：加上注释 <!-- <ExcludeApp .../> --> 代表「要安装」；取消注释代表「排除不安装」。',
        '3. 提醒我 Windows 7 建议搭配 officesetup.exe 版本 16.0.14527.20234。',
        '4. 在 XML 后附上简要执行命令：',
        '   setup.exe /download office365config.xml',
        '   setup.exe /configure office365config.xml',
        '',
        '我目前的 office365config.xml：',
        '```xml',
        xml,
        '```',
      ].join('\n');
    }

    // Default for both / zh-Hant
    return [
      '你是一位熟悉 Microsoft Office 部署工具（ODT）的 IT 助手，請幫我修改適用於 Windows 7 的 office365config.xml。',
      '',
      '我的修改需求：',
      '- 想要安裝的元件：[例如 Word, Excel, PowerPoint, Outlook]',
      '- 想要安裝的語言：[例如 zh-tw, en-us]',
      '- 位元數（64 或 32）：[64 / 32]',
      '- 是否鎖定 Windows 7 版本與頻道？[是：Version="16.0.12325.20298" Channel="Monthly" / 否]',
      '',
      '請遵守以下規則：',
      '1. 輸出乾淨、有效、無重複 <ExcludeApp> 標籤的 XML。',
      '2. 注意：加上註解 <!-- <ExcludeApp .../> --> 代表「要安裝」；取消註解代表「排除不安裝」。',
      '3. 提醒我 Windows 7 建議搭配 officesetup.exe 版本 16.0.14527.20234。',
      '4. 在 XML 後簡短附上執行指令：',
      '   setup.exe /download office365config.xml',
      '   setup.exe /configure office365config.xml',
      '',
      '我目前的 office365config.xml：',
      '```xml',
      xml,
      '```',
    ].join('\n');
  }

  function updateOutputs() {
    const pinned = pinVersionToggle.checked;
    versionInput.disabled = !pinned;
    channelInput.disabled = !pinned;

    currentXml = buildXml();
    xmlOutput.textContent = currentXml;
    promptOutput.textContent = buildPrompt(currentXml);
  }

  function resetDefaults() {
    Array.from(appsGrid.querySelectorAll('input[data-kind="app"]')).forEach((cb) => {
      const def = APPS.find((a) => a.id === cb.value);
      cb.checked = Boolean(def && def.defaultChecked);
    });
    Array.from(langsGrid.querySelectorAll('input[data-kind="lang"]')).forEach((cb) => {
      const def = PRESET_LANGS.find((l) => l.id === cb.value);
      cb.checked = Boolean(def && def.defaultChecked);
    });
    customLangInput.value = '';
    editionSelect.value = '64';
    productInput.value = 'O365ProPlusRetail';
    pinVersionToggle.checked = false;
    versionInput.value = '16.0.12325.20298';
    channelInput.value = 'Monthly';
    keepCommentsToggle.checked = true;
    updateOutputs();
  }

  function downloadXml() {
    const blob = new Blob([currentXml + '\n'], { type: 'application/xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'office365config.xml';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function setLang(lang) {
    if (lang === 'zh') lang = 'zh-Hant';
    if (!VALID_LANGS.includes(lang)) lang = 'both';
    currentLang = lang;
    document.body.dataset.lang = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : (lang === 'zh-Hans' ? 'zh-Hans' : 'zh-Hant');
    langButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.setLang === lang));
    try { localStorage.setItem('site_lang', lang); } catch (_) {}
    updateOutputs();
  }

  // Event bindings
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.setLang));
  });

  [
    customLangInput,
    editionSelect,
    productInput,
    pinVersionToggle,
    versionInput,
    channelInput,
    keepCommentsToggle,
  ].forEach((el) => {
    el.addEventListener('input', updateOutputs);
    el.addEventListener('change', updateOutputs);
  });

  document.getElementById('btn-reset-xml').addEventListener('click', resetDefaults);
  document.getElementById('btn-copy-xml').addEventListener('click', () => copyText(currentXml));
  document.getElementById('btn-download-xml').addEventListener('click', downloadXml);
  document.getElementById('btn-copy-prompt').addEventListener('click', () => copyText(promptOutput.textContent));

  document.querySelectorAll('[data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.dataset.copyText));
  });

  // Load batch script preview
  fetch('./install_office.bat')
    .then((res) => (res.ok ? res.text() : Promise.reject(new Error('HTTP ' + res.status))))
    .then((text) => {
      batPreview.textContent = text;
    })
    .catch(() => {
      batPreview.textContent = 'Preview unavailable when opened directly from disk. Click "Download install_office.bat" above to view the script.';
    });

  // Init
  renderCheckboxes();
  try {
    const saved = localStorage.getItem('site_lang');
    setLang(saved || 'both');
  } catch (_) {
    setLang('both');
  }
})();
