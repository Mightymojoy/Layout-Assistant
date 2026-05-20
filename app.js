/**
 * ITO 微信公众号排版助手 - 主逻辑
 * 功能：Markdown 解析、主题切换、实时预览、一键复制
 */

// ========================================
// 主题配置
// ========================================
const THEMES = [
  // ---- Minimal 系列 ----
  {
    id: 'ito-classic',
    name: 'ITO经典',
    series: 'minimal',
    bg1: '#ffffff',
    bg2: '#fafafa',
    text: '#1a1a1a',
    accent: '#c9a962',
    h1Color: '#1a1a1a',
    h2Color: '#262626',
    h3Color: '#404040',
    boldColor: '#1a1a1a',
    emColor: '#525252',
    quoteBg: '#fafafa',
    quoteColor: '#525252',
    codeBg: '#f5f5f5',
    codeColor: '#c9a962',
    preBg: '#1a1a1a',
    linkColor: '#c9a962',
  },
  {
    id: 'pure-white',
    name: '极简白',
    series: 'minimal',
    bg1: '#ffffff',
    bg2: '#ffffff',
    text: '#1a1a1a',
    accent: '#1a1a1a',
    h1Color: '#1a1a1a',
    h2Color: '#262626',
    h3Color: '#404040',
    boldColor: '#1a1a1a',
    emColor: '#737373',
    quoteBg: '#f5f5f5',
    quoteColor: '#525252',
    codeBg: '#f0f0f0',
    codeColor: '#ef4444',
    preBg: '#1a1a1a',
    linkColor: '#1a1a1a',
  },
  {
    id: 'pure-black',
    name: '纯粹黑',
    series: 'minimal',
    bg1: '#1a1a1a',
    bg2: '#262626',
    text: '#e8e8e8',
    accent: '#ffffff',
    h1Color: '#ffffff',
    h2Color: '#e8e8e8',
    h3Color: '#d4d4d4',
    boldColor: '#ffffff',
    emColor: '#a3a3a3',
    quoteBg: '#262626',
    quoteColor: '#a3a3a3',
    codeBg: '#333333',
    codeColor: '#22c55e',
    preBg: '#0a0a0a',
    linkColor: '#ffffff',
  },
  {
    id: 'warm-gray',
    name: '素净灰',
    series: 'minimal',
    bg1: '#fafafa',
    bg2: '#f5f5f5',
    text: '#404040',
    accent: '#8b7355',
    h1Color: '#262626',
    h2Color: '#333333',
    h3Color: '#404040',
    boldColor: '#262626',
    emColor: '#666666',
    quoteBg: '#f0f0f0',
    quoteColor: '#525252',
    codeBg: '#e8e8e8',
    codeColor: '#8b7355',
    preBg: '#404040',
    linkColor: '#8b7355',
  },
  // ---- Focus 系列 ----
  {
    id: 'focus-blue',
    name: '专注蓝',
    series: 'focus',
    bg1: '#ffffff',
    bg2: '#f0f7ff',
    text: '#1e3a5f',
    accent: '#2563eb',
    h1Color: '#1e3a5f',
    h2Color: '#1e40af',
    h3Color: '#2563eb',
    boldColor: '#1e3a5f',
    emColor: '#3b82f6',
    quoteBg: '#eff6ff',
    quoteColor: '#1e40af',
    codeBg: '#dbeafe',
    codeColor: '#2563eb',
    preBg: '#1e3a5f',
    linkColor: '#2563eb',
  },
  {
    id: 'deep-space',
    name: '深空灰',
    series: 'focus',
    bg1: '#f8f9fa',
    bg2: '#e9ecef',
    text: '#212529',
    accent: '#495057',
    h1Color: '#212529',
    h2Color: '#343a40',
    h3Color: '#495057',
    boldColor: '#212529',
    emColor: '#6c757d',
    quoteBg: '#e9ecef',
    quoteColor: '#495057',
    codeBg: '#dee2e6',
    codeColor: '#e74c3c',
    preBg: '#212529',
    linkColor: '#495057',
  },
  // ---- Elegant 系列 ----
  {
    id: 'elegant',
    name: '雅致灰',
    series: 'elegant',
    bg1: '#ffffff',
    bg2: '#f8f8f8',
    text: '#333333',
    accent: '#8b7355',
    h1Color: '#1a1a1a',
    h2Color: '#2d2d2d',
    h3Color: '#404040',
    boldColor: '#1a1a1a',
    emColor: '#525252',
    quoteBg: '#f5f5f5',
    quoteColor: '#666666',
    codeBg: '#f0f0f0',
    codeColor: '#8b7355',
    preBg: '#333333',
    linkColor: '#8b7355',
  },
  {
    id: 'twilight-purple',
    name: '暮光紫',
    series: 'elegant',
    bg1: '#ffffff',
    bg2: '#faf5ff',
    text: '#4c1d95',
    accent: '#7c3aed',
    h1Color: '#4c1d95',
    h2Color: '#6d28d9',
    h3Color: '#7c3aed',
    boldColor: '#4c1d95',
    emColor: '#8b5cf6',
    quoteBg: '#f5f3ff',
    quoteColor: '#6d28d9',
    codeBg: '#ede9fe',
    codeColor: '#7c3aed',
    preBg: '#4c1d95',
    linkColor: '#7c3aed',
  },
  {
    id: 'amber-brown',
    name: '琥珀棕',
    series: 'elegant',
    bg1: '#fffdf5',
    bg2: '#fef7e0',
    text: '#5d4037',
    accent: '#b8860b',
    h1Color: '#3e2723',
    h2Color: '#5d4037',
    h3Color: '#6d4c41',
    boldColor: '#3e2723',
    emColor: '#8d6e63',
    quoteBg: '#fef7e0',
    quoteColor: '#6d4c41',
    codeBg: '#f5ebc6',
    codeColor: '#b8860b',
    preBg: '#5d4037',
    linkColor: '#b8860b',
  },
  // ---- Bold 系列 ----
  {
    id: 'flame-red',
    name: '烈焰红',
    series: 'bold',
    bg1: '#ffffff',
    bg2: '#fef2f2',
    text: '#7f1d1d',
    accent: '#dc2626',
    h1Color: '#7f1d1d',
    h2Color: '#991b1b',
    h3Color: '#b91c1c',
    boldColor: '#7f1d1d',
    emColor: '#dc2626',
    quoteBg: '#fef2f2',
    quoteColor: '#991b1b',
    codeBg: '#fee2e2',
    codeColor: '#dc2626',
    preBg: '#7f1d1d',
    linkColor: '#dc2626',
  },
  {
    id: 'ito-noir',
    name: 'ITO暗夜',
    series: 'bold',
    bg1: '#1a1a1a',
    bg2: '#262626',
    text: '#e8e8e8',
    accent: '#c9a962',
    h1Color: '#ffffff',
    h2Color: '#e8e8e8',
    h3Color: '#d4d4d4',
    boldColor: '#ffffff',
    emColor: '#a3a3a3',
    quoteBg: '#262626',
    quoteColor: '#a3a3a3',
    codeBg: '#262626',
    codeColor: '#c9a962',
    preBg: '#0a0a0a',
    linkColor: '#c9a962',
  },
  {
    id: 'fresh',
    name: '清新白',
    series: 'minimal',
    bg1: '#ffffff',
    bg2: '#f0fdf4',
    text: '#166534',
    accent: '#22c55e',
    h1Color: '#166534',
    h2Color: '#15803d',
    h3Color: '#166534',
    boldColor: '#14532d',
    emColor: '#166534',
    quoteBg: '#f0fdf4',
    quoteColor: '#166534',
    codeBg: '#dcfce7',
    codeColor: '#16a34a',
    preBg: '#166534',
    linkColor: '#22c55e',
  },
  {
    id: 'warm',
    name: '温暖橙',
    series: 'focus',
    bg1: '#ffffff',
    bg2: '#fff7ed',
    text: '#9a3412',
    accent: '#ea580c',
    h1Color: '#7c2d12',
    h2Color: '#9a3412',
    h3Color: '#c2410c',
    boldColor: '#7c2d12',
    emColor: '#9a3412',
    quoteBg: '#fff7ed',
    quoteColor: '#9a3412',
    codeBg: '#ffedd5',
    codeColor: '#ea580c',
    preBg: '#7c2d12',
    linkColor: '#ea580c',
  },
  {
    id: 'ocean',
    name: '静谧蓝',
    series: 'focus',
    bg1: '#ffffff',
    bg2: '#f0f9ff',
    text: '#0c4a6e',
    accent: '#0284c7',
    h1Color: '#0c4a6e',
    h2Color: '#0369a1',
    h3Color: '#0284c7',
    boldColor: '#0c4a6e',
    emColor: '#0369a1',
    quoteBg: '#f0f9ff',
    quoteColor: '#0369a1',
    codeBg: '#e0f2fe',
    codeColor: '#0284c7',
    preBg: '#0c4a6e',
    linkColor: '#0284c7',
  },
  {
    id: 'berry',
    name: '浆果紫',
    series: 'elegant',
    bg1: '#ffffff',
    bg2: '#faf5ff',
    text: '#581c87',
    accent: '#a855f7',
    h1Color: '#581c87',
    h2Color: '#7e22ce',
    h3Color: '#a855f7',
    boldColor: '#581c87',
    emColor: '#7e22ce',
    quoteBg: '#faf5ff',
    quoteColor: '#7e22ce',
    codeBg: '#f3e8ff',
    codeColor: '#a855f7',
    preBg: '#581c87',
    linkColor: '#a855f7',
  },
  {
    id: 'rose',
    name: '玫瑰粉',
    series: 'bold',
    bg1: '#ffffff',
    bg2: '#fff1f2',
    text: '#881337',
    accent: '#e11d48',
    h1Color: '#881337',
    h2Color: '#be123c',
    h3Color: '#e11d48',
    boldColor: '#881337',
    emColor: '#be123c',
    quoteBg: '#fff1f2',
    quoteColor: '#be123c',
    codeBg: '#ffe4e6',
    codeColor: '#e11d48',
    preBg: '#881337',
    linkColor: '#e11d48',
  },
];

