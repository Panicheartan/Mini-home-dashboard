import { useTheme } from '@/contexts/ThemeContext';

export function UnifiedBackground({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-300 ${isDark ? 'bg-[#0f0f23] text-slate-100' : 'bg-[#f8fafc] text-slate-900'}`}>
      {/* Dark mode glassmorphism background orbs */}
      {isDark && (
        <>
          {/* Gradient base */}
          <div
            className="fixed inset-0 pointer-events-none z-0"
            style={{
              background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
            }}
          />
          {/* Background orbs */}
          <div className="bg-orb bg-orb-1 w-[600px] h-[600px] -top-[200px] -left-[200px] opacity-50" />
          <div className="bg-orb bg-orb-2 w-[500px] h-[500px] top-[50%] -right-[150px] opacity-40" />
          <div className="bg-orb bg-orb-3 w-[400px] h-[400px] top-[40%] left-[30%] opacity-30" />
        </>
      )}

      {/* Light mode soft gradient */}
      {!isDark && (
        <>
          <div
            className="fixed inset-0 pointer-events-none z-0"
            style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
            }}
          />
          {/* Subtle orbs for light mode */}
          <div
            className="fixed w-[400px] h-[400px] rounded-full pointer-events-none z-0 opacity-20"
            style={{
              background: 'radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, transparent 70%)',
              top: '-100px',
              right: '-100px',
            }}
          />
          <div
            className="fixed w-[300px] h-[300px] rounded-full pointer-events-none z-0 opacity-15"
            style={{
              background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
              bottom: '-50px',
              left: '-50px',
            }}
          />
        </>
      )}

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

export default UnifiedBackground;
