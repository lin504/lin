
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: '首页', icon: '🏠' },
    { path: '/registration', label: '挂号', icon: '👤' },
    { path: '/triage', label: '分诊', icon: '📊' },
    { path: '/doctor', label: '医生工作台', icon: '🩺' },
    { path: '/payment', label: '收费窗口', icon: '💳' },
    { path: '/records', label: '病历档案', icon: '📄' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f3f4f6' }}>
      <aside style={{ width: '256px', background: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid #e5e7eb' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1E88E5', margin: 0 }}>医院管理系统</h1>
        </div>
        <nav style={{ padding: '16px' }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {navItems.map((item) => (
              <li key={item.path} style={{ marginBottom: '8px' }}>
                <Link
                  to={item.path}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    background: location.pathname === item.path ? '#1E88E5' : 'transparent',
                    color: location.pathname === item.path ? 'white' : '#4b5563',
                    transition: 'all 0.2s'
                  }}
                >
                  <span style={{ fontSize: '20px' }}>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <main style={{ flex: 1, padding: '32px' }}>
        {children}
      </main>
    </div>
  );
};

export default Layout;
