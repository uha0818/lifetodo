# LifeTodo - 个人待办工作台

一个纯前端 PWA 待办应用，帮你管理生活中的八大领域。支持云端同步（Supabase）和离线使用。

## 八大分类

💼 主业 | 🚀 副业 | 🧸 孩子 | 🌿 个人
🧳 旅游 | 🏠 家务 | ❤️ 父母 | ⭕ 其他

## 功能

- **八大分类管理**：每个分类有专属颜色和图标
- **云端同步**（可选）：注册账号后数据自动同步到所有设备
- **离线使用**：没网也能用，恢复网络后自动同步
- **密码保护**（可选）：本地密码锁屏
- **导出/导入备份**：文件备份，换手机迁移
- **统计概览**：各分类完成率
- **iPhone 主屏**：Safari 添加到主屏幕，体验如原生 App

## 安装到 iPhone 主屏幕

1. 在手机浏览器打开应用网址
2. Safari 底部「分享」按钮 → 添加到主屏幕
3. 点击「添加」
4. 主屏幕出现 LifeTodo 图标

> 必须通过 HTTPS 访问才能安装到主屏幕。推荐用 GitHub Pages 部署。

## 部署到 GitHub Pages

```bash
# 1. 创建 GitHub 仓库 life-todo
# 2. 推送代码
git init
git add .
git commit -m "LifeTodo v2"
git remote add origin https://github.com/<你的用户名>/life-todo.git
git push -u origin main

# 3. 仓库 Settings → Pages → Source: main branch, /root
# 4. 等待部署，访问 https://<用户名>.github.io/life-todo/
```

## 启用云端同步（Supabase）

应用默认是离线模式。要启用多设备同步，需要创建 Supabase 项目并填入配置。

### 1. 注册 Supabase

1. 访问 https://supabase.com → Sign Up（免费）
2. 推荐用 GitHub 账号登录

### 2. 创建项目

1. 点击 "New project"
2. **Name**: `lifetodo`
3. **Database Password**: 自己设一个，记住（不会用到）
4. **Region**: 选 `Singapore` 或 `Tokyo`（离中国近）
5. 等 2 分钟创建完成

### 3. 创建数据表

项目创建后，进入左侧菜单 **SQL Editor**，新建 query，粘贴以下 SQL 并运行：

```sql
CREATE TABLE user_todos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  todos JSONB NOT NULL DEFAULT '[]'::jsonb,
  meta JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX user_todos_user_unique ON user_todos(user_id);
ALTER TABLE user_todos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "user_crud_own" ON user_todos 
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
```

### 4. 获取 API 密钥

左侧菜单 **Settings** → **API**：

- 复制 **Project URL**（如 `https://xxxxx.supabase.co`）
- 复制 **Project API keys** 里的 `anon` / `public`

### 5. 填入配置

打开项目中的 `js/supabase-config.js`，替换两个占位符：

```js
const SUPABASE_URL = 'https://xxxxx.supabase.co';        // 你的 Project URL
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6Ik...';  // 你的 anon key
```

保存后重新部署。刷新页面，黄色警告"Supabase 未配置"消失，说明配置成功。

### 6. 注册账号

应用启动 → 注册（邮箱 + 密码）→ 数据开始同步

> 邮箱会被用来在不同设备登录同一账号。

## 同步行为

- **登录时**：自动拉取云端最新数据
- **本地变更**：1 秒后自动推送到云端（debounce）
- **离线时**：操作正常保存到本地，顶部出现"离线模式"横幅
- **网络恢复**：自动同步离线期间的修改

## 本地密码（可选）

本地密码是可选的应用锁屏。如果你设了本地密码：
- 每次打开应用都要输入密码
- 可在设置页关闭或启用

## 数据安全

- 云端数据由 Supabase 托管，只有你能访问（RLS 策略保护）
- 本地 IndexedDB 数据仅存自己浏览器
- 清除浏览器数据不会影响云端
- 删除云端账号会永久删除数据

## 本地测试

```bash
cd life-todo
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

> 本地测试无法安装到主屏幕（需 HTTPS），但功能完整。

## 技术栈

- 纯 HTML/CSS/JavaScript，无框架依赖
- IndexedDB 本地存储
- Supabase 云端同步（可选）
- Service Worker 离线缓存
- PWA Manifest + iOS meta 标签

## 许可证

MIT