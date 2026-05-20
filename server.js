/**
 * ITO 排版助手 - AI 生成后端
 * 端口 8767，零依赖（纯 Node.js http 模块）
 * 支持：Gemini / DeepSeek / Kimi / ChatGPT (via ChatAnywhere)
 *
 * 启动方式：node server.js
 * 测试方式：http://localhost:8767/
 */

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

// 加载配置
let config;
try {
  config = JSON.parse(fs.readFileSync(path.join(__dirname, 'config.json'), 'utf-8'));
} catch (e) {
  console.error('无法加载 config.json，请确保文件存在且格式正确');
  process.exit(1);
}

const PORT = config.port || 8767;

// ========================================
// 系统提示词 - ITO 品牌风格
// ========================================
const SYSTEM_PROMPT = `你是一个专业的微信公众号排版助手，属于 ITO 品牌。

## 你的角色
为 ITO 品牌撰写微信公众号推文，风格应体现 ITO 的品牌调性：极简、精致、高级感、有呼吸感。

## 写作规范
- 使用 Markdown 格式，符合微信公众号排版要求
- 一级标题（#）作为文章主标题
- 二级标题（##）组织内容结构
- 适当使用加粗（**）突出重点
- 引用（>）用于金句或用户评价
- 列表（-）用于产品特点或步骤说明
- 分隔线（---）用于段落过渡
- 如涉及产品参数，使用表格
- 语言风格：中文，简洁有质感，避免过度营销感
- 段落简短，每段不超过 3-4 行
- 适当留白，营造呼吸感

## 文章结构
1. 主标题：# 标题
2. 开篇引言（1-2 句引人入胜）
3. 正文段落（用 ## 分节）
4. 结尾（自然的收尾，引导关注）

请严格按照以上规范输出 Markdown 内容。`;

// ========================================
// 请求处理
// ========================================
function handleRequest(req, res) {
  // CORS 头
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // 健康检查
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      server: 'ITO 排版助手 AI 后端',
      models: ['gemini', 'deepseek', 'kimi', 'chatanywhere'],
      usage: 'POST /api/generate  { model, mode, content }',
      config: '请编辑 config.json 填入 API Key'
    }));
    return;
  }

  // AI 生成接口
  if (req.method === 'POST' && req.url === '/api/generate') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const { model, mode, content } = data;

        if (!model || !content) {
          respond(res, 400, { error: '缺少必要参数：model, content' });
          return;
        }

        const modelConfig = config.models[model];
        const apiKey = config.apiKeys[model];

        if (!modelConfig) {
          respond(res, 400, { error: `不支持的模型：${model}，可选：${Object.keys(config.models).join(', ')}` });
          return;
        }

        if (!apiKey || apiKey.startsWith('YOUR_')) {
          respond(res, 400, {
            error: `请先在 config.json 中配置 ${model} 的 API Key`,
            model: modelConfig.name
          });
          return;
        }

        // 构建用户消息
        let userMessage;
        if (mode === 'rewrite') {
          userMessage = `请改写并润色以下文案，输出为排版好的微信公众号 Markdown 内容：\n\n${content}`;
        } else {
          userMessage = `请撰写一篇关于以下主题的微信公众号推文，输出为 Markdown 格式：\n\n${content}`;
        }

        // 调用对应 AI 的 API
        callAI(model, apiKey, modelConfig.endpoint, userMessage)
          .then(result => {
            respond(res, 200, { success: true, content: result });
          })
          .catch(err => {
            console.error(`[${model}] API 调用失败:`, err.message);
            respond(res, 500, { error: `AI 生成失败：${err.message}` });
          });

      } catch (e) {
        respond(res, 400, { error: '请求格式错误，需要有效的 JSON' });
      }
    });
    return;
  }

  // API Key 配置查询（GET）- 返回哪些 Key 已配置（掩码显示）
  if (req.method === 'GET' && req.url === '/api/config') {
    const status = {};
    Object.keys(config.models).forEach(key => {
      const hasKey = config.apiKeys[key] && !config.apiKeys[key].startsWith('YOUR_');
      status[key] = {
        name: config.models[key].name,
        configured: hasKey,
        keyMasked: hasKey
          ? config.apiKeys[key].substring(0, 4) + '****' + config.apiKeys[key].slice(-4)
          : ''
      };
    });
    respond(res, 200, { success: true, status });
    return;
  }

  // API Key 配置保存（POST）- 更新 config.json
  if (req.method === 'POST' && req.url === '/api/config') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        if (!data.apiKeys || typeof data.apiKeys !== 'object') {
          respond(res, 400, { error: '缺少 apiKeys 字段或格式错误' });
          return;
        }
        // 更新内存中的 Key
        let changed = false;
        Object.keys(data.apiKeys).forEach(key => {
          if (config.models[key]) {
            config.apiKeys[key] = data.apiKeys[key].trim();
            changed = true;
          }
        });
        if (!changed) {
          respond(res, 400, { error: '没有有效的 Key 需要更新' });
          return;
        }
        // 写回配置文件
        fs.writeFileSync(
          path.join(__dirname, 'config.json'),
          JSON.stringify(config, null, 2),
          'utf-8'
        );
        respond(res, 200, { success: true, message: 'API Key 已保存，无需重启后端' });
      } catch (e) {
        respond(res, 500, { error: `保存配置失败: ${e.message}` });
      }
    });
    return;
  }

  // 404
  respond(res, 404, { error: 'Not Found' });
}

