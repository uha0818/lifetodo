# LifeTodo 交付说明

## 项目位置
`/workspace/life-todo/`

## 已完成内容

### 阶段 1：核心 MVP ✅
- 八大分类：主业、副业、孩子、个人、旅游、家务、父母、其他
- 锁屏页：首次设置密码 / 验证密码
- 主页：今日待办概览 + 分类卡片网格
- 分类详情：待办列表、筛选（全部/待办/已完成）、新建/编辑/删除
- IndexedDB 本地数据存储
- 密码保护：SHA-256 + 随机 salt，5 次错误锁定 30 秒

### 阶段 2：PWA + 备份 + 统计 ✅
- manifest.json + Service Worker 离线缓存
- iOS meta 标签 + apple-touch-icon
- 统计页：总完成率、各分类进度条
- 设置页：修改密码、导出备份、导入备份、关于
- PWA 图标（192/512/apple-touch-icon）
- README 部署说明

## 关键文件

| 文件 | 说明 |
|------|------|
| `index.html` | 主页面 |
| `manifest.json` | PWA 清单 |
| `sw.js` | Service Worker |
| `styles/main.css` | iOS 风格样式 |
| `js/utils.js` | 工具函数 |
| `js/categories.js` | 八大分类定义 |
| `js/db.js` | IndexedDB 数据层 |
| `js/auth.js` | 密码认证 |
| `js/views.js` | 视图渲染 |
| `js/app.js` | 应用入口 |
| `icons/` | PWA 图标 |
| `README.md` | 使用说明 |

## 本地测试

```bash
cd /workspace/life-todo
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

## 部署到 iPhone

必须通过 HTTPS 部署。推荐 GitHub Pages：

1. 创建 GitHub 仓库 `life-todo`
2. 推送 `/workspace/life-todo/` 下所有文件到仓库根目录
3. 仓库 Settings → Pages → Source: main branch, /root
4. 访问 `https://<用户名>.github.io/life-todo/`
5. Safari → 分享 → 添加到主屏幕

## 已验证功能

- ✅ 设置密码并解锁
- ✅ 主页分类入口
- ✅ 新建待办
- ✅ 勾选完成
- ✅ 统计页显示
- ✅ 设置页导出/导入入口
- ✅ PWA 静态文件缓存

## 截图

`docs/` 目录包含 6 张界面截图：
- `01-lock.png` 锁屏页
- `02-home.png` 主页
- `03-category.png` 分类详情
- `04-new-todo.png` 新建待办
- `05-stats.png` 统计页
- `06-settings.png` 设置页

> 注意：沙箱中的 Chromium 缺少部分 emoji 字体，截图中某些 emoji 可能显示为方块。在真实 iPhone 上会正常显示 emoji。
