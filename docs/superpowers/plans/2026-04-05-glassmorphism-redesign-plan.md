# Mini-Home Dashboard - 玻璃拟态风格重新设计实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将星露谷物语风格重构为现代玻璃拟态风格，打造简洁科技感的家庭网络仪表板

**Architecture:** 采用 Bento Grid 布局，使用 Tailwind CSS + 自定义 CSS 变量实现玻璃拟态效果。移除星露谷相关组件，保持功能不变。

**Tech Stack:** React 19, TypeScript, Tailwind CSS 3, shadcn/ui, Lucide React

---

## 文件结构

### 新建文件
- `app/src/components/GlassCard.tsx` - 毛玻璃卡片组件

### 修改文件
- `app/src/index.css` - 重写 CSS 变量，移除星露谷样式
- `app/src/App.tsx` - 重构为玻璃拟态布局
- `app/src/components/ThemeToggle.tsx` - 更新为毛玻璃风格
- `app/src/contexts/ThemeContext.tsx` - 更新主题配色
- `tailwind.config.js` - 添加新颜色变量

### 删除文件/目录
- `app/src/components/stardew/` - 删除整个星露谷组件目录
- `app/src/contexts/SeasonContext.tsx` - 删除季节上下文

---

## Task 1: 备份并清理星露谷组件

**Files:**
- Delete: `app/src/components/stardew/` (整个目录)
- Delete: `app/src/contexts/SeasonContext.tsx`

- [ ] **Step 1: 删除星露谷组件目录**

```bash
rm -rf app/src/components/stardew
rm -f app/src/contexts/SeasonContext.tsx
```

- [ ] **Step 2: 验证删除成功**

```bash
ls app/src/components/stardew 2>&1
# Expected: No such file or directory
```

- [ ] **Step 3: 从 App.tsx 移除 stardew 相关导入**

检查 App.tsx 中的导入，移除:
- `HeartHealth`, `GoldDisplay`, `StardewTime`, `SimpleStardewTime`
- `SeasonContext` 相关代码

---

## Task 2: 重写 CSS 变量和基础样式

**Files:**
- Modify: `app/src/index.css`

- [ ] **Step 1: 替换整个 index.css**

将现有的 800+ 行星露谷样式替换为玻璃拟态基础样式。核心变量:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* 深色主题 (默认) */
    --background: 230 30% 7%; /* #0f0f23 */
    --foreground: 220 20% 96%; /* #f1f5f9 */
    --card: 0 0% 100% / 0.05; /* 玻璃背景 */
    --card-foreground: 220 20% 96%;
    --popover: 0 0% 100% / 0.05;
    --popover-foreground: 220 20% 96%;
    --primary: 239 84% 67%; /* #6366f1 靛蓝紫 */
    --primary-foreground: 0 0% 100%;
    --secondary: 270 70% 65%; /* #8b5cf6 紫罗兰 */
    --secondary-foreground: 0 0% 100%;
    --muted: 215 20% 65%; /* #94a3b8 灰蓝 */
    --muted-foreground: 215 20% 45%;
    --accent: 142 76% 45%; /* #10b981 翠绿 */
    --accent-foreground: 0 0% 100%;
    --destructive: 0 84% 60%; /* #ef4444 */
    --destructive-foreground: 0 0% 100%;
    --border: 0 0% 100% / 0.1; /* rgba(255,255,255,0.1) */
    --input: 0 0% 100% / 0.1;
    --ring: 239 84% 67%;
    --radius: 1.5rem;
  }

  .light {
    --background: 210 40% 98%; /* #f8fafc */
    --foreground: 222 47% 11%; /* #1e293b */
    --card: 0 0% 100% / 0.7;
    --card-foreground: 222 47% 11%;
    --border: 0 0% 0% / 0.1;
    --muted-foreground: 215 16% 47%;
  }

  * { @apply border-border; }
  body {
    @apply bg-background text-foreground antialiased;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif;
  }
}

