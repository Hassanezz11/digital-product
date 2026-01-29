import { useAuth } from '../contexts/AuthContext';

const Debug = () => {
  const { user, isAuthenticated, loading } = useAuth();

  const clearStorage = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h2>Debug Information</h2>

      <div style={{ marginBottom: '20px' }}>
        <h3>Auth State:</h3>
        <pre>Loading: {loading ? 'true' : 'false'}</pre>
        <pre>isAuthenticated: {isAuthenticated ? 'true' : 'false'}</pre>
        <pre>User: {JSON.stringify(user, null, 2)}</pre>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>LocalStorage:</h3>
        <pre>Token: {localStorage.getItem('token') || 'null'}</pre>
        <pre>User: {localStorage.getItem('user') || 'null'}</pre>
      </div>

      <button
        onClick={clearStorage}
        style={{
          padding: '10px 20px',
          backgroundColor: '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Clear Storage & Reload
      </button>
    </div>
  );
};

export default Debug;
