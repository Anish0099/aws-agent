import { RefreshCw } from 'lucide-react';

interface HeaderProps {
  lastUpdated: Date;
  onRefresh: () => void;
  isRefreshing: boolean;
  autoRefresh: boolean;
  onToggleAutoRefresh: () => void;
}

export default function Header({
  lastUpdated,
  onRefresh,
  isRefreshing,
  autoRefresh,
  onToggleAutoRefresh,
}: HeaderProps) {
  return (
    <header className="header">
      <div className="header-left">
        <h2>AWS Services Monitor</h2>
        <p>Real-time monitoring of your cloud resources</p>
      </div>
      <div className="header-right">
        <div className="header-badge">
          <span className="dot" />
          <span>Live</span>
        </div>
        <div className="auto-refresh-toggle">
          <span>Auto-refresh</span>
          <button
            className={`toggle-switch ${autoRefresh ? 'active' : ''}`}
            onClick={onToggleAutoRefresh}
            aria-label="Toggle auto-refresh"
          />
        </div>
        <button
          className={`refresh-btn ${isRefreshing ? 'spinning' : ''}`}
          onClick={onRefresh}
          disabled={isRefreshing}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
        <span className="last-updated">
          Updated {lastUpdated.toLocaleTimeString()}
        </span>
      </div>
    </header>
  );
}