// 当前设置状态
let currentState = {
  theme: THEMES[0],
  fontSize: 16,
  lineHeight: 1.8,
  paragraphSpace: 1.2,
  padding: 15,
  textIndent: '2em',
  previewType: 'full',
};

// ========================================
// DOM 元素
// ========================================
const editor = document.getElementById('editor');
const preview = document.getElementById('preview');
const previewContainer = document.getElementById('previewContainer');
const themeGrid = document.getElementById('themeGrid');
const copyBtn = document.getElementById('copyBtn');
const clearBtn = document.getElementById('clearBtn');
const toast = document.getElementById('toast');

// 设置控件
const fontSizeSlider = document.getElementById('fontSize');
const fontSizeValue = document.getElementById('fontSizeValue');
const lineHeightSlider = document.getElementById('lineHeight');
const lineHeightValue = document.getElementById('lineHeightValue');
const paragraphSpaceSlider = document.getElementById('paragraphSpace');
const paragraphSpaceValue = document.getElementById('paragraphSpaceValue');
const paddingSlider = document.getElementById('padding');
const paddingValue = document.getElementById('paddingValue');
const textIndentSelect = document.getElementById('textIndent');

// ========================================
// 布局模块系统（参考 md2wechat ::block 理念）
// ========================================
const LAYOUT_MODULES = [
  // ---- attention ----
  {
    id: 'product-card',
    name: '产品卖点卡',
    category: 'attention',
    description: '突出产品核心卖点，适合新品首发',
    icon: '◈',
    template: `::product-card
**產品核心賣點**

{填写卖点标题}

{填写卖点描述}
::`,
  },
  {
    id: 'brand-statement',
    name: '品牌宣言条',
    category: 'attention',
    description: '品牌理念或价值观声明',
    icon: '◆',
    template: `::brand-statement
{品牌名称} · {品牌标语}
::`,
  },
  {
    id: 'hero-headline',
    name: '大标题强调块',
    category: 'attention',
    description: '文章开篇大标题，引人注目',
    icon: '▣',
    template: `::hero
# {大标题}
{副标题文字}
::`,
  },
  // ---- readability ----
  {
    id: 'spec-table',
    name: '参数规格表',
    category: 'readability',
    description: '产品参数、尺寸对比一目了然',
    icon: '⊞',
    template: `::specs
| 项目 | 参数 |
|------|------|
| {项目名称} | {参数值} |
| {项目名称} | {参数值} |
::`,
  },
  {
    id: 'step-guide',
    name: '步骤引导卡',
    category: 'readability',
    description: '分步说明操作流程',
    icon: '①',
    template: `::steps
**步骤一：** {描述}

**步骤二：** {描述}

**步骤三：** {描述}
::`,
  },
  {
    id: 'testimonial',
    name: '用户评价框',
    category: 'readability',
    description: '真实用户反馈展示',
    icon: '❝',
    template: `::testimonial
> “{用户评价内容}”
> —— {用户名称/身份}
::`,
  },
  // ---- memorability ----
  {
    id: 'quote-box',
    name: '金句引文框',
    category: 'memorability',
    description: '强调金句，加深记忆点',
    icon: '❞',
    template: `::quote
**{金句标题}**

{金句内容}
::`,
  },
  {
    id: 'data-highlight',
    name: '数据亮点卡',
    category: 'memorability',
    description: '数字化的核心成果展示',
    icon: '⬡',
    template: `::data
**{数据标题}**

**{数字}%** {数据说明}
::`,
  },
  {
    id: 'tip-box',
    name: '温馨提示框',
    category: 'memorability',
    description: '实用小贴士或注意事项',
    icon: '⚡',
    template: `::tip
💡 **{提示标题}**

{提示内容}
::`,
  },
  // ---- conversion ----
  {
    id: 'promo-banner',
    name: '促销提示条',
    category: 'conversion',
    description: '限时优惠活动高亮',
    icon: '★',
    template: `::promo
🔥 **限时活动**

{活动说明文字}

📅 **活动时间：** {时间}
::`,
  },
  {
    id: 'cta-follow',
    name: '关注引导组件',
    category: 'conversion',
    description: '引导关注或跳转小程序',
    icon: '▶',
    template: `::cta

---

✨ 关注 **{公众号名称}**
第一时间获取 {内容方向} 资讯

---
::`,
  },
  {
    id: 'limited-offer',
    name: '限时活动框',
    category: 'conversion',
    description: '稀缺性营销，促进立即行动',
    icon: '⏱',
    template: `::offer
**⏰ 限时优惠**

| 内容 | 详情 |
|------|------|
| {优惠项目} | {优惠内容} |
| {优惠项目} | {优惠内容} |

*活动截止日期：{截止日期}*
::`,
  },
];

// ========================================
// Markdown 解析器（marked.js + fallback）
// ========================================