/* 背景光晕效果 */
.bg-orb {
  position: fixed;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.4;
  pointer-events: none;
  z-index: 0;
}
.bg-orb-1 { background: #6366f1; }
.bg-orb-2 { background: #8b5cf6; }
.bg-orb-3 { background: #10b981; }

/* 毛玻璃卡片 */
.glass-card {
  background: hsl(var(--card));
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid hsl(var(--border));
  border-radius: var(--radius);
  box-shadow: 0 4px 24px rgba(0,0,0,0.2);
  transition: all 0.2s ease;
}
.glass-card:hover {
  transform: translateY(-4px);
  border-color: rgba(99,102,241,0.5);
  box-shadow: 0 8px 32px rgba(99,102,241,0.15);
}

/* 设备列表项 */
.device-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  background: hsl(var(--card));
  border-radius: 1rem;
  cursor: pointer;
  transition: all 0.2s;
  text-decoration: none;
  color: inherit;
}
.device-item:hover {
  background: hsl(var(--card) / 0.5);
}

/* 状态指示器 */
.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  animation: pulse 2s infinite;
}
.status-dot.warning { background: #f59e0b; }
.status-dot.error { background: #ef4444; }

/* 搜索框 */
.search-box {
  width: 320px;
  height: 44px;
  background: hsl(var(--card));
  backdrop-filter: blur(20px);
  border: 1px solid hsl(var(--border));
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  padding: 0 16px;
  gap: 12px;
  transition: all 0.2s;
}
.search-box:focus-within {
  border-color: rgba(99,102,241,0.5);
  box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
}

/* 主题切换按钮 */
.theme-toggle {
  width: 44px;
  height: 44px;
  background: hsl(var(--card));
  backdrop-filter: blur(20px);
  border: 1px solid hsl(var(--border));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  color: hsl(var(--foreground));
}
.theme-toggle:hover {
  border-color: rgba(99,102,241,0.5);
}

/* 服务网格 */
.docker-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 16px;
}
.docker-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px 12px;
  background: hsl(var(--card));
  border-radius: 1rem;
  cursor: pointer;
  transition: all 0.2s;
  text-decoration: none;
  color: inherit;
}
.docker-item:hover {
  background: hsl(var(--card) / 0.5);
  transform: translateY(-2px);
}

/* 网站网格 */
.websites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 16px;
}
.site-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 8px;
  background: hsl(var(--card));
  border-radius: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;
  text-decoration: none;
  color: inherit;
}
.site-item:hover {
  background: hsl(var(--card) / 0.5);
  transform: translateY(-2px);
}

/* 动画 */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in-up {
  animation: fadeInUp 0.5s ease-out forwards;
}

/* 滚动条样式 */
::-webkit-scrollbar { width: 8px; height: 8px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: hsl(var(--border)); border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: hsl(var(--muted-foreground) / 0.5); }
```

---

## Task 3: 更新 tailwind.config.js

**Files:**
- Modify: `app/tailwind.config.js`

- [ ] **Step 1: 添加自定义动画到 tailwind.config.js**

在 `theme.extend` 中添加:

```js
keyframes: {
  // ... existing
  "fade-in-up": {
    from: { opacity: "0", transform: "translateY(20px)" },
    to: { opacity: "1", transform: "translateY(0)" },
  },
},
animation: {
  // ... existing
  "fade-in-up": "fade-in-up 0.5s ease-out forwards",
}
```

---

## Task 4: 更新 ThemeContext

**Files:**
- Modify: `app/src/contexts/ThemeContext.tsx`

- [ ] **Step 1: 更新 ThemeContext 支持 light class**

默认使用深色主题 (dark class)，light class 用于浅色主题。保持现有的 `dark`/`light` 切换逻辑不变，只需确保 CSS 变量正确映射。

---

## Task 5: 创建 GlassCard 组件

**Files:**
- Create: `app/src/components/GlassCard.tsx`

- [ ] **Step 1: 创建 GlassCard 组件**

```tsx
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, hover = true, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'glass-card',
          hover && 'cursor-pointer',
          className
        )}
        {...props}
      />
    );
  }
);

