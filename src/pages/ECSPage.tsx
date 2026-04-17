import { useEffect, useState } from 'react';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

interface ECSService {
  name: string;
  status: string;
  desiredCount: number;
  runningCount: number;
  pendingCount: number;
  launchType: string;
  taskDefinition: string;
}

interface ECSCluster {
  name: string;
  arn: string;
  status: string;
  runningTasks: number;
  pendingTasks: number;
  activeServices: number;
  registeredContainerInstances: number;
  services: ECSService[];
}

export default function ECSPage() {
  const [clusters, setClusters] = useState<ECSCluster[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/aws/ecs')
      .then(res => res.json())
      .then(d => { setClusters(d); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  if (loading) return <div className="page-container"><LoadingSpinner text="Fetching ECS clusters..." /></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>ECS Clusters</h1>
        <p>Elastic Container Service clusters and services</p>
        <div className="page-stats">
          <div className="page-stat-item">
            <span className="value">{clusters.length}</span>
            <span className="label">Clusters</span>
          </div>
          <div className="page-stat-item">
            <span className="value">{clusters.reduce((s, c) => s + c.activeServices, 0)}</span>
            <span className="label">Services</span>
          </div>
          <div className="page-stat-item">
            <span className="value">{clusters.reduce((s, c) => s + c.runningTasks, 0)}</span>
            <span className="label">Running Tasks</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="error-banner">
          <span className="icon">⚠</span>
          <span className="message">{error}</span>
        </div>
      )}

      {clusters.length === 0 ? (
        <div className="empty-state">
          <div className="icon">🐳</div>
          <h3>No ECS Clusters Found</h3>
          <p>No ECS clusters exist in this region.</p>
        </div>
      ) : (
        clusters.map(cluster => (
          <div key={cluster.arn} style={{ marginBottom: '24px' }}>
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-lg)',
              padding: '20px 24px',
              marginBottom: '12px',
              backdropFilter: 'blur(10px)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>{cluster.name}</h3>
                <StatusBadge status={cluster.status} />
              </div>
              <div style={{ display: 'flex', gap: '24px', fontSize: '13px', color: 'var(--text-muted)' }}>
                <span>🔄 {cluster.runningTasks} running tasks</span>
                <span>⏳ {cluster.pendingTasks} pending</span>
                <span>📦 {cluster.activeServices} services</span>
                <span>💻 {cluster.registeredContainerInstances} instances</span>
              </div>
            </div>

            {cluster.services.length > 0 && (
              <div className="data-table-container" style={{ marginLeft: '20px' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Service Name</th>
                      <th>Status</th>
                      <th>Desired</th>
                      <th>Running</th>
                      <th>Pending</th>
                      <th>Launch Type</th>
                      <th>Task Definition</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cluster.services.map(svc => (
                      <tr key={svc.name}>
                        <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{svc.name}</td>
                        <td><StatusBadge status={svc.status} /></td>
                        <td>{svc.desiredCount}</td>
                        <td style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>{svc.runningCount}</td>
                        <td style={{ color: svc.pendingCount > 0 ? 'var(--accent-amber)' : 'var(--text-muted)' }}>{svc.pendingCount}</td>
                        <td>
                          <span style={{
                            padding: '3px 10px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: 500,
                            background: 'rgba(168, 85, 247, 0.1)',
                            color: 'var(--accent-purple)',
                          }}>
                            {svc.launchType}
                          </span>
                        </td>
                        <td className="mono" style={{ fontSize: '12px' }}>{svc.taskDefinition}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