// 旧版手写解析器（作为 fallback）
function fallbackParseMarkdown(text) {
  if (!text.trim()) {
    return '<p style="color: #a3a3a3; font-style: italic;">预览区域</p>';
  }

  let html = text;

  // 转义 HTML 特殊字符
  html = html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // 分隔线
  html = html.replace(/^---+$/gm, '<hr>');
  html = html.replace(/^\*\*\*+$/gm, '<hr>');
  html = html.replace(/^___+$/gm, '<hr>');

  // 代码块
  html = html.replace(/```([\s\S]*?)```/g, (match, code) => {
    return `<pre><code>${code.trim()}</code></pre>`;
  });

  // 行内代码
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // 图片
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" loading="lazy">');

  // 链接
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

  // 标题
  html = html.replace(/^###### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^##### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^#### (.+)$/gm, '<h4>$1</h4>');
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

  // 加粗和斜体
  html = html.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/___([^_]+)___/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  html = html.replace(/_([^_]+)_/g, '<em>$1</em>');

  // 引用块
  html = html.replace(/^&gt; (.+)$/gm, '<blockquote>$1</blockquote>');

  // 无序列表
  html = html.replace(/^[\-\*] (.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');

  // 有序列表
  html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');

  // 换行处理
  html = html.split(/\n\n+/).map(para => {
    para = para.trim();
    if (!para) return '';
    if (para.startsWith('<h') || para.startsWith('<ul') || para.startsWith('<ol') ||
        para.startsWith('<blockquote') || para.startsWith('<pre') || para.startsWith('<hr')) {
      return para;
    }
    if (para.startsWith('<li>')) {
      return para.includes('</ul>') ? para : `<ol>${para}</ol>`;
    }
    para = para.replace(/<\/blockquote>\n<blockquote>/g, '\n');
    return `<p>${para.replace(/\n/g, '<br>')}</p>`;
  }).join('\n');

  html = html.replace(/<\/blockquote>\n<blockquote>/g, '<br>');

  return `<div class="preview-content">${html}</div>`;
}

// marked.js 自定义渲染器
function createItoRenderer(theme) {
  const renderer = new marked.Renderer();

  renderer.heading = function({ text, depth }) {
    const tag = `h${depth}`;
    return `<${tag}>${text}</${tag}>`;
  };

  renderer.paragraph = function({ tokens }) {
    const text = this.parser.parseInline(tokens);
    // 如果段落是图片包裹，不要套 <p>
    if (text.startsWith('<img') || text.startsWith('<div class="layout-block')) {
      return text + '\n';
    }
    return `<p>${text}</p>\n`;
  };

  renderer.list = function({ tokens, ordered, start }) {
    const tag = ordered ? 'ol' : 'ul';
    let body = '';
    for (const item of tokens) {
      body += this.listitem(item);
    }
    return `<${tag}>${body}</${tag}>\n`;
  };

  renderer.listitem = function({ tokens }) {
    let text = '';
    for (const tok of tokens) {
      if (tok.type === 'text' || tok.type === 'paragraph') {
        text += tok.tokens ? this.parser.parseInline(tok.tokens) : tok.text;
      } else if (tok.type === 'list') {
        text += this.list(tok);
      }
    }
    return `<li>${text}</li>\n`;
  };

  renderer.table = function({ header, rows }) {
    let html = '<table>\n<thead>\n<tr>';
    for (const cell of header) {
      html += `<th>${this.parser.parseInline(cell.tokens)}</th>`;
    }
    html += '</tr>\n</thead>\n<tbody>\n';
    for (const row of rows) {
      html += '<tr>';
      for (const cell of row) {
        html += `<td>${this.parser.parseInline(cell.tokens)}</td>`;
      }
      html += '</tr>\n';
    }
    html += '</tbody>\n</table>\n';
    return html;
  };

  renderer.link = function({ href, title, tokens }) {
    const text = this.parser.parseInline(tokens);
    return `<a href="${href}"${title ? ` title="${title}"` : ''}>${text}</a>`;
  };

  renderer.image = function({ href, title, text }) {
    return `<img src="${href}" alt="${text || ''}"${title ? ` title="${title}"` : ''} loading="lazy">`;
  };

  renderer.code = function({ text, lang }) {
    const cls = lang ? ` class="language-${lang}"` : '';
    return `<pre><code${cls}>${text}</code></pre>\n`;
  };

  renderer.codespan = function({ text }) {
    return `<code>${text}</code>`;
  };

  renderer.blockquote = function({ tokens }) {
    const body = this.parser.parse(tokens);
    return `<blockquote>${body}</blockquote>\n`;
  };

  renderer.hr = function() {
    return '<hr>\n';
  };

  renderer.strong = function({ tokens }) {
    return `<strong>${this.parser.parseInline(tokens)}</strong>`;
  };

  renderer.em = function({ tokens }) {
    return `<em>${this.parser.parseInline(tokens)}</em>`;
  };

  renderer.del = function({ tokens }) {
    return `<del>${this.parser.parseInline(tokens)}</del>`;
  };

  renderer.checkbox = function({ checked }) {
    return checked ? '☑ ' : '☐ ';
  };

  return renderer;
}

// 检测 marked 是否可用
let markedReady = false;

try {
  if (typeof marked !== 'undefined') {
    marked.setOptions({
      gfm: true,
      breaks: true,
      pedantic: false,
    });
    markedReady = true;
  }
} catch (e) {
  console.warn('marked.js 加载失败，使用回退解析器', e);
  markedReady = false;
}

// 懒初始化：每次预览时重建渲染器以应用当前主题
function ensureRenderer(theme) {
  if (!markedReady) return;
  const r = createItoRenderer(theme || currentState.theme);
  marked.use({ renderer: r }, { override: true });
}

// 主解析入口：marked.js 优先，失败时回退到手写解析器
function parseMarkdown(text) {
  if (!text.trim()) {
    return '<p style="color: #a3a3a3; font-style: italic;">预览区域</p>';
  }

  // 先展开布局模块
  text = expandLayoutBlocks(text);

  if (markedReady) {
    try {
      ensureRenderer();
      let html = marked.parse(text);
      return `<div class="preview-content">${html}</div>`;
    } catch (e) {
      console.warn('marked.js 解析失败，回退到手写解析器', e);
      return fallbackParseMarkdown(text);
    }
  }

  return fallbackParseMarkdown(text);
}

// 展开布局模块 ::block-name 语法为完整 HTML
function expandLayoutBlocks(text) {
  // 匹配 ::module-name ... ::\n（可跨行）
  const blockRegex = /::([\w-]+)\s*\n([\s\S]*?)::\n?/gm;

  return text.replace(blockRegex, (match, moduleName, content) => {
    const module = LAYOUT_MODULES.find(m => m.id === moduleName);
    if (!module) return match; // 未知模块，保持原样

    const categoryColors = {
      attention: 'var(--accent, #c9a962)',
      readability: '#0284c7',
      memorability: '#a855f7',
      conversion: '#ea580c',
    };
    const categoryLabels = {
      attention: '精华',
      readability: '说明',
      memorability: '记忆',
      conversion: '行动',
    };
    const borderColor = categoryColors[module.category] || '#c9a962';
    const label = categoryLabels[module.category] || '';

    // 对模块内容进行 markdown 转义保留和换行分隔
    const contentHtml = content
      .trim()
      .split('\n')
      .map(line => {
        // 简单判断是否已经是 HTML 标签
        if (line.trim().startsWith('<')) return line;
        // 空行
        if (!line.trim()) return '';
        // 加粗/链接等行内语法暂时保留给 marked 处理，但这里作为块级内容先包装
        return line;
      })
      .join('\n');

    return `<div class="layout-block layout-${moduleName}" style="border-left: 4px solid ${borderColor}; margin: 1.5em 0; padding: 1em 1.2em; background: #fafafa; border-radius: 0 8px 8px 0;">
      <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: ${borderColor}; margin-bottom: 8px; font-weight: 600;">${label} · ${module.name}</div>
      ${contentHtml}
    </div>\n`;
  });
}

// ========================================
// 获取适用于微信的内联样式版本
// ========================================
function getInlineStylesHtml(text) {
  const theme = currentState.theme;
  const styles = {
    fontSize: `${currentState.fontSize}px`,
    lineHeight: currentState.lineHeight,
    padding: `${currentState.padding}px`,
    textIndent: currentState.textIndent,
    '--preview-accent': theme.accent,
    '--preview-h1-color': theme.h1Color,
    '--preview-h2-color': theme.h2Color,
    '--preview-h3-color': theme.h3Color,
    '--preview-bold-color': theme.boldColor,
    '--preview-em-color': theme.emColor,
    '--preview-quote-bg': theme.quoteBg,
    '--preview-quote-color': theme.quoteColor,
    '--preview-code-bg': theme.codeBg,
    '--preview-code-color': theme.codeColor,
    '--preview-pre-bg': theme.preBg,
    '--preview-link-color': theme.linkColor,
    '--preview-p-margin': `${currentState.paragraphSpace}em`,
  };

  // 解析 Markdown（优先 marked，fallback 到手写解析器）
  let bodyHtml = '';
  if (!text.trim()) return '';
  // 展开布局模块
  const expandedText = expandLayoutBlocks(text);
  if (markedReady) {
    try {
      ensureRenderer(theme);
      bodyHtml = marked.parse(expandedText);
    } catch (e) {
      bodyHtml = fallbackParseMarkdown(expandedText).replace('<div class="preview-content">', '').replace('</div>', '');
    }
  } else {
    bodyHtml = fallbackParseMarkdown(expandedText).replace('<div class="preview-content">', '').replace('</div>', '');
  }

  let cssText = `
    .preview-content { text-align: left; }
    .preview-content h1 { font-size: 1.5em; font-weight: 700; margin-bottom: 0.8em; color: ${styles['--preview-h1-color']}; border-bottom: 2px solid ${styles['--preview-accent']}; padding-bottom: 0.3em; }
    .preview-content h2 { font-size: 1.3em; font-weight: 600; margin-top: 1.2em; margin-bottom: 0.6em; color: ${styles['--preview-h2-color']}; }
    .preview-content h3 { font-size: 1.1em; font-weight: 600; margin-top: 1em; margin-bottom: 0.5em; color: ${styles['--preview-h3-color']}; }
    .preview-content p { margin-bottom: ${styles['--preview-p-margin']}; text-indent: ${styles.textIndent}; }
    .preview-content strong { font-weight: 700; color: ${styles['--preview-bold-color']}; }
    .preview-content em { font-style: italic; }
    .preview-content blockquote { margin: 1em 0; padding: 0.8em 1em; border-left: 4px solid ${styles['--preview-accent']}; background: ${styles['--preview-quote-bg']}; color: ${styles['--preview-quote-color']}; border-radius: 4px; }
    .preview-content code { background: ${styles['--preview-code-bg']}; padding: 0.2em 0.4em; border-radius: 4px; font-family: monospace; font-size: 0.9em; color: ${styles['--preview-code-color']}; }
    .preview-content pre { margin: 1em 0; padding: 1em; background: ${styles['--preview-pre-bg']}; border-radius: 8px; overflow-x: auto; }
    .preview-content pre code { background: transparent; padding: 0; color: #e8e8e8; }
    .preview-content hr { border: none; height: 1px; background: #e8e8e8; margin: 2em 0; }
    .preview-content a { color: ${styles['--preview-link-color']}; text-decoration: none; }
    .preview-content a:hover { color: ${styles['--preview-link-color']}; }
    .preview-content ul { margin: 1em 0; padding-left: 1.5em; }
    .preview-content ol { margin: 1em 0; padding-left: 1.5em; }
    .preview-content li { margin-bottom: 0.5em; }
    .preview-content img { max-width: 100%; border-radius: 8px; margin: 1em 0; }
    .preview-content table { width: 100%; border-collapse: collapse; margin: 1.2em 0; font-size: 0.95em; }
    .preview-content th, .preview-content td { border: 1px solid #e8e8e8; padding: 10px 12px; text-align: left; }
    .preview-content th { background: ${styles['--preview-quote-bg']}; font-weight: 600; color: ${styles['--preview-h3-color']}; }
    .preview-content td { color: ${styles['--preview-quote-color']}; }
    .preview-content tr:nth-child(even) td { background: #fafafa; }
    .preview-content del { text-decoration: line-through; color: #a3a3a3; }
  `;

  // 构建完整 HTML
  return `
    <div style="font-size: ${styles.fontSize}; line-height: ${styles.lineHeight};">
      <style>${cssText}</style>
      ${bodyHtml}
    </div>
  `;
}

// ========================================
// 预览更新
// ========================================
function updatePreview() {
  // 每次预览时确保渲染器使用当前主题
  if (markedReady) {
    ensureRenderer(currentState.theme);
  }
  const text = editor.value;
  preview.innerHTML = parseMarkdown(text);

  // 应用自定义样式到预览
  const theme = currentState.theme;
  preview.style.setProperty('--preview-font-size', `${currentState.fontSize}px`);
  preview.style.setProperty('--preview-line-height', currentState.lineHeight);
  preview.style.setProperty('--preview-accent', theme.accent);
  preview.style.setProperty('--preview-h1-color', theme.h1Color);
  preview.style.setProperty('--preview-h2-color', theme.h2Color);
  preview.style.setProperty('--preview-h3-color', theme.h3Color);
  preview.style.setProperty('--preview-bold-color', theme.boldColor);
  preview.style.setProperty('--preview-em-color', theme.emColor);
  preview.style.setProperty('--preview-quote-bg', theme.quoteBg);
  preview.style.setProperty('--preview-quote-color', theme.quoteColor);
  preview.style.setProperty('--preview-code-bg', theme.codeBg);
  preview.style.setProperty('--preview-code-color', theme.codeColor);
  preview.style.setProperty('--preview-pre-bg', theme.preBg);
  preview.style.setProperty('--preview-link-color', theme.linkColor);
  preview.style.setProperty('--preview-p-margin', `${currentState.paragraphSpace}em`);
  preview.style.setProperty('--preview-text-indent', currentState.textIndent);
}

// ========================================
// 主题渲染
// ========================================
let currentThemeFilter = 'all';

function renderThemes(filter) {
  if (filter !== undefined) currentThemeFilter = filter;

  const filtered = currentThemeFilter === 'all'
    ? THEMES
    : THEMES.filter(t => t.series === currentThemeFilter);

  themeGrid.innerHTML = filtered.map(theme => `
    <div class="theme-card ${theme.id === currentState.theme.id ? 'active' : ''}"
         data-theme-id="${theme.id}"
         title="${theme.name}"
         style="--bg-1: ${theme.bg1}; --bg-2: ${theme.bg2}; --text: ${theme.text}; --name: '${theme.name}';">
      <span class="theme-card-name">${theme.name}</span>
      <div class="theme-preview">
        <div class="theme-preview-line title" style="background: ${theme.h1Color}"></div>
        <div class="theme-preview-line body" style="background: ${theme.text}"></div>
        <div class="theme-preview-line short" style="background: ${theme.accent}"></div>
      </div>
    </div>
  `).join('');

  // 绑定点击事件
  themeGrid.querySelectorAll('.theme-card').forEach(card => {
    card.addEventListener('click', () => {
      const themeId = card.dataset.themeId;
      const theme = THEMES.find(t => t.id === themeId);
      if (theme) {
        currentState.theme = theme;
        renderThemes();
        updatePreview();
      }
    });
  });
}

// ========================================
// 设置控件绑定
// ========================================
function bindSettings() {
  // 字号
  fontSizeSlider.addEventListener('input', (e) => {
    currentState.fontSize = parseInt(e.target.value);
    fontSizeValue.textContent = `${currentState.fontSize}px`;
    updatePreview();
  });

  // 行高
  lineHeightSlider.addEventListener('input', (e) => {
    currentState.lineHeight = parseFloat(e.target.value);
    lineHeightValue.textContent = currentState.lineHeight;
    updatePreview();
  });

  // 段间距
  paragraphSpaceSlider.addEventListener('input', (e) => {
    currentState.paragraphSpace = parseFloat(e.target.value);
    paragraphSpaceValue.textContent = `${currentState.paragraphSpace}em`;
    updatePreview();
  });

  // 页边留白
  paddingSlider.addEventListener('input', (e) => {
    currentState.padding = parseInt(e.target.value);
    paddingValue.textContent = `${currentState.padding}px`;
    preview.style.padding = `${currentState.padding}px`;
  });

  // 首行缩进
  textIndentSelect.addEventListener('change', (e) => {
    currentState.textIndent = e.target.value === '0' ? '0' : '2em';
    updatePreview();
  });

  // 视图切换
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const view = btn.dataset.view;
      if (view === 'desktop') {
        previewContainer.classList.add('full-view');
      } else {
        previewContainer.classList.remove('full-view');
      }
    });
  });

  // 清空按钮
  clearBtn.addEventListener('click', () => {
    editor.value = '';
    updatePreview();
    editor.focus();
  });
}

