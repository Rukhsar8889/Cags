export default function BlockedPage() {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '20px',
      textAlign: 'center',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#dc2626' }}>
        ⚠️ Access Restricted
      </h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '600px' }}>
        Access to this website is not available from your region (Turkey).
      </p>
      <div style={{ 
        backgroundColor: '#fef2f2', 
        padding: '20px', 
        borderRadius: '8px',
        border: '1px solid #fecaca',
        maxWidth: '600px'
      }}>
        <p style={{ marginBottom: '10px' }}>
          If you believe this is an error, please contact support.
        </p>
        <p>
          Your detected country code will be shown in the server logs.
        </p>
      </div>
    </div>
  );
}