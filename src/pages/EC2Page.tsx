import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

interface EC2Instance {
  instanceId: string;
  name: string;
  state: string;
  type: string;
  publicIp: string | null;
  privateIp: string | null;
  launchTime: string | null;
  az: string;
  platform: string;
}

export default function EC2Page() {
  const [instances, setInstances] = useState<EC2Instance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/aws/ec2')
      .then(res => res.json())
      .then(d => { setInstances(d); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  const filtered = instances.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.instanceId.toLowerCase().includes(search.toLowerCase()) ||
    i.type.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="page-container"><LoadingSpinner text="Fetching EC2 instances..." /></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>EC2 Instances</h1>
        <p>Manage and monitor your compute instances</p>
        <div className="page-stats">
          <div className="page-stat-item">
            <span className="value">{instances.length}</span>
            <span className="label">Total</span>
          </div>
          <div className="page-stat-item">
            <span className="value">{instances.filter(i => i.state === 'running').length}</span>
            <span className="label">Running</span>
          </div>
          <div className="page-stat-item">
            <span className="value">{instances.filter(i => i.state === 'stopped').length}</span>
            <span className="label">Stopped</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="error-banner">
          <span className="icon">⚠</span>
          <span className="message">{error}</span>
        </div>
      )}

      <div className="search-bar">
        <Search className="icon" size={18} />
        <input
          placeholder="Search by name, instance ID, or type..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="icon">🖥️</div>
          <h3>No EC2 Instances Found</h3>
          <p>There are no EC2 instances in this region, or you don't have permissions to view them.</p>
        </div>
      ) : (
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Instance ID</th>
                <th>State</th>
                <th>Type</th>
                <th>Public IP</th>
                <th>Private IP</th>
                <th>AZ</th>
                <th>Platform</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(inst => (
                <tr key={inst.instanceId}>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{inst.name}</td>
                  <td className="mono">{inst.instanceId}</td>
                  <td><StatusBadge status={inst.state} /></td>
                  <td className="mono">{inst.type}</td>
                  <td className="mono">{inst.publicIp || '—'}</td>
                  <td className="mono">{inst.privateIp || '—'}</td>
                  <td>{inst.az}</td>
                  <td>{inst.platform}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