// ========================================
// 快捷操作
// ========================================
function bindQuickActions() {
  const insertAtCursor = (before, after = '') => {
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const text = editor.value;
    const selected = text.substring(start, end) || '选中文本';

    const newText = text.substring(0, start) + before + selected + after + text.substring(end);
    editor.value = newText;

    // 设置光标位置
    const newPos = start + before.length + selected.length + after.length;
    editor.setSelectionRange(start + before.length, start + before.length + selected.length);

    updatePreview();
    editor.focus();
  };

  document.getElementById('insertTitle').addEventListener('click', () => {
    insertAtCursor('\n## ', '\n');
  });

  document.getElementById('insertBold').addEventListener('click', () => {
    insertAtCursor('**', '**');
  });

  document.getElementById('insertQuote').addEventListener('click', () => {
    insertAtCursor('\n> ', '\n');
  });

  document.getElementById('insertList').addEventListener('click', () => {
    insertAtCursor('\n- ', '\n');
  });

  document.getElementById('insertDivider').addEventListener('click', () => {
    insertAtCursor('\n\n---\n\n', '');
  });

  document.getElementById('insertCode').addEventListener('click', () => {
    insertAtCursor('`', '`');
  });
}

// Settings tabs, Layout modules, Brand, Theme filter, Draft, Diagnosis
function bindSettingsTabs() {
  const tabs = document.querySelectorAll('.settings-tab');
  if (!tabs.length) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.settings-tab-content').forEach(tc => tc.classList.remove('active'));
      document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
    });
  });
}

