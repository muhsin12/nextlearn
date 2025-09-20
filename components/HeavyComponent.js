import React, { useState, useEffect } from 'react';

// Simulate a heavy component that takes time to render
const HeavyComponent = ({ data = [] }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [processedData, setProcessedData] = useState([]);

  useEffect(() => {
    // Simulate heavy computation
    const timer = setTimeout(() => {
      const processed = data.map((item, index) => ({
        id: index,
        value: item,
        computed: Math.pow(item, 2),
        fibonacci: fibonacci(Math.min(item, 35)), // Limit to prevent infinite computation
        timestamp: new Date().toISOString()
      }));
      setProcessedData(processed);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [data]);

  // Expensive fibonacci calculation
  const fibonacci = (n) => {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
  };

  if (isLoading) {
    return (
      <div style={{ 
        padding: '2rem', 
        textAlign: 'center',
        background: '#f8fafc',
        borderRadius: '8px',
        border: '1px solid #e2e8f0'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '4px solid #e2e8f0',
          borderTop: '4px solid #2563eb',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 1rem'
        }}></div>
        <p>Loading heavy component...</p>
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{
      padding: '1.5rem',
      background: 'white',
      borderRadius: '8px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    }}>
      <h3 style={{ 
        color: '#1e293b', 
        marginBottom: '1rem',
        fontSize: '1.2rem',
        fontWeight: '600'
      }}>
        🔥 Heavy Component Results
      </h3>
      
      <p style={{ 
        color: '#64748b', 
        marginBottom: '1rem',
        fontSize: '0.9rem'
      }}>
        Processed {processedData.length} items with expensive calculations
      </p>

      <div style={{
        maxHeight: '300px',
        overflowY: 'auto',
        border: '1px solid #e2e8f0',
        borderRadius: '6px'
      }}>
        {processedData.map((item) => (
          <div
            key={item.id}
            style={{
              padding: '0.75rem',
              borderBottom: '1px solid #f1f5f9',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div>
              <strong>Value: {item.value}</strong>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                Square: {item.computed} | Fib: {item.fibonacci}
              </div>
            </div>
            <div style={{ fontSize: '0.7rem', color: '#9ca3af' }}>
              {new Date(item.timestamp).toLocaleTimeString()}
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '1rem',
        padding: '0.75rem',
        background: '#f0fdf4',
        border: '1px solid #bbf7d0',
        borderRadius: '6px',
        fontSize: '0.9rem',
        color: '#059669'
      }}>
        ✅ Component loaded successfully after heavy computation
      </div>
    </div>
  );
};

export default HeavyComponent;
