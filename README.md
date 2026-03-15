# 减重计划 · 月历

基于 Node.js + React 的全栈减重计划 Web 应用，月视图类似苹果日历，在每周六显示当周目标体重。

## 技术栈

- **Node.js** + **Express** 后端
- **React 18** + **Vite 6** 前端
- **npm** 包管理

## 功能

- **减重计划表单**：输入当前体重(kg)、减重目标(kg)、周期(周)，点击「保存计划」
- **月历视图**：苹果日历风格的月维度展示，支持上一月/下一月切换
- **每周六目标体重**：根据计划自动计算并显示在对应周六格子里（线性递减）
- **每日体重记录**：保存计划后，点击任意日期可记录当天体重，记录以绿色显示在日期格内

## 数据存储

数据持久化通过**存储抽象层**实现，与具体存储方式解耦：

- **当前实现**：本地文件（`data/plan.json`、`data/records.json`）
- **扩展**：在 `server/storage/` 中实现 `createDatabaseStorage()`，并在 `server/storage/index.js` 中通过 `STORAGE_TYPE=database` 切换即可接入数据库

## 使用

```bash
# 安装依赖
npm install

# 开发（同时启动 API 服务 + 前端）
npm run dev

# 构建前端
npm run build

# 生产运行（需先 build）
npm run start
```

开发时在浏览器打开 http://localhost:5173，API 服务运行在 http://localhost:3001。