function renderModules(filter) {
  filter = filter || 'all';
  const grid = document.getElementById('moduleGrid');
  if (!grid) return;
  const filtered = filter === 'all' ? LAYOUT_MODULES : LAYOUT_MODULES.filter(m => m.category === filter);
  const catC = {attention:'#c9a962',readability:'#0284c7',memorability:'#a855f7',conversion:'#ea580c'};
  const catL = {attention:'精华',readability:'说明',memorability:'记忆',conversion:'行动'};
  grid.innerHTML = filtered.map(m => {
    const c = catC[m.category]||'#c9a962', l = catL[m.category]||'';
    return `<div class="module-card" data-module-id="${m.id}"><div class="module-card-header"><div class="module-card-icon" style="background:${c}15;color:${c}">${m.icon}</div><span class="module-card-name">${m.name}</span></div><div class="module-card-desc">${m.description}</div><span class="module-card-badge" style="background:${c}15;color:${c}">${l}</span></div>`;
  }).join('');
  grid.querySelectorAll('.module-card').forEach(card => {
    card.addEventListener('click', () => {
      const mod = LAYOUT_MODULES.find(m => m.id === card.dataset.moduleId);
      if (mod) {
        const s = editor.selectionStart, t = editor.value;
        const p = t.substring(0,s).endsWith('\n')?'':'\n';
        editor.value = t.substring(0,s) + p + mod.template + '\n\n' + t.substring(s);
        const np = s + p.length + mod.template.indexOf('{') + 1;
        if (np > p.length) editor.setSelectionRange(np, np);
        updatePreview(); editor.focus(); showToast(`已插入「${mod.name}」模块`,'success');
      }
    });
  });
}

function bindModuleFilter() {
  const items = document.querySelectorAll('#moduleFilter .module-filter-item');
  if (!items.length) return;
  items.forEach(item => {
    item.addEventListener('click', () => {
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      renderModules(item.dataset.category);
    });
  });
}

const BRAND_STORAGE_KEY = 'ito-brand-profile';
function loadBrandProfile() { try { const d = localStorage.getItem(BRAND_STORAGE_KEY); return d ? JSON.parse(d) : getDefaultBrand(); } catch(e) { return getDefaultBrand(); } }
function getDefaultBrand() { return {name:'ITO',color:'#c9a962',secondary:'#a68b4b',slogan:'旅行，是一场与自己的对话',footer:'感谢阅读，欢迎分享与关注。我们下期再见。',footerEnabled:true}; }

function saveBrandProfile() {
  const p = {name:document.getElementById('brandName').value.trim()||'ITO',color:document.getElementById('brandColor').value,secondary:document.getElementById('brandSecondary').value,slogan:document.getElementById('brandSlogan').value.trim(),footer:document.getElementById('brandFooter').value.trim(),footerEnabled:document.getElementById('brandFooterToggle').checked};
  try { localStorage.setItem(BRAND_STORAGE_KEY,JSON.stringify(p)); showToast('品牌档案已保存','success'); const s=document.getElementById('brandStatus'); s.textContent='✓ 已保存'; s.style.color='#22c55e'; setTimeout(()=>{s.textContent='';},3000); updatePreview(); } catch(e) { showToast('保存失败：'+e.message,'error'); }
}

function populateBrandForm() { const p=loadBrandProfile(); document.getElementById('brandName').value=p.name; document.getElementById('brandColor').value=p.color; document.getElementById('brandColorValue').textContent=p.color; document.getElementById('brandSecondary').value=p.secondary; document.getElementById('brandSecondaryValue').textContent=p.secondary; document.getElementById('brandSlogan').value=p.slogan; document.getElementById('brandFooter').value=p.footer; document.getElementById('brandFooterToggle').checked=p.footerEnabled; }

function bindBrandForm() {
  document.getElementById('brandSaveBtn').addEventListener('click',saveBrandProfile);
  document.getElementById('brandColor').addEventListener('input',(e)=>{document.getElementById('brandColorValue').textContent=e.target.value;});
  document.getElementById('brandSecondary').addEventListener('input',(e)=>{document.getElementById('brandSecondaryValue').textContent=e.target.value;});
}

function appendBrandFooter(html) { const p=loadBrandProfile(); if (!p.footerEnabled) return html; const f=`<hr style="border:none;height:1px;background:#e8e8e8;margin:2em 0"><div style="text-align:center;padding:1.5em 0"><div style="font-size:13px;font-weight:700;color:${p.color};letter-spacing:2px;margin-bottom:8px">${p.name}</div><div style="font-size:11px;color:#a3a3a3;line-height:1.6">${p.footer}</div></div>`; const e=html.lastIndexOf('</div>'); return e>-1?html.substring(0,e)+f+html.substring(e):html+f; }

