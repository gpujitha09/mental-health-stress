import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import ApiSettings from './components/ApiSettings';
import AnalyzeInput from './components/AnalyzeInput';
import ResultsDashboard from './components/ResultsDashboard';
import { analyzeMentalHealthText } from './utils/ai';

export default function App() {
  const [apiKey, setApiKey] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Load API Key on mount
    const storedKey = localStorage.getItem('MINDSCAN_API_KEY') || '';
    setApiKey(storedKey);
    if (!storedKey) {
      setShowSettings(true);
    }
  }, []);

  const handleSaveApiKey = (key) => {
    setApiKey(key);
    localStorage.setItem('MINDSCAN_API_KEY', key);
    setShowSettings(false);
  };

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    if (!apiKey) {
      setShowSettings(true);
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const parsedResult = await analyzeMentalHealthText(text, apiKey);
      setResult(parsedResult);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setText('');
    setError(null);
  };

  return (
    <Layout onOpenSettings={() => setShowSettings(true)}>
      
      {!result ? (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '40px' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '40px', maxWidth: '600px' }}>
            <h1 style={{ fontSize: '36px', marginBottom: '16px', fontWeight: 700 }}>
              How are you <span style={{ color: 'var(--accent-blue)' }}>feeling</span> today?
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '480px', margin: '0 auto' }}>
              Write freely. MindScan reads between the lines to help detect emotional patterns and stress markers.
            </p>
          </div>

          <div style={{ width: '100%', maxWidth: '800px' }}>
            <AnalyzeInput 
              text={text}
              setText={setText}
              onAnalyze={handleAnalyze}
              loading={loading}
              error={error}
            />
          </div>
          
        </div>
      ) : (
        <div className="animate-fade-in" style={{ width: '100%', maxWidth: '900px', margin: '0 auto' }}>
          <ResultsDashboard result={result} onReset={handleReset} />
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <ApiSettings 
            currentKey={apiKey} 
            onSave={handleSaveApiKey} 
            onClose={() => setShowSettings(false)} 
          />
        </div>
      )}

    </Layout>
  );
}
