function App() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#F5F5F5',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{
        fontSize: '70px',
        fontWeight: 'bold',
        color: '#E11D48',
        marginBottom: '20px',
        textShadow: '3px 3px 10px rgba(0,0,0,0.3)'
      }}>
        EduPhoenix LMS
      </h1>
      
      <p style={{
        fontSize: '32px',
        color: '#000000',
        marginBottom: '40px'
      }}>
        Learning Management System
      </p>
      
      <p style={{
        fontSize: '20px',
        color: '#333',
        textAlign: 'center',
        marginBottom: '50px'
      }}>
        Project Start: 29 Dec 2025<br />
        Tentative End: 1 Feb 2026
      </p>
      
      <div style={{
        padding: '40px 80px',
        backgroundColor: '#FFB800',
        color: '#000000',
        fontSize: '32px',
        fontWeight: 'bold',
        borderRadius: '30px',
        boxShadow: '0 15px 40px rgba(0,0,0,0.4)',
        textAlign: 'center'
      }}>
        Day 0 Victory!<br />
        Perfect Structure + Fresh Setup Complete! 
      </div>
    </div>
  );
}

export default App;