function bindThemeFilter() { const items=document.querySelectorAll('#themeFilter .theme-filter-item'); if (!items.length) return; items.forEach(item=>{item.addEventListener('click',()=>{items.forEach(i=>i.classList.remove('active')); item.classList.add('active'); renderThemes(item.dataset.series);});}); }

const DRAFT_INDEX_KEY='ito-draft-index',DRAFT_CURRENT_KEY='ito-draft-current',DRAFT_CONTENT_PREFIX='ito-draft-',SETTINGS_KEY='ito-settings';
let currentDraftId=null;
function gDI() { try { const d=localStorage.getItem(DRAFT_INDEX_KEY); return d?JSON.parse(d):[]; } catch(e) { return []; } }
function sDI(i) { try { localStorage.setItem(DRAFT_INDEX_KEY,JSON.stringify(i)); } catch(e) {} }
function genDID() { return Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
function gDT(c) { const m=c.match(/^#\s+(.+)/m); return m?m[1].trim().slice(0,30):'未命名草稿'; }
function sDC(id,c) { try { localStorage.setItem(DRAFT_CONTENT_PREFIX+id,c); } catch(e) { showToast('存储空间不足','error'); } }
function lDC(id) { try { return localStorage.getItem(DRAFT_CONTENT_PREFIX+id)||''; } catch(e) { return ''; } }
function dDC(id) { try { localStorage.removeItem(DRAFT_CONTENT_PREFIX+id); } catch(e) {} }

function saveSettings() { try { localStorage.setItem(SETTINGS_KEY,JSON.stringify({fontSize:currentState.fontSize,lineHeight:currentState.lineHeight,paragraphSpace:currentState.paragraphSpace,padding:currentState.padding,textIndent:currentState.textIndent,themeId:currentState.theme.id})); } catch(e) {} }

function loadSettings() { try { const d=localStorage.getItem(SETTINGS_KEY); if (!d) return; const s=JSON.parse(d); if (s.fontSize) currentState.fontSize=s.fontSize; if (s.lineHeight) currentState.lineHeight=s.lineHeight; if (s.paragraphSpace) currentState.paragraphSpace=s.paragraphSpace; if (s.padding) currentState.padding=s.padding; if (s.textIndent!==undefined) currentState.textIndent=s.textIndent==='0'?'0':'2em'; if (s.themeId) { const t=THEMES.find(x=>x.id===s.themeId); if (t) currentState.theme=t; } } catch(e) {} }

function refreshDraftList() { const sel=document.getElementById('draftSelect'); if (!sel) return; const idx=gDI(); sel.innerHTML=idx.length>0?idx.map(d=>`<option value="${d.id}" ${d.id===currentDraftId?'selected':''}>${d.title} (${d.updatedAt})</option>`).join(''):'<option value="">— 无草稿 —</option>'; }

function switchDraft(id) { if (id===currentDraftId) return; saveCurrentDraft(); currentDraftId=id; editor.value=lDC(id); updatePreview(); refreshDraftList(); try { localStorage.setItem(DRAFT_CURRENT_KEY,id); } catch(e) {} }

function saveCurrentDraft() { if (!currentDraftId) return; sDC(currentDraftId,editor.value); const idx=gDI(); const e=idx.find(d=>d.id===currentDraftId); if (e) { e.title=gDT(editor.value); e.updatedAt=new Date().toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}); sDI(idx); refreshDraftList(); } }

function newDraft() { const id=genDID(); currentDraftId=id; editor.value=''; updatePreview(); const idx=gDI(); idx.unshift({id,title:'未命名草稿',updatedAt:new Date().toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})}); sDI(idx); sDC(id,''); refreshDraftList(); try { localStorage.setItem(DRAFT_CURRENT_KEY,id); } catch(e) {} editor.focus(); }

function deleteCurrentDraft() { if (!currentDraftId) return; const idx=gDI(); if (idx.length<=1) { showToast('至少保留一个草稿','error'); return; } dDC(currentDraftId); const n=idx.filter(d=>d.id!==currentDraftId); sDI(n); currentDraftId=n[0].id; editor.value=lDC(currentDraftId); updatePreview(); refreshDraftList(); try { localStorage.setItem(DRAFT_CURRENT_KEY,currentDraftId); } catch(e) {} showToast('草稿已删除','success'); }

function bindDraftManager() { const sel=document.getElementById('draftSelect'),nb=document.getElementById('draftNewBtn'),sb=document.getElementById('draftSaveBtn'),db=document.getElementById('draftDeleteBtn'); if (sel) sel.addEventListener('change',(e)=>{if(e.target.value)switchDraft(e.target.value);}); if (nb) nb.addEventListener('click',newDraft); if (sb) sb.addEventListener('click',()=>{saveCurrentDraft();showToast('草稿已保存','success');}); if (db) db.addEventListener('click',deleteCurrentDraft); let timer; editor.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(()=>{saveCurrentDraft();saveSettings();},2000);}); }

function initDraftSystem() { const sid=localStorage.getItem(DRAFT_CURRENT_KEY); const idx=gDI(); if (idx.length>0&&sid&&idx.find(d=>d.id===sid)) { currentDraftId=sid; editor.value=lDC(sid); } else if (idx.length>0) { currentDraftId=idx[0].id; editor.value=lDC(currentDraftId); } else { const id=genDID(); currentDraftId=id; idx.push({id,title:gDT(sampleMarkdown),updatedAt:new Date().toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})}); sDI(idx); sDC(id,sampleMarkdown); try { localStorage.setItem(DRAFT_CURRENT_KEY,id); } catch(e) {} } refreshDraftList(); }