function respond(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

// ========================================
// AI API 调用
// ========================================
function callAI(model, apiKey, endpoint, userMessage) {
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'user', content: userMessage }
  ];

  if (model === 'gemini') {
    return callGemini(apiKey, endpoint, messages);
  } else {
    return callOpenAICompatible(apiKey, endpoint, messages, model);
  }
}

// Gemini API (格式不同)
function callGemini(apiKey, endpoint, messages) {
  const userContent = messages.find(m => m.role === 'user')?.content || '';
  const systemContent = messages.find(m => m.role === 'system')?.content || '';

  const body = JSON.stringify({
    contents: [{
      parts: [{ text: `${systemContent}\n\n${userContent}` }]
    }],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 4096,
      topP: 0.9
    }
  });

  return new Promise((resolve, reject) => {
    const url = new URL(endpoint);
    url.searchParams.set('key', apiKey);

    const options = {
      hostname: url.hostname,
      path: url.pathname + url.search,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body)
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          const text = parsed?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            resolve(text.trim());
          } else {
            reject(new Error(parsed?.error?.message || 'Gemini 返回格式异常'));
          }
        } catch (e) {
          reject(new Error(`解析 Gemini 响应失败: ${e.message}`));
        }
      });
    });

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

// OpenAI 兼容 API (DeepSeek, Kimi, ChatAnywhere)
function callOpenAICompatible(apiKey, endpoint, messages) {
  const body = JSON.stringify({
    model: getOpenAIModelName(endpoint),
    messages: messages,
    temperature: 0.7,
    max_tokens: 4096,
    stream: false
  });

  return new Promise((resolve, reject) => {
    const url = new URL(endpoint);

    const options = {
      hostname: url.hostname,
      path: url.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'Content-Length': Buffer.byteLength(body)
      }
    };

    const transport = endpoint.startsWith('https') ? https : http;

    const req = transport.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          const text = parsed?.choices?.[0]?.message?.content;
          if (text) {
            resolve(text.trim());
          } else {
            reject(new Error(parsed?.error?.message || 'API 返回格式异常'));
          }
        } catch (e) {
          reject(new Error(`解析响应失败: ${e.message}`));
        }
      });
    });

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

// 根据 endpoint 提取模型名称
function getOpenAIModelName(endpoint) {
  if (endpoint.includes('deepseek')) return 'deepseek-chat';
  if (endpoint.includes('moonshot')) return 'moonshot-v1-8k';
  return 'gpt-4o-mini'; // ChatAnywhere 默认
}

// ========================================
// 启动服务器
// ========================================
const server = http.createServer(handleRequest);

server.listen(PORT, '0.0.0.0', () => {
  console.log('========================================');
  console.log('  ITO 排版助手 - AI 后端已启动');
  console.log(`  端口: ${PORT}`);
  console.log('  可用模型:');
  Object.entries(config.models).forEach(([key, m]) => {
    const hasKey = config.apiKeys[key] && !config.apiKeys[key].startsWith('YOUR_');
    console.log(`    ${hasKey ? '✅' : '❌'} ${m.name} (${key})${hasKey ? '' : ' - 未配置 Key'}`);
  });
  console.log('========================================');
  console.log(`  测试: http://localhost:${PORT}`);
  console.log(`  POST: http://localhost:${PORT}/api/generate`);
  console.log('========================================');
});
