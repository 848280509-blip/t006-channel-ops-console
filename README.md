# OrbitOps 运营控制台

这是用于 T006 GSB 评测的 Web 前端种子仓库。项目模拟一个已有的 React + TypeScript 运营后台，包含首页仪表盘、用户管理、订单管理、共享布局、路由、导航、组件、类型定义和本地 mock 数据服务。

注意：本仓库刻意没有实现“渠道转化分析”页面，也没有 `/analytics/channels` 路由。该功能应由被评测模型根据 T006 Prompt 从 0 到 1 实现。

## 技术栈

- React 18
- TypeScript
- Vite
- React Router
- lucide-react
- 普通 CSS + CSS 变量

## 本地运行

```bash
npm install
npm run dev
```

## 验证命令

```bash
npm run check
npm run test
npm run build
```

## 评测用途

T006 要求模型新增一个 Web 前端功能，任务类型是 `0-1代码生成`，业务领域是 `Web前端`，修改范围是 `跨模块多文件`。这个仓库已经具备足够的既有结构，模型需要自然修改路由、侧边栏、页面、组件、服务和类型定义才能完成任务。