function diagnoseArticle(text) {
  if (!text.trim()) return [];
  const issues=[];
  if (!text.match(/^#\s+.+/m)) issues.push({level:'error',msg:'缺少一级标题（H1），文章需要有主标题'});
  if (!text.match(/^##\s+.+/m)) issues.push({level:'warn',msg:'缺少二级标题（H2），建议用 H2 组织内容结构'});
  const lp=text.split(/\n\n+/).filter(p=>p.trim().length>300);
  if (lp.length>0) issues.push({level:'warn',msg:`${lp.length} 个段落超过 300 字，建议拆分`});
  const imgs=text.match(/!\[([^\]]*)\]/g);
  if (imgs) { const ma=imgs.filter(i=>/!\[\s*\]/.test(i)); if(ma.length>0) issues.push({level:'warn',msg:`${ma.length} 张图片缺少 Alt 文本`}); }
  const wc=text.replace(/#{1,6}\s+/g,'').replace(/[`*_{}\[\]()>#+\-\.!|]/g,'').length;
  if (wc<100) issues.push({level:'warn',msg:`内容较短（约 ${wc} 字）`});
  else if (wc>3000) issues.push({level:'info',msg:`内容较长（约 ${wc} 字），注意阅读耐心`});
  const brand=loadBrandProfile();
  if (!brand.name||brand.name==='ITO') issues.push({level:'info',msg:'品牌档案已使用默认配置，建议自定义'});
  if (!text.match(/::[\w-]+/)) issues.push({level:'info',msg:'未使用排版模块，试试「模块」面板'});
  const bc=(text.match(/\*\*/g)||[]).length/2;
  if (bc===0&&wc>200) issues.push({level:'info',msg:'全文未使用加粗，建议强调重点'});
  return issues;
}

function showDiagnosis() {
  const text=editor.value;
  if (!text.trim()) { showToast('请先输入内容再诊断','error'); return; }
  const issues=diagnoseArticle(text);
  if (issues.length===0) { showToast('✅ 文章质量优秀，无需优化！','success'); return; }
  const errors=issues.filter(i=>i.level==='error').length;
  const warns=issues.filter(i=>i.level==='warn').length;
  const overall=errors>0?'需修复':warns>0?'建议优化':'良好';
  const oc=errors>0?'#ef4444':warns>0?'#f59e0b':'#22c55e';
  const ll={error:'❌',warn:'⚠️',info:'💡'};
  let diagHtml=`<div class="diagnosis-card" style="border-left:4px solid ${oc};margin:0 15px 15px;padding:12px 16px;background:rgba(255,255,255,0.95);border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.08);font-size:13px;"><div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><span style="background:${oc};color:#fff;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600">${overall}</span><span style="color:#525252">发现 ${issues.length} 项建议</span></div><ul style="list-style:none;padding:0;margin:0">`;
  issues.forEach(i=>{diagHtml+=`<li style="padding:4px 0;color:${i.level==='error'?'#ef4444':i.level==='warn'?'#f59e0b':'#525252'}">${ll[i.level]} ${i.msg}</li>`;});
  diagHtml+=`</ul></div>`;
  const pc=document.getElementById('preview');
  const old=pc.parentElement.querySelector('.diagnosis-card');
  if (old) old.remove();
  const d=document.createElement('div');
  d.innerHTML=diagHtml;
  pc.parentElement.insertBefore(d.firstElementChild,pc);
  setTimeout(()=>{const c=document.querySelector('.diagnosis-card');if(c)c.remove();},15000);
}
async function copyToClipboard() {
  const text = editor.value;
  if (!text.trim()) {
    showToast('请先输入内容', 'error');
    return;
  }

  try {
    const html = getInlineStylesHtml(text);
    // 追加品牌栏
    const finalHtml = appendBrandFooter(html);

    // 使用 clipboard API 复制富文本
    const blob = new Blob([finalHtml], { type: 'text/html' });
    const clipboardItem = new ClipboardItem({
      'text/html': blob,
      'text/plain': new Blob([text], { type: 'text/plain' }),
    });

    await navigator.clipboard.write([clipboardItem]);
    showToast('已复制到剪贴板，可直接粘贴到微信公众号', 'success');
  } catch (err) {
    // 降级方案：复制纯文本
    try {
      await navigator.clipboard.writeText(text);
      showToast('已复制纯文本（样式已去除），请手动粘贴', 'success');
    } catch (e) {
      showToast('复制失败，请尝试手动复制', 'error');
    }
  }
}

copyBtn.addEventListener('click', copyToClipboard);

// 下载 HTML
const downloadBtn = document.getElementById('downloadBtn');
if (downloadBtn) {
  downloadBtn.addEventListener('click', downloadHtml);
}

function downloadHtml() {
  const text = editor.value;
  if (!text.trim()) {
    showToast('请先输入内容', 'error');
    return;
  }

  const html = getInlineStylesHtml(text);
  const finalHtml = appendBrandFooter(html);

  // 生成完整 HTML 文档
  const fullDoc = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ITO 文章排版</title>
  <style>
    body { margin: 0; padding: 20px; background: #f5f5f5; display: flex; justify-content: center; }
    .article-wrapper { max-width: 640px; width: 100%; background: #fff; padding: 20px; }
  </style>
</head>
<body><div class="article-wrapper">${finalHtml}</div></body>
</html>`;

  const blob = new Blob([fullDoc], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const now = new Date();
  const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  a.download = `ITO-排版-${dateStr}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('HTML 文件已下载', 'success');
}

// ========================================
// AI 生成功能
// ========================================
const AI_API_URL = 'http://localhost:8767/api/generate';
const aiGenBtn = document.getElementById('aiGenBtn');
const aiModalOverlay = document.getElementById('aiModalOverlay');
const aiModalClose = document.getElementById('aiModalClose');
const aiModalCancel = document.getElementById('aiModalCancel');
const aiModelSelect = document.getElementById('aiModelSelect');
const aiModeBtns = document.querySelectorAll('.ai-mode-btn');
const aiContentInput = document.getElementById('aiContentInput');
const aiContentLabel = document.getElementById('aiContentLabel');
const aiModeHint = document.getElementById('aiModeHint');
const aiModalGenerate = document.getElementById('aiModalGenerate');
const aiModalLoading = document.getElementById('aiModalLoading');

let currentAiMode = 'generate';

// 打开弹框
if (aiGenBtn) {
  aiGenBtn.addEventListener('click', () => {
    aiModalOverlay.classList.add('active');
    // 如果有选中文本，自动填入
    const selected = editor.value.substring(editor.selectionStart, editor.selectionEnd);
    if (selected.trim()) {
      aiContentInput.value = selected.trim();
    }
    aiContentInput.focus();
  });
}

// 关闭弹框
function closeAiModal() {
  aiModalOverlay.classList.remove('active');
  aiModalLoading.style.display = 'none';
  aiModalGenerate.disabled = false;
  aiModalGenerate.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.4 7.2L21 11l-6.6 1.8L12 20l-2.4-7.2L3 11l6.6-1.8z"></path></svg> 开始生成`;
}

if (aiModalClose) aiModalClose.addEventListener('click', closeAiModal);
if (aiModalCancel) aiModalCancel.addEventListener('click', closeAiModal);
aiModalOverlay.addEventListener('click', (e) => {
  if (e.target === aiModalOverlay) closeAiModal();
});

// 模式切换
aiModeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    aiModeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentAiMode = btn.dataset.mode;

    if (currentAiMode === 'generate') {
      aiContentLabel.textContent = '输入主题';
      aiContentInput.placeholder = '例如：GINKGO4 行李箱 2026 春夏新品推文...';
      aiModeHint.innerHTML = '<span>💡 输入一个主题，AI 将自动生成完整的 ITO 风格推文</span>';
    } else {
      aiContentLabel.textContent = '粘贴文案';
      aiContentInput.placeholder = '粘贴需要改写润色的文案...';
      aiModeHint.innerHTML = '<span>✏️ 粘贴现有文案，AI 将润色为 ITO 风格的 Markdown 排版内容</span>';
    }
  });
});

// 键盘快捷键：Ctrl+Enter 在弹框中触发生成
aiContentInput.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    doAiGenerate();
  }
});

// 开始生成
aiModalGenerate.addEventListener('click', doAiGenerate);

async function doAiGenerate() {
  const content = aiContentInput.value.trim();
  if (!content) {
    showToast('请先输入主题或文案', 'error');
    return;
  }

  const model = aiModelSelect.value;

  // 切换加载状态
  aiModalGenerate.disabled = true;
  aiModalGenerate.innerHTML = '<span>生成中...</span>';
  aiModalLoading.style.display = 'flex';

  try {
    const response = await fetch(AI_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: model,
        mode: currentAiMode,
        content: content
      })
    });

    const result = await response.json();

    if (result.success && result.content) {
      // 将生成的 Markdown 填入编辑器
      editor.value = result.content;
      updatePreview();
      closeAiModal();
      showToast('✅ 文章已生成，预览已更新', 'success');
    } else {
      let errMsg = result.error || '生成失败，请重试';
      if (result.model) {
        errMsg += `（${result.model}）`;
      }
      showToast(errMsg, 'error');
      aiModalLoading.style.display = 'none';
      aiModalGenerate.disabled = false;
      aiModalGenerate.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.4 7.2L21 11l-6.6 1.8L12 20l-2.4-7.2L3 11l6.6-1.8z"></path></svg> 开始生成`;
    }
  } catch (err) {
    let msg = '连接后端失败';
    if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
      msg += '，请确认后端已启动（node server.js）';
    } else {
      msg += `：${err.message}`;
    }
    showToast(msg, 'error');
    aiModalLoading.style.display = 'none';
    aiModalGenerate.disabled = false;
    aiModalGenerate.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.4 7.2L21 11l-6.6 1.8L12 20l-2.4-7.2L3 11l6.6-1.8z"></path></svg> 开始生成`;
  }
}

