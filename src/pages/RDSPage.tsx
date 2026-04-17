import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

interface RDSInstance {
  identifier: string;
  engine: string;
  engineVersion: string;
  status: string;
  instanceClass: string;
  az: string;
  multiAZ: boolean;
  storage: number;
  endpoint: string | null;
}

export default function RDSPage() {
  const [instances, setInstances] = useState<RDSInstance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/aws/rds')
      .then(res => res.json())
      .then(d => { setInstances(d); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  const filtered = instances.filter(i =>
    i.identifier.toLowerCase().includes(search.toLowerCase()) ||
    i.engine.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="page-container"><LoadingSpinner text="Fetching RDS instances..." /></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>RDS Instances</h1>
        <p>Managed relational database service</p>
        <div className="page-stats">
          <div className="page-stat-item">
            <span className="value">{instances.length}</span>
            <span className="label">Total</span>
          </div>
          <div className="page-stat-item">
            <span className="value">{instances.filter(i => i.status === 'available').length}</span>
            <span className="label">Available</span>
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
          placeholder="Search by identifier or engine..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="icon">🗄️</div>
          <h3>No RDS Instances Found</h3>
          <p>No database instances exist in this region.</p>
        </div>
      ) : (
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Identifier</th>
                <th>Engine</th>
                <th>Version</th>
                <th>Status</th>
                <th>Instance Class</th>
                <th>Storage</th>
                <th>AZ</th>
                <th>Multi-AZ</th>
                <th>Endpoint</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(db => (
                <tr key={db.identifier}>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{db.identifier}</td>
                  <td>
                    <span style={{
                      padding: '3px 10px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: 500,
                      background: 'rgba(99, 102, 241, 0.1)',
                      color: 'var(--accent-indigo-light)',
                    }}>
                      {db.engine}
                    </span>
                  </td>
                  <td>{db.engineVersion}</td>
                  <td><StatusBadge status={db.status} /></td>
                  <td className="mono">{db.instanceClass}</td>
                  <td>{db.storage} GB</td>
                  <td>{db.az}</td>
                  <td>
                    <span style={{
                      padding: '3px 10px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: 500,
                      background: db.multiAZ ? 'rgba(16, 185, 129, 0.1)' : 'rgba(100, 116, 139, 0.1)',
                      color: db.multiAZ ? 'var(--accent-emerald)' : 'var(--text-muted)',
                    }}>
                      {db.multiAZ ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="mono" style={{ fontSize: '12px', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {db.endpoint || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
