import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

interface LambdaFunc {
  name: string;
  runtime: string;
  memory: number;
  timeout: number;
  lastModified: string;
  codeSize: number;
  handler: string;
  state: string;
}

function formatBytes(bytes: number) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

export default function LambdaPage() {
  const [functions, setFunctions] = useState<LambdaFunc[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/aws/lambda')
      .then(res => res.json())
      .then(d => { setFunctions(d); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  const filtered = functions.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.runtime.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="page-container"><LoadingSpinner text="Fetching Lambda functions..." /></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Lambda Functions</h1>
        <p>Serverless compute functions</p>
        <div className="page-stats">
          <div className="page-stat-item">
            <span className="value">{functions.length}</span>
            <span className="label">Total Functions</span>
          </div>
          <div className="page-stat-item">
            <span className="value">{functions.filter(f => f.state === 'Active').length}</span>
            <span className="label">Active</span>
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
          placeholder="Search by name or runtime..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="icon">⚡</div>
          <h3>No Lambda Functions Found</h3>
          <p>No functions exist in this region, or you don't have permissions to view them.</p>
        </div>
      ) : (
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Function Name</th>
                <th>Runtime</th>
                <th>Memory</th>
                <th>Timeout</th>
                <th>Code Size</th>
                <th>Handler</th>
                <th>State</th>
                <th>Last Modified</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(fn => (
                <tr key={fn.name}>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{fn.name}</td>
                  <td>
                    <span style={{
                      padding: '3px 10px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: 500,
                      background: 'rgba(245, 158, 11, 0.1)',
                      color: 'var(--accent-amber)',
                    }}>
                      {fn.runtime}
                    </span>
                  </td>
                  <td>{fn.memory} MB</td>
                  <td>{fn.timeout}s</td>
                  <td>{formatBytes(fn.codeSize)}</td>
                  <td className="mono" style={{ fontSize: '12px' }}>{fn.handler}</td>
                  <td><StatusBadge status={fn.state} /></td>
                  <td>{fn.lastModified ? new Date(fn.lastModified).toLocaleDateString() : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