// ========================================
// API Key 配置功能
// ========================================
const aiConfigGear = document.getElementById('aiConfigGear');
const aiApiConfig = document.getElementById('aiApiConfig');
const aiApiKeyInputs = document.querySelectorAll('.ai-api-key-input');
const aiApiKeyStatuses = document.querySelectorAll('.ai-api-key-status');
const aiApiConfigSave = document.getElementById('aiApiConfigSave');
const aiApiConfigMsg = document.getElementById('aiApiConfigMsg');

// 齿轮按钮 — 展开/收起配置面板
if (aiConfigGear) {
  aiConfigGear.addEventListener('click', (e) => {
    e.stopPropagation();
    const isHidden = aiApiConfig.style.display === 'none';
    aiApiConfig.style.display = isHidden ? 'block' : 'none';
    if (isHidden) loadApiKeyStatus();
  });
}

// 加载当前 Key 配置状态
async function loadApiKeyStatus() {
  try {
    const resp = await fetch('http://localhost:8767/api/config');
    const data = await resp.json();
    if (data.success && data.status) {
      aiApiKeyStatuses.forEach(el => {
        const model = el.dataset.model;
        const info = data.status[model];
        if (info && info.configured) {
          el.textContent = '✅ 已配置';
          el.className = 'ai-api-key-status configured';
          // 给对应输入框占位符显示掩码
          const input = document.querySelector(`.ai-api-key-input[data-model="${model}"]`);
          if (input) {
            input.placeholder = info.keyMasked;
            input.classList.add('configured');
          }
        } else {
          el.textContent = '❌ 未配置';
          el.className = 'ai-api-key-status unconfigured';
        }
      });
    }
  } catch (e) {
    aiApiKeyStatuses.forEach(el => {
      el.textContent = '⚠️ 后端未启动';
      el.className = 'ai-api-key-status error';
    });
  }
}

// 保存 API Key
if (aiApiConfigSave) {
  aiApiConfigSave.addEventListener('click', async () => {
    const apiKeys = {};
    let hasAny = false;
    aiApiKeyInputs.forEach(input => {
      const val = input.value.trim();
      if (val) {
        apiKeys[input.dataset.model] = val;
        hasAny = true;
      }
    });

    if (!hasAny) {
      aiApiConfigMsg.textContent = '请至少输入一个 API Key';
      aiApiConfigMsg.className = 'ai-api-config-msg error';
      return;
    }

    aiApiConfigSave.disabled = true;
    aiApiConfigSave.textContent = '保存中...';

    try {
      const resp = await fetch('http://localhost:8767/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKeys })
      });
      const data = await resp.json();
      if (data.success) {
        aiApiConfigMsg.textContent = '✅ Key 已保存，立即生效';
        aiApiConfigMsg.className = 'ai-api-config-msg success';
        // 清空输入框并更新状态
        aiApiKeyInputs.forEach(input => {
          if (input.value.trim()) {
            input.value = '';
            input.placeholder = '已保存';
            input.classList.add('configured');
          }
        });
        // 重新加载状态
        setTimeout(loadApiKeyStatus, 500);
      } else {
        aiApiConfigMsg.textContent = '❌ ' + (data.error || '保存失败');
        aiApiConfigMsg.className = 'ai-api-config-msg error';
      }
    } catch (e) {
      aiApiConfigMsg.textContent = '❌ 连接后端失败，请确认 server.js 已启动';
      aiApiConfigMsg.className = 'ai-api-config-msg error';
    }

    aiApiConfigSave.disabled = false;
    aiApiConfigSave.textContent = '💾 保存 Key';
    setTimeout(() => { aiApiConfigMsg.textContent = ''; }, 4000);
  });
}

// AI 弹框打开时自动加载 Key 状态
if (aiGenBtn) {
  const originalClick = aiGenBtn.click;
  aiGenBtn.addEventListener('click', () => {
    // 延迟加载，等弹框渲染完成
    setTimeout(loadApiKeyStatus, 300);
  });
}

// 格式诊断按钮绑定
const diagnoseBtn = document.getElementById('diagnoseBtn');
if (diagnoseBtn) diagnoseBtn.addEventListener('click', showDiagnosis);

// ========================================
// Toast 提示
// ========================================
function showToast(message, type = 'success') {
  const toastEl = document.getElementById('toast');
  toastEl.querySelector('.toast-message').textContent = message;
  toastEl.className = `toast ${type} show`;

  setTimeout(() => {
    toastEl.classList.remove('show');
  }, 3000);
}

// ========================================
// 编辑器事件
// ========================================
editor.addEventListener('input', updatePreview);
editor.addEventListener('scroll', () => {
  // 可选：同步滚动预览
});

// ========================================
// 示例内容
// ========================================
const sampleMarkdown = `# 【ITO 2026 春夏新品首发】

旅行，是一场与自己的对话。

ITO 空气感双肩包二代，延续经典「空气感」设计理念，将轻盈进行到底。

---

## 产品亮点

**极致轻盈**
整机重量仅 680g，比上一代减轻 15%，让你感受如若无物的背负体验。

**科学收纳**
三层分区设计，笔记本、平板、随身小物各有归处：

- 主仓：可容纳 15.6 寸笔记本
- 前袋：票据、卡片触手可及
- 侧袋：雨伞、水杯稳稳收纳

**精选面料**
> 采用防泼水面料，无惧细雨侵袭。内置加厚肩带，长时间背负依然舒适。

## 色彩选择

| 型号 | 颜色 | 上市时间 |
|------|------|----------|
| 空气感双肩包二代 | 气泡粉 / 波子绿 / 苏打橙 | 2026春季 |
| PORCINI 包袋 | 经典黑 / 燕麦白 | 现已上市 |
| GINKGO 4 行李箱 | 晶体绿 / 液态紫 | 2026夏季 |

---

\`\`\`
产品参数
品牌：ITO
型号：Air-Series 2
重量：680g
尺寸：42×30×15cm
材质：聚酯纤维
\`\`\`

了解更多，请点击 [ITO 官方网站](https://ito.com) 或关注我们的微信公众号。

![ITO 产品图](https://example.com/product.jpg)`;

// ========================================
// 初始化
// ========================================
function init() {
  // 加载持久化设置
  loadSettings();

  // 初始化草稿系统
  initDraftSystem();

  renderThemes();
  bindSettings();
  bindQuickActions();
  bindSettingsTabs();
  renderModules();
  bindModuleFilter();
  bindThemeFilter();
  populateBrandForm();
  bindBrandForm();
  bindDraftManager();
  updatePreview();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);

// 键盘快捷键
document.addEventListener('keydown', (e) => {
  // Ctrl/Cmd + S: 保存草稿
  if ((e.ctrlKey || e.metaKey) && e.key === 's') {
    e.preventDefault();
    saveCurrentDraft();
    showToast('草稿已保存', 'success');
  }

  // Ctrl/Cmd + Shift + C: 一键复制
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
    e.preventDefault();
    copyToClipboard();
  }

  // Ctrl/Cmd + Shift + D: 格式诊断
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
    e.preventDefault();
    showDiagnosis();
  }
});
