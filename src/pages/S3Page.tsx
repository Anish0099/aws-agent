import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

interface S3Bucket {
  name: string;
  creationDate: string | null;
  region: string;
}

export default function S3Page() {
  const [buckets, setBuckets] = useState<S3Bucket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/aws/s3')
      .then(res => res.json())
      .then(d => { setBuckets(d); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  const filtered = buckets.filter(b =>
    b.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="page-container"><LoadingSpinner text="Fetching S3 buckets..." /></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>S3 Buckets</h1>
        <p>Object storage buckets in your account</p>
        <div className="page-stats">
          <div className="page-stat-item">
            <span className="value">{buckets.length}</span>
            <span className="label">Total Buckets</span>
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
          placeholder="Search buckets..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="icon">📦</div>
          <h3>No S3 Buckets Found</h3>
          <p>No buckets exist in this account, or you don't have permissions to list them.</p>
        </div>
      ) : (
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Bucket Name</th>
                <th>Created</th>
                <th>Region</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(bucket => (
                <tr key={bucket.name}>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{bucket.name}</td>
                  <td>{bucket.creationDate ? new Date(bucket.creationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '—'}</td>
                  <td className="mono">{bucket.region}</td>
                  <td>
                    <span className="status-badge active">
                      <span className="dot" />
                      Active
                    </span>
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
