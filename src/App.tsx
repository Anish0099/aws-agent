import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import EC2Page from './pages/EC2Page';
import S3Page from './pages/S3Page';
import LambdaPage from './pages/LambdaPage';
import RDSPage from './pages/RDSPage';
import ECSPage from './pages/ECSPage';
import { useState, useCallback, useEffect, useRef } from 'react';
import './index.css';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setRefreshKey(k => k + 1);
    setLastUpdated(new Date());
    setTimeout(() => setIsRefreshing(false), 1000);
  }, []);

  useEffect(() => {
    if (autoRefresh) {
      intervalRef.current = setInterval(handleRefresh, 30000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [autoRefresh, handleRefresh]);

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />
        <Header
          lastUpdated={lastUpdated}
          onRefresh={handleRefresh}
          isRefreshing={isRefreshing}
          autoRefresh={autoRefresh}
          onToggleAutoRefresh={() => setAutoRefresh(prev => !prev)}
        />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard key={refreshKey} />} />
            <Route path="/ec2" element={<EC2Page key={refreshKey} />} />
            <Route path="/s3" element={<S3Page key={refreshKey} />} />
            <Route path="/lambda" element={<LambdaPage key={refreshKey} />} />
            <Route path="/rds" element={<RDSPage key={refreshKey} />} />
            <Route path="/ecs" element={<ECSPage key={refreshKey} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
