import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import {
  Network,
  Server,
  HardDrive,
  Monitor,
  Container,
  Activity,
  Play,
  Film,
  Subtitles,
  Home,
  Settings,
  Workflow,
  LogOut,
  Globe,
  Bot,
  Gauge,
  FolderSync,
  LayoutGrid,
  Layers,
  Cpu,
  Search,
  Router,
} from 'lucide-react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeToggle } from './components/ThemeToggle';
import { LoginPage } from './components/LoginPage';
import { WebsitesPage } from './components/WebsitesPage';
import { CategoryDetailPage } from './components/CategoryDetailPage';
import { allCategories } from '@/data/websites';
import { usePinnedSites } from '@/hooks/usePinnedSites';
import { useMemo, useState } from 'react';
import { getSiteColor, getSiteInitial } from '@/lib/utils';
import type { NetworkDevice, AppService, Site } from '@/types';

const APP_VERSION = '2.3.0';

// Network devices
const networkDevices: NetworkDevice[] = [
  { name: '光猫', address: '192.168.1.1', description: '光纤调制解调器', icon: Router, color: 'from-blue-500 to-cyan-500', href: 'http://192.168.1.1' },
  { name: '软路由', address: '192.168.1.2', description: 'OpenWrt 路由', icon: Server, color: 'from-violet-500 to-purple-500', href: 'http://192.168.1.2' },
  { name: 'NAS', address: '192.168.1.6:8080', description: '群晖存储', icon: HardDrive, color: 'from-emerald-500 to-teal-500', href: 'http://192.168.1.6:8080' },
  { name: '光猫副机', address: '192.168.1.4', description: '光猫备机', icon: Router, color: 'from-blue-400 to-cyan-400', href: 'http://192.168.1.4' },
  { name: 'Mac Studio', address: '192.168.1.102', description: '开发工作站', icon: Monitor, color: 'from-pink-500 to-rose-500', href: 'http://192.168.1.102' },
];

// Docker apps
const dockerApps: AppService[] = [
  { name: 'Portainer', address: '192.168.1.6:9000', description: 'Docker可视化管理', icon: Container, color: 'from-cyan-500 to-blue-500', href: 'http://192.168.1.6:9000' },
  { name: 'Node-RED', address: '192.168.1.6:1880', description: '低代码自动化', icon: Workflow, color: 'from-red-500 to-orange-500', href: 'http://192.168.1.6:1880' },
  { name: 'Uptime Kuma', address: '192.168.1.6:3002', description: '服务监控', icon: Activity, color: 'from-green-500 to-emerald-500', href: 'http://192.168.1.6:3002' },
  { name: 'Sonarr', address: '192.168.1.6:8989', description: '电视剧管理', icon: Play, color: 'from-indigo-500 to-violet-500', href: 'http://192.168.1.6:8989' },
  { name: 'Radarr', address: '192.168.1.6:7878', description: '电影管理', icon: Film, color: 'from-amber-500 to-yellow-500', href: 'http://192.168.1.6:7878' },
  { name: 'Bazarr', address: '192.168.1.6:6767', description: '字幕管理', icon: Subtitles, color: 'from-orange-500 to-red-500', href: 'http://192.168.1.6:6767' },
  { name: 'Home Assistant', address: '192.168.1.6:8123', description: '智能家居', icon: Home, color: 'from-blue-600 to-indigo-600', href: 'http://192.168.1.6:8123' },
  { name: 'Mini-Home', address: '192.168.1.6:3003', description: '家庭导航页', icon: Globe, color: 'from-pink-500 to-rose-500', href: 'http://192.168.1.6:3003' },
  { name: 'n8n', address: '192.168.1.6:3001', description: '工作流自动化', icon: Workflow, color: 'from-orange-600 to-red-500', href: 'http://192.168.1.6:3001' },
];

// NAS apps
const nasApps: AppService[] = [
  { name: 'Plex', address: '192.168.1.6:32400', description: '媒体服务器', icon: Play, color: 'from-yellow-400 to-amber-500', href: 'http://192.168.1.6:32400' },
  { name: 'WordPress', address: '192.168.1.6/WordPress', description: '博客系统', icon: Globe, color: 'from-blue-500 to-indigo-500', href: 'http://192.168.1.6/WordPress' },
  { name: '网络测速', address: '192.168.1.2:3200', description: '内网测速', icon: Gauge, color: 'from-green-500 to-teal-500', href: 'http://192.168.1.2:3200' },
];

