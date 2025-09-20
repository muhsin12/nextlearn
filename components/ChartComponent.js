import React, { useState, useEffect, useRef } from 'react';

// Simulate a chart component with canvas rendering
const ChartComponent = ({ data = [], type = 'line', width = 400, height = 200 }) => {
  const canvasRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    // Simulate data processing for chart
    const timer = setTimeout(() => {
      const processed = data.length > 0 ? data : generateSampleData();
      setChartData(processed);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [data]);

  useEffect(() => {
    if (!isLoading && chartData.length > 0) {
      drawChart();
    }
  }, [isLoading, chartData, type]);

  const generateSampleData = () => {
    return Array.from({ length: 20 }, (_, i) => ({
      x: i,
      y: Math.random() * 100 + Math.sin(i * 0.5) * 20 + 50,
      label: `Point ${i + 1}`
    }));
  };

  const drawChart = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Set up chart area
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    // Find data bounds
    const maxY = Math.max(...chartData.map(d => d.y));
    const minY = Math.min(...chartData.map(d => d.y));
    const maxX = chartData.length - 1;
    
    // Draw background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, width, height);
    
    // Draw grid lines
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    
    // Vertical grid lines
    for (let i = 0; i <= 10; i++) {
      const x = padding + (chartWidth / 10) * i;
      ctx.beginPath();
      ctx.moveTo(x, padding);
      ctx.lineTo(x, height - padding);
      ctx.stroke();
    }
    
    // Horizontal grid lines
    for (let i = 0; i <= 5; i++) {
      const y = padding + (chartHeight / 5) * i;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }
    
    // Draw chart based on type
    if (type === 'line') {
      drawLineChart(ctx, chartData, padding, chartWidth, chartHeight, maxX, maxY, minY);
    } else if (type === 'bar') {
      drawBarChart(ctx, chartData, padding, chartWidth, chartHeight, maxY, minY);
    }
    
    // Draw axes
    ctx.strokeStyle = '#374151';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    
    // Add labels
    ctx.fillStyle = '#374151';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Performance Chart', width / 2, 20);
  };

  const drawLineChart = (ctx, data, padding, chartWidth, chartHeight, maxX, maxY, minY) => {
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    data.forEach((point, index) => {
      const x = padding + (point.x / maxX) * chartWidth;
      const y = padding + chartHeight - ((point.y - minY) / (maxY - minY)) * chartHeight;
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    
    ctx.stroke();
    
    // Draw points
    ctx.fillStyle = '#2563eb';
    data.forEach((point) => {
      const x = padding + (point.x / maxX) * chartWidth;
      const y = padding + chartHeight - ((point.y - minY) / (maxY - minY)) * chartHeight;
      
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fill();
    });
  };

  const drawBarChart = (ctx, data, padding, chartWidth, chartHeight, maxY, minY) => {
    const barWidth = chartWidth / data.length * 0.8;
    const barSpacing = chartWidth / data.length * 0.2;
    
    ctx.fillStyle = '#2563eb';
    
    data.forEach((point, index) => {
      const x = padding + index * (barWidth + barSpacing) + barSpacing / 2;
      const barHeight = ((point.y - minY) / (maxY - minY)) * chartHeight;
      const y = padding + chartHeight - barHeight;
      
      ctx.fillRect(x, y, barWidth, barHeight);
    });
  };

  if (isLoading) {
    return (
      <div style={{
        width: `${width}px`,
        height: `${height}px`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: '8px'
      }}>
        <div style={{
          width: '30px',
          height: '30px',
          border: '3px solid #e2e8f0',
          borderTop: '3px solid #2563eb',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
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
      padding: '1rem',
      background: 'white',
      borderRadius: '8px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1rem'
      }}>
        <h3 style={{
          color: '#1e293b',
          fontSize: '1.1rem',
          fontWeight: '600',
          margin: 0
        }}>
          📊 Performance Chart ({type})
        </h3>
        <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
          {chartData.length} data points
        </div>
      </div>
      
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{
          border: '1px solid #e2e8f0',
          borderRadius: '4px',
          display: 'block'
        }}
      />
      
      <div style={{
        marginTop: '0.5rem',
        fontSize: '0.8rem',
        color: '#64748b',
        textAlign: 'center'
      }}>
        Chart rendered with Canvas API for optimal performance
      </div>
    </div>
  );
};

export default ChartComponent;
