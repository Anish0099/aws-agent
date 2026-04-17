import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Server,
  Database,
  FolderArchive,
  Zap,
  Container,
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/ec2', label: 'EC2 Instances', icon: Server },
  { to: '/s3', label: 'S3 Buckets', icon: FolderArchive },
  { to: '/lambda', label: 'Lambda', icon: Zap },
  { to: '/rds', label: 'RDS', icon: Database },
  { to: '/ecs', label: 'ECS', icon: Container },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h1>
          <span className="logo-icon">☁</span>
          AWS Monitor
        </h1>
        <span>Cloud Dashboard</span>
      </div>
      <nav className="sidebar-nav">
        <div className="sidebar-section-title">Services</div>
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <item.icon className="icon" size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
