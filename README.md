# ITO 微信公众号排版助手

一款专为 ITO 品牌打造的微信公众号 Markdown 排版工具，支持可视化编辑、AI 智能生成与改写、多主题切换、品牌档案管理等功能。

## 功能特性

- **Markdown 编辑**：实时预览，所见即所得
- **AI 智能生成**：支持 Gemini、DeepSeek、Kimi、ChatGPT 四款 AI 模型，可主题生成或文案改写
- **品牌档案**：自定义公众号名称、VI 色值、Slogan、文末品牌栏
- **主题系统**：16 套排版主题，覆盖 Minimal / Focus / Elegant / Bold 四大系列
- **草稿管理**：多草稿切换，自动保存
- **格式诊断**：排版规范检查（Ctrl+Shift+D）
- **下载 HTML**：一键导出完整 HTML 文件

## 快速开始

### 1. 启动 AI 后端（可选）

```bash
node server.js
```

### 2. 打开页面

直接双击 `index.html` 在浏览器中打开即可使用。

### 3. 配置 API Key（使用 AI 功能时）

编辑 `config.json` 填入对应模型的 API Key：

```json
{
  "apiKeys": {
    "gemini": "你的 Gemini Key",
    "deepseek": "你的 DeepSeek Key",
    "kimi": "你的 Kimi Key",
    "chatanywhere": "你的 ChatAnywhere Key"
  }
}
```

也可以在页面内点击「AI 生成」→ ⚙ 齿轮按钮，在 UI 中直接配置。

## 技术栈

- 纯前端：HTML + CSS + JavaScript
- 排版渲染：marked.js
- AI 后端：Node.js（零依赖，原生 http 模块）
- 支持模型：Gemini 2.0 Flash、DeepSeek-V3、Kimi、ChatGPT (via ChatAnywhere)
