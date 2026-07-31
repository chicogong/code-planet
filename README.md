# Code Planet（编程星球）

[code.aimake.cc](https://code.aimake.cc) 是 Aimake 的积木编程实验工具。孩子可以组合动作、外观、声音、等待与重复积木，在本地舞台上运行一个小程序。

## 当前能力与边界

- 基于 Blockly 的积木编辑器和本地预览舞台。
- 支持移动、旋转、边缘反弹、说话、简单音效、等待、重置与重复。
- 工作区保存在 URL Hash 中，可复制链接分享；链接会包含积木内容，产品不提供云端作品库。
- 可从 Aimake Hub 读取已有角色素材；Hub 不可用时仍可使用默认火箭。
- 当前是功能原型，不包含课程体系、条件判断、变量、作品审核或学习进度评估。

## 运行安全

每次运行由独立 `RunController` 标识。停止后，旧异步步骤不能结束或覆盖后来启动的新程序。Hub 客户端只接受精确来源与对应 iframe 的消息，并设置 3 秒超时。

## 本地开发与验证

```bash
npm install
npm run dev
npm run lint
npm test
npm run build
```

## 技术栈

Next.js 16 · React 19 · Blockly 13 · Tailwind CSS 4
