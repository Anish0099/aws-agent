import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Server, FolderArchive, Zap, Database, Container } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

interface OverviewData {
  ec2: { total: number; running: number; stopped: number };
  s3: { total: number };
  lambda: { total: number; active: number };
  rds: { total: number; available: number };
  ecs: { clusters: number; totalServices: number; totalRunningTasks: number };
  region: string;
  timestamp: string;
}

export default function Dashboard() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/aws/overview')
      .then(res => res.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  if (loading) return <div className="page-container"><LoadingSpinner text="Fetching AWS resources..." /></div>;
  if (error) return (
    <div className="page-container">
      <div className="error-banner">
        <span className="icon">⚠</span>
        <span className="message">Failed to load overview: {error}</span>
      </div>
    </div>
  );
  if (!data) return null;

  const totalResources = data.ec2.total + data.s3.total + data.lambda.total + data.rds.total + data.ecs.clusters;

  const cards = [
    {
      id: 'ec2',
      title: 'EC2 Instances',
      icon: Server,
      count: data.ec2.total,
      subtitle: 'Compute instances',
      to: '/ec2',
      stats: [
        { label: 'Running', value: data.ec2.running, dot: 'running' },
        { label: 'Stopped', value: data.ec2.stopped, dot: 'stopped' },
      ],
    },
    {
      id: 's3',
      title: 'S3 Buckets',
      icon: FolderArchive,
      count: data.s3.total,
      subtitle: 'Object storage',
      to: '/s3',
      stats: [
        { label: 'Active', value: data.s3.total, dot: 'active' },
      ],
    },
    {
      id: 'lambda',
      title: 'Lambda Functions',
      icon: Zap,
      count: data.lambda.total,
      subtitle: 'Serverless compute',
      to: '/lambda',
      stats: [
        { label: 'Active', value: data.lambda.active, dot: 'active' },
      ],
    },
    {
      id: 'rds',
      title: 'RDS Instances',
      icon: Database,
      count: data.rds.total,
      subtitle: 'Managed databases',
      to: '/rds',
      stats: [
        { label: 'Available', value: data.rds.available, dot: 'running' },
      ],
    },
    {
      id: 'ecs',
      title: 'ECS Clusters',
      icon: Container,
      count: data.ecs.clusters,
      subtitle: 'Container orchestration',
      to: '/ecs',
      stats: [
        { label: 'Services', value: data.ecs.totalServices, dot: 'active' },
        { label: 'Tasks', value: data.ecs.totalRunningTasks, dot: 'running' },
      ],
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of all your AWS resources</p>
      </div>

      <div className="overview-summary">
        <div className="total-count">{totalResources}</div>
        <div>
          <div className="total-label">Total Resources</div>
        </div>
        <div className="divider" />
        <div style={{ display: 'flex', gap: '24px' }}>
          {cards.map(c => (
            <div key={c.id} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>{c.count}</div>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{c.title}</div>
            </div>
          ))}
        </div>
        <div className="region-info">
          <div className="region-val">{data.region}</div>
          <div className="region-label">Region</div>
        </div>
      </div>

      <div className="service-cards-grid">
        {cards.map(card => (
          <Link key={card.id} to={card.to} className={`service-card ${card.id}`}>
            <div className="card-header">
              <div className={`card-icon ${card.id}`}>
                <card.icon size={22} />
              </div>
              <span className="card-title">{card.title}</span>
            </div>
            <div className="card-count">{card.count}</div>
            <div className="card-subtitle">{card.subtitle}</div>
            {card.stats.length > 0 && (
              <div className="card-stats">
                {card.stats.map(stat => (
                  <div key={stat.label} className="card-stat">
                    <span className={`card-stat-dot ${stat.dot}`} />
                    <span className="card-stat-value">{stat.value}</span>
                    <span className="card-stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