GlassCard.displayName = 'GlassCard';
```

---

## Task 6: 重构 App.tsx 主布局

**Files:**
- Modify: `app/src/App.tsx`

- [ ] **Step 1: 清理导入**

移除星露谷相关导入，保留:
- React Router 相关
- Lucide React 图标
- ThemeContext, AuthContext
- 保留的组件 (LoginPage, WebsitesPage, CategoryDetailPage)
- 类型定义

新增导入:
- `GlassCard` 组件
- `GlassCard` from new component

- [ ] **Step 2: 添加背景光晕 HTML**

在 Dashboard 组件的容器 div 内添加:
```tsx
{/* 背景光晕 */}
<div className="fixed inset-0 pointer-events-none overflow-hidden">
  <div className="bg-orb bg-orb-1 w-[400px] h-[400px] -top-[100px] -right-[100px]" />
  <div className="bg-orb bg-orb-2 w-[300px] h-[300px] -bottom-[50px] -left-[50px]" />
  <div className="bg-orb bg-orb-3 w-[250px] h-[250px] top-[40%] left-[30%]" />
</div>
```

- [ ] **Step 3: 创建新的 Header 组件**

```tsx
function Header() {
  return (
    <header className="relative z-10 flex items-center justify-between mb-8">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-xl flex items-center justify-center text-xl">
          🏠
        </div>
        <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
          Mini Home
        </span>
      </div>

      <div className="search-box">
        <Search className="w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="搜索设备、服务、网址..."
          className="flex-1 bg-transparent border-none outline-none text-sm"
        />
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />
      </div>
    </header>
  );
}
```

- [ ] **Step 4: 创建网络设备侧边栏组件**

```tsx
function NetworkSidebar() {
  const { theme } = useTheme();

  return (
    <div className="glass-card">
      <div className="flex items-center gap-2 mb-5">
        <Network className="w-4 h-4 text-primary" />
        <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          网络设备
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {networkDevices.map((device) => {
          const Icon = device.icon;
          return (
            <a
              key={device.name}
              href={device.href}
              target="_blank"
              rel="noopener noreferrer"
              className="device-item"
            >
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${device.color} flex items-center justify-center`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold">{device.name}</div>
                <div className="text-xs text-muted-foreground font-mono">
                  {device.address}
                </div>
              </div>
              <div className="status-dot" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
```

- [ ] **Step 5: 创建 Docker 服务卡片组件**

```tsx
function DockerServices() {
  return (
    <GlassCard>
      <div className="flex items-center gap-2 mb-5">
        <Container className="w-4 h-4 text-primary" />
        <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Docker 服务
        </span>
      </div>

      <div className="docker-grid">
        {dockerApps.map((app) => {
          const Icon = app.icon;
          return (
            <a
              key={app.name}
              href={app.href}
              target="_blank"
              rel="noopener noreferrer"
              className="docker-item"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${app.color} flex items-center justify-center`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-medium">{app.name}</span>
              <span className="text-xs text-muted-foreground">{app.description}</span>
            </a>
          );
        })}
      </div>
    </GlassCard>
  );
}
```

- [ ] **Step 6: 创建 NAS 和 Mac Studio 组件**

```tsx
function NASApps() {
  return (
    <GlassCard>
      <div className="flex items-center gap-2 mb-4">
        <HardDrive className="w-4 h-4 text-primary" />
        <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          NAS 应用
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {nasApps.map((app) => {
          const Icon = app.icon;
          return (
            <a key={app.name} href={app.href} target="_blank" rel="noopener noreferrer" className="device-item">
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${app.color} flex items-center justify-center`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-medium">{app.name}</span>
            </a>
          );
        })}
      </div>
    </GlassCard>
  );
}

function MacStudioApps() {
  return (
    <GlassCard>
      <div className="flex items-center gap-2 mb-4">
        <Monitor className="w-4 h-4 text-primary" />
        <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Mac Studio
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {macStudioApps.map((app) => {
          const Icon = app.icon;
          return (
            <a key={app.name} href={app.href} target="_blank" rel="noopener noreferrer" className="device-item">
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${app.color} flex items-center justify-center`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-medium">{app.name}</span>
            </a>
          );
        })}
      </div>
    </GlassCard>
  );
}
```

- [ ] **Step 7: 创建常用网站组件**

```tsx
function WebsitesSection() {
  const allSites = useMemo(() => {
    const sites: { site: Site; categoryId: string }[] = [];
    allCategories.forEach(cat => {
      cat.data.forEach(sub => {
        sub.sites.forEach(site => {
          sites.push({ site, categoryId: cat.id });
        });
      });
    });
    return sites;
  }, []);

  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
            常用网站
          </span>
        </div>
        <Link to="/websites" className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">
          查看全部 →
        </Link>
      </div>

      <div className="websites-grid">
        {allSites.slice(0, 12).map(({ site, categoryId }, index) => (
          <SiteItem key={site.url} site={site} categoryId={categoryId} />
        ))}
      </div>
    </GlassCard>
  );
}
```

- [ ] **Step 8: 更新主 Dashboard 组件**

```tsx
function Dashboard() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 背景光晕 */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="bg-orb bg-orb-1 w-[400px] h-[400px] -top-[100px] -right-[100px] absolute" />
        <div className="bg-orb bg-orb-2 w-[300px] h-[300px] -bottom-[50px] -left-[50px] absolute" />
        <div className="bg-orb bg-orb-3 w-[250px] h-[250px] top-[40%] left-[30%] absolute" />
      </div>

      {/* 内容 */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-8">
        <Header />

        <div className="grid grid-cols-[280px_1fr] gap-6">
          {/* 侧边栏 */}
          <NetworkSidebar />

          {/* 主内容 */}
          <div className="flex flex-col gap-6">
            <DockerServices />

            <div className="grid grid-cols-2 gap-6">
              <NASApps />
              <MacStudioApps />
            </div>

            <WebsitesSection />
          </div>
        </div>

        {/* 底部 */}
        <footer className="mt-8 text-center">
          <span className="text-xs text-muted-foreground">
            Mini Home Dashboard v2.3.0
          </span>
        </footer>
      </div>
    </div>
  );
}
```

- [ ] **Step 9: 更新导入**

确保导入所有需要的组件和类型，包括:
- `GlassCard`
- `Network`, `Container`, `HardDrive`, `Monitor`, `Globe` from lucide-react
- `Search` from lucide-react
- 保留的数据定义 (networkDevices, dockerApps, nasApps, macStudioApps)

---

## Task 7: 更新 ThemeToggle 组件

**Files:**
- Modify: `app/src/components/ThemeToggle.tsx`

- [ ] **Step 1: 更新 ThemeToggle 为玻璃拟态风格**

```tsx
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="theme-toggle"
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </Button>
  );
}
```

---

## Task 8: 测试和验证

- [ ] **Step 1: 启动开发服务器**

```bash
cd app && npm run dev
```

- [ ] **Step 2: 验证页面加载**

访问 http://localhost:5173 (或 vite 显示的端口)，确认:
- 深色背景 + 彩色光晕显示正常
- 毛玻璃卡片正常显示
- 布局为 Bento Grid 结构
- 悬浮效果正常

- [ ] **Step 3: 验证主题切换**

点击主题切换按钮，确认:
- 浅色主题背景切换正常
- 文字颜色对比度正确

- [ ] **Step 4: 验证响应式布局**

缩放浏览器窗口，确认:
- 平板模式下布局适应
- 手机模式下单列显示

- [ ] **Step 5: 提交代码**

```bash
git add -A
git commit -m "feat: redesign dashboard with glassmorphism UI"
```

---

## 实施顺序

1. Task 1: 清理星露谷组件
2. Task 2: 重写 CSS (核心)
3. Task 3: 更新 tailwind.config.js
4. Task 4: 更新 ThemeContext
5. Task 5: 创建 GlassCard 组件
6. Task 6: 重构 App.tsx (核心)
7. Task 7: 更新 ThemeToggle
8. Task 8: 测试验证

---

**Plan complete and saved to `docs/superpowers/plans/2026-04-05-glassmorphism-redesign-plan.md`**

**Two execution options:**

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints

**Which approach?**