// Mac Studio apps
const macStudioApps: AppService[] = [
  { name: 'Open WebUI', address: '192.168.1.102:3000', description: 'AI聊天界面', icon: Bot, color: 'from-violet-500 to-purple-600', href: 'http://192.168.1.102:3000' },
  { name: 'InvenTree', address: '192.168.1.102:8090', description: '库存管理系统', icon: FolderSync, color: 'from-amber-500 to-orange-500', href: 'http://192.168.1.102:8090' },
  { name: 'Gitea', address: '192.168.1.102:3001', description: '私有Git仓库', icon: Globe, color: 'from-cyan-500 to-blue-500', href: 'http://192.168.1.102:3001' },
  { name: 'Camunda', address: '192.168.1.102:8091', description: 'BPM工作流', icon: Workflow, color: 'from-orange-500 to-red-500', href: 'http://192.168.1.102:8091' },
  { name: 'Flowable', address: '192.168.1.102:8092', description: '工作流引擎', icon: Activity, color: 'from-emerald-500 to-green-500', href: 'http://192.168.1.102:8092/flowable-ui/' },
  { name: 'Second Brain', address: '192.168.1.102:3456', description: '知识库系统', icon: LayoutGrid, color: 'from-pink-500 to-rose-500', href: 'http://192.168.1.102:3456' },
  { name: 'Mission Control', address: '192.168.1.102:3456/mission-control-live', description: '系统监控仪表板', icon: Gauge, color: 'from-indigo-500 to-violet-500', href: 'http://192.168.1.102:3456/mission-control-live' },
  { name: 'OpenCode', address: '192.168.1.102:8080', description: 'AI编码助手', icon: Cpu, color: 'from-cyan-600 to-blue-600', href: 'http://192.168.1.102:8080' },
];

// Main Dashboard with glassmorphism bento grid layout
function Dashboard() {
  const { logout } = useAuth();

  // Get all sites for websites section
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
    <div className="min-h-screen relative overflow-hidden">
      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="bg-orb bg-orb-1 w-[400px] h-[400px] -top-[100px] -right-[100px] absolute" />
        <div className="bg-orb bg-orb-2 w-[300px] h-[300px] -bottom-[50px] -left-[50px] absolute" />
        <div className="bg-orb bg-orb-3 w-[250px] h-[250px] top-[40%] left-[30%] absolute" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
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

        {/* Main Grid */}
        <div className="grid grid-cols-[280px_1fr] gap-6">
          {/* Sidebar - Network Devices */}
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

          {/* Main Content */}
          <div className="flex flex-col gap-6">
            {/* Docker Services - Large Card */}
            <div className="glass-card">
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
            </div>

            {/* Two Column: NAS + Mac Studio */}
            <div className="grid grid-cols-2 gap-6">
              {/* NAS Apps */}
              <div className="glass-card">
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
              </div>

              {/* Mac Studio */}
              <div className="glass-card">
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
              </div>
            </div>

            {/* Websites Section */}
            <div className="glass-card">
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
                {allSites.slice(0, 12).map(({ site, categoryId }) => (
                  <a
                    key={site.url}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-item"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${getSiteColor(site.url)} flex items-center justify-center`}>
                      <span className="text-sm font-bold text-white">
                        {getSiteInitial(site.name)}
                      </span>
                    </div>
                    <span className="text-xs font-medium">{site.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center">
          <span className="text-xs text-muted-foreground">
            Mini Home Dashboard v{APP_VERSION}
          </span>
        </footer>
      </div>
    </div>
  );
}

// App content wrapper
function AppContent() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/websites" element={<WebsitesPage />} />
      <Route path="/websites/:categoryId/:subCategoryId" element={<CategoryDetailPage />} />
      <Route path="/category/:categoryId/:subCategoryId" element={<CategoryDetailPage />} />
    </Routes>
  );
}

// Main app
function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
