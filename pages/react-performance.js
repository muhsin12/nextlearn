import React, { useState, useEffect, useCallback, useMemo, useRef, Suspense, lazy } from 'react';
import Link from 'next/link';
import styles from '../styles/ReactPerformance.module.css';

// Lazy loaded components
const HeavyComponent = lazy(() => import('../components/HeavyComponent'));
const ChartComponent = lazy(() => import('../components/ChartComponent'));

// Virtual scrolling hook
const useVirtualScrolling = (items, itemHeight, containerHeight) => {
  const [scrollTop, setScrollTop] = useState(0);
  const [containerRef, setContainerRef] = useState(null);

  const visibleStart = Math.floor(scrollTop / itemHeight);
  const visibleEnd = Math.min(
    visibleStart + Math.ceil(containerHeight / itemHeight) + 1,
    items.length
  );

  const visibleItems = items.slice(visibleStart, visibleEnd).map((item, index) => ({
    ...item,
    index: visibleStart + index
  }));

  const totalHeight = items.length * itemHeight;
  const offsetY = visibleStart * itemHeight;

  return {
    visibleItems,
    totalHeight,
    offsetY,
    containerRef,
    setContainerRef,
    setScrollTop
  };
};

// Memoized expensive calculation
const ExpensiveCalculation = React.memo(({ number, multiplier }) => {
  const result = useMemo(() => {
    console.log('Performing expensive calculation...');
    let sum = 0;
    for (let i = 0; i < number * 1000; i++) {
      sum += Math.sqrt(i) * multiplier;
    }
    return sum;
  }, [number, multiplier]);

  return (
    <div className={styles.calculationResult}>
      <h4>Expensive Calculation Result</h4>
      <p>Input: {number} × {multiplier}</p>
      <p>Result: {result.toFixed(2)}</p>
    </div>
  );
});

// Virtualized list component
const VirtualizedList = ({ items }) => {
  const containerHeight = 400;
  const itemHeight = 50;
  
  const {
    visibleItems,
    totalHeight,
    offsetY,
    setContainerRef,
    setScrollTop
  } = useVirtualScrolling(items, itemHeight, containerHeight);

  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop);
  };

  return (
    <div className={styles.virtualizedContainer}>
      <h4>Virtualized List ({items.length} items)</h4>
      <div
        ref={setContainerRef}
        className={styles.virtualizedList}
        style={{ height: containerHeight }}
        onScroll={handleScroll}
      >
        <div style={{ height: totalHeight, position: 'relative' }}>
          <div style={{ transform: `translateY(${offsetY}px)` }}>
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className={styles.virtualizedItem}
                style={{ height: itemHeight }}
              >
                <span>Item {item.index + 1}: {item.name}</span>
                <small>ID: {item.id}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Debounced search component
const DebouncedSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const debounceRef = useRef();

  const performSearch = useCallback(async (term) => {
    if (!term.trim()) {
      setResults([]);
      return;
    }

    setIsSearching(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockResults = Array.from({ length: 10 }, (_, i) => ({
      id: i,
      title: `Search result ${i + 1} for "${term}"`,
      description: `This is a description for result ${i + 1}`
    }));
    
    setResults(mockResults);
    setIsSearching(false);
  }, []);

  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      performSearch(searchTerm);
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [searchTerm, performSearch]);

  return (
    <div className={styles.searchContainer}>
      <h4>Debounced Search</h4>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search with debouncing..."
        className={styles.searchInput}
      />
      
      {isSearching && <div className={styles.searchSpinner}>Searching...</div>}
      
      <div className={styles.searchResults}>
        {results.map(result => (
          <div key={result.id} className={styles.searchResult}>
            <h5>{result.title}</h5>
            <p>{result.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Intersection Observer hook for lazy loading
const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [element, setElement] = useState(null);

  useEffect(() => {
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, options);

    observer.observe(element);

    return () => observer.disconnect();
  }, [element, options]);

  return [setElement, isIntersecting];
};

// Lazy loaded image component
const LazyImage = ({ src, alt, placeholder }) => {
  const [setRef, isVisible] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '50px'
  });
  const [loaded, setLoaded] = useState(false);

  return (
    <div ref={setRef} className={styles.lazyImageContainer}>
      {isVisible && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setLoaded(true)}
          className={`${styles.lazyImage} ${loaded ? styles.loaded : ''}`}
        />
      )}
      {!isVisible && (
        <div className={styles.imagePlaceholder}>
          {placeholder || 'Loading...'}
        </div>
      )}
    </div>
  );
};

// Performance monitoring hook
const usePerformanceMonitor = () => {
  const [metrics, setMetrics] = useState({
    renderCount: 0,
    lastRenderTime: 0,
    averageRenderTime: 0
  });

  const startTime = useRef();
  const renderTimes = useRef([]);

  useEffect(() => {
    startTime.current = performance.now();
  }, []); // Empty dependency array - run only on mount

  useEffect(() => {
    const endTime = performance.now();
    const renderTime = endTime - startTime.current;
    
    renderTimes.current.push(renderTime);
    if (renderTimes.current.length > 10) {
      renderTimes.current.shift();
    }

    const averageTime = renderTimes.current.reduce((a, b) => a + b, 0) / renderTimes.current.length;

    setMetrics(prev => ({
      renderCount: prev.renderCount + 1,
      lastRenderTime: renderTime,
      averageRenderTime: averageTime
    }));
  }, []); // Empty dependency array - run only on mount

  return metrics;
};

// Memory usage monitor
const MemoryMonitor = () => {
  const [memoryInfo, setMemoryInfo] = useState(null);

  useEffect(() => {
    const updateMemoryInfo = () => {
      if ('memory' in performance) {
        setMemoryInfo({
          usedJSHeapSize: (performance.memory.usedJSHeapSize / 1048576).toFixed(2),
          totalJSHeapSize: (performance.memory.totalJSHeapSize / 1048576).toFixed(2),
          jsHeapSizeLimit: (performance.memory.jsHeapSizeLimit / 1048576).toFixed(2)
        });
      }
    };

    updateMemoryInfo();
    const interval = setInterval(updateMemoryInfo, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!memoryInfo) {
    return <div>Memory monitoring not available in this browser</div>;
  }

  return (
    <div className={styles.memoryMonitor}>
      <h4>Memory Usage</h4>
      <div className={styles.memoryStats}>
        <div className={styles.memoryStat}>
          <span>Used:</span>
          <span>{memoryInfo.usedJSHeapSize} MB</span>
        </div>
        <div className={styles.memoryStat}>
          <span>Total:</span>
          <span>{memoryInfo.totalJSHeapSize} MB</span>
        </div>
        <div className={styles.memoryStat}>
          <span>Limit:</span>
          <span>{memoryInfo.jsHeapSizeLimit} MB</span>
        </div>
      </div>
    </div>
  );
};

// Main component
const ReactPerformance = () => {
  const [calculationNumber, setCalculationNumber] = useState(100);
  const [multiplier, setMultiplier] = useState(1);
  const [showHeavyComponent, setShowHeavyComponent] = useState(false);
  const [listSize, setListSize] = useState(1000);

  const metrics = usePerformanceMonitor();

  // Generate large list for virtualization
  const largeList = useMemo(() => 
    Array.from({ length: listSize }, (_, i) => ({
      id: i,
      name: `Item ${i + 1}`,
      value: Math.random() * 1000
    }))
  , [listSize]);

  // Memoized expensive operation
  const expensiveValue = useMemo(() => {
    console.log('Computing expensive value...');
    return calculationNumber * multiplier * Math.PI;
  }, [calculationNumber, multiplier]);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>⚡ React Performance Optimization</h1>
      <p className={styles.subtitle}>
        Learn advanced techniques to optimize React applications for better performance, 
        reduced bundle sizes, and improved user experience.
      </p>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>📊 Real-Time Performance Dashboard</h2>
        <p>
          <strong>What you're seeing:</strong> This dashboard monitors the actual performance of this page in real-time. 
          Watch how the metrics change as you interact with different components.
        </p>
        <div className={styles.explanationBox}>
          <h4>🔍 Understanding the Metrics:</h4>
          <ul>
            <li><strong>Render Count:</strong> How many times React has re-rendered this component</li>
            <li><strong>Last Render Time:</strong> Duration of the most recent render (lower is better)</li>
            <li><strong>Average Render Time:</strong> Average performance over the last 10 renders</li>
            <li><strong>Memory Usage:</strong> JavaScript heap memory consumption in your browser</li>
          </ul>
        </div>
        
        <div className={styles.metricsGrid}>
          <div className={styles.metric}>
            <div className={styles.metricValue}>{metrics.renderCount}</div>
            <div className={styles.metricLabel}>Render Count</div>
          </div>
          <div className={styles.metric}>
            <div className={styles.metricValue}>{metrics.lastRenderTime.toFixed(2)}ms</div>
            <div className={styles.metricLabel}>Last Render</div>
          </div>
          <div className={styles.metric}>
            <div className={styles.metricValue}>{metrics.averageRenderTime.toFixed(2)}ms</div>
            <div className={styles.metricLabel}>Average Render</div>
          </div>
        </div>
        <MemoryMonitor />
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>🧮 1. Memoization with useMemo & React.memo</h2>
        <div className={styles.explanationBox}>
          <h4>💡 What is Memoization?</h4>
          <p>
            Memoization is a technique that stores the results of expensive function calls and returns 
            the cached result when the same inputs occur again. In React, this prevents unnecessary 
            recalculations and re-renders.
          </p>
          <h4>🎯 Try This:</h4>
          <ol>
            <li>Open your browser's console to see when calculations actually run</li>
            <li>Change the numbers below and watch the console</li>
            <li>Notice that calculations only run when the values actually change</li>
            <li>Try changing the same value multiple times - no extra calculations!</li>
          </ol>
        </div>
        
        <div className={styles.controls}>
          <label>
            Number (affects both calculations):
            <input
              type="number"
              value={calculationNumber}
              onChange={(e) => setCalculationNumber(Number(e.target.value))}
              min="1"
              max="1000"
            />
          </label>
          <label>
            Multiplier (affects both calculations):
            <input
              type="number"
              value={multiplier}
              onChange={(e) => setMultiplier(Number(e.target.value))}
              min="1"
              max="10"
              step="0.1"
            />
          </label>
        </div>

        <div className={styles.card}>
          <h4>Simple useMemo Example:</h4>
          <p>This value is calculated using <code>useMemo</code> and only recalculates when dependencies change:</p>
          <div className={styles.resultDisplay}>
            <strong>Memoized Value: {expensiveValue.toFixed(4)}</strong>
          </div>
          <div className={styles.codeBlock}>
            {`const expensiveValue = useMemo(() => {
  console.log('Computing expensive value...');
  return calculationNumber * multiplier * Math.PI;
}, [calculationNumber, multiplier]);`}
          </div>
        </div>

        <ExpensiveCalculation number={calculationNumber} multiplier={multiplier} />
        
        <div className={styles.explanationBox}>
          <h4>🔍 What Just Happened?</h4>
          <p>
            The <code>ExpensiveCalculation</code> component above uses both <code>React.memo</code> and <code>useMemo</code>:
          </p>
          <ul>
            <li><strong>React.memo:</strong> Prevents the component from re-rendering if props haven't changed</li>
            <li><strong>useMemo:</strong> Prevents the expensive calculation from running if dependencies haven't changed</li>
            <li>Check the console to see when the calculation actually runs vs when the component renders</li>
          </ul>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>📦 2. Code Splitting & Lazy Loading</h2>
        <div className={styles.explanationBox}>
          <h4>💡 What is Code Splitting?</h4>
          <p>
            Code splitting allows you to split your code into smaller chunks that are loaded on demand. 
            This reduces the initial bundle size and improves page load times.
          </p>
          <h4>🎯 Try This:</h4>
          <ol>
            <li>Open your browser's Network tab in DevTools</li>
            <li>Click the button below to load the heavy component</li>
            <li>Watch for new JavaScript files being downloaded</li>
            <li>Notice the loading state while the component is being fetched</li>
          </ol>
        </div>
        
        <div className={styles.card}>
          <h4>Dynamic Import Example:</h4>
          <div className={styles.codeBlock}>
            {`// Component is loaded only when needed
const HeavyComponent = lazy(() => import('../components/HeavyComponent'));

// Wrap with Suspense for loading state
<Suspense fallback={<div>Loading...</div>}>
  <HeavyComponent />
</Suspense>`}
          </div>
        </div>

        <button
          onClick={() => setShowHeavyComponent(!showHeavyComponent)}
          className={styles.button}
        >
          {showHeavyComponent ? 'Hide' : 'Show'} Heavy Component
        </button>

        {showHeavyComponent && (
          <Suspense fallback={<div className={styles.loading}>
            <div className={styles.spinner}></div>
            Loading heavy component with expensive calculations...
          </div>}>
            <HeavyComponent data={[1, 2, 3, 4, 5]} />
          </Suspense>
        )}

        <div className={styles.explanationBox}>
          <h4>🔍 What Just Happened?</h4>
          <ul>
            <li><strong>Dynamic Import:</strong> The component code is downloaded only when you click the button</li>
            <li><strong>Suspense Boundary:</strong> Shows a loading state while the component is being fetched</li>
            <li><strong>Bundle Splitting:</strong> This component is in a separate JavaScript chunk</li>
            <li><strong>Performance Benefit:</strong> Users don't download this code unless they need it</li>
          </ul>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>📜 3. Virtual Scrolling</h2>
        <div className={styles.explanationBox}>
          <h4>💡 What is Virtual Scrolling?</h4>
          <p>
            Virtual scrolling renders only the visible items in a large list, dramatically improving performance 
            when dealing with thousands of items. Instead of creating DOM nodes for all items, it only renders 
            what's currently in the viewport.
          </p>
          <h4>🎯 Try This:</h4>
          <ol>
            <li>Set the list size to 10,000 items and scroll through the list</li>
            <li>Open DevTools and inspect the DOM - you'll see only ~10 items rendered</li>
            <li>Compare this to a regular list that would create 10,000 DOM nodes</li>
            <li>Notice how smooth the scrolling remains even with massive datasets</li>
          </ol>
        </div>
        
        <div className={styles.controls}>
          <label>
            List Size (try 10,000!):
            <input
              type="number"
              value={listSize}
              onChange={(e) => setListSize(Number(e.target.value))}
              min="100"
              max="10000"
              step="100"
              className={styles.input}
            />
          </label>
        </div>

        <div className={styles.card}>
          <h4>Virtual Scrolling Implementation:</h4>
          <div className={styles.codeBlock}>
            {`// Only render visible items based on scroll position
const visibleStart = Math.floor(scrollTop / itemHeight);
const visibleEnd = Math.min(
  visibleStart + Math.ceil(containerHeight / itemHeight) + 1,
  items.length
);

const visibleItems = items.slice(visibleStart, visibleEnd);`}
          </div>
        </div>

        <VirtualizedList items={largeList} />

        <div className={styles.explanationBox}>
          <h4>🔍 Performance Benefits:</h4>
          <ul>
            <li><strong>DOM Efficiency:</strong> Only ~10 DOM nodes instead of {listSize.toLocaleString()}</li>
            <li><strong>Memory Usage:</strong> Constant memory usage regardless of list size</li>
            <li><strong>Scroll Performance:</strong> Smooth scrolling even with massive datasets</li>
            <li><strong>Render Speed:</strong> Initial render time stays constant</li>
          </ul>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>🔍 4. Debounced Search</h2>
        <div className={styles.explanationBox}>
          <h4>💡 What is Debouncing?</h4>
          <p>
            Debouncing delays the execution of a function until after a specified time has passed since 
            the last time it was invoked. This prevents excessive API calls when users type quickly.
          </p>
          <h4>🎯 Try This:</h4>
          <ol>
            <li>Open your browser's Network tab in DevTools</li>
            <li>Type quickly in the search box below</li>
            <li>Notice that API calls only happen after you stop typing for 300ms</li>
            <li>Without debouncing, each keystroke would trigger an API call!</li>
          </ol>
        </div>

        <div className={styles.card}>
          <h4>Debouncing Implementation:</h4>
          <div className={styles.codeBlock}>
            {`useEffect(() => {
  clearTimeout(debounceRef.current);
  debounceRef.current = setTimeout(() => {
    performSearch(searchTerm);
  }, 300); // Wait 300ms after user stops typing

  return () => clearTimeout(debounceRef.current);
}, [searchTerm, performSearch]);`}
          </div>
        </div>

        <DebouncedSearch />

        <div className={styles.explanationBox}>
          <h4>🔍 Performance Benefits:</h4>
          <ul>
            <li><strong>Reduced API Calls:</strong> From potentially 100s of calls to just 1</li>
            <li><strong>Better UX:</strong> No flickering results while typing</li>
            <li><strong>Server Load:</strong> Dramatically reduces server requests</li>
            <li><strong>Bandwidth:</strong> Saves data for mobile users</li>
          </ul>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>🖼️ 5. Lazy Image Loading</h2>
        <div className={styles.explanationBox}>
          <h4>💡 What is Lazy Loading?</h4>
          <p>
            Lazy loading defers the loading of images until they're about to enter the viewport. 
            This dramatically improves initial page load times and saves bandwidth.
          </p>
          <h4>🎯 Try This:</h4>
          <ol>
            <li>Open your browser's Network tab in DevTools</li>
            <li>Scroll down slowly through the images below</li>
            <li>Watch images load only when they come into view</li>
            <li>Notice the placeholder effect before images load</li>
          </ol>
        </div>

        <div className={styles.card}>
          <h4>Intersection Observer Implementation:</h4>
          <div className={styles.codeBlock}>
            {`const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, options);
    
    if (element) observer.observe(element);
    return () => observer.disconnect();
  }, [element, options]);
};`}
          </div>
        </div>
        
        <div className={styles.imageGrid}>
          {Array.from({ length: 6 }, (_, i) => (
            <LazyImage
              key={i}
              src={`https://picsum.photos/300/200?random=${i}`}
              alt={`Lazy loaded image ${i + 1}`}
              placeholder={`Image ${i + 1}`}
            />
          ))}
        </div>

        <div className={styles.explanationBox}>
          <h4>🔍 Performance Benefits:</h4>
          <ul>
            <li><strong>Faster Initial Load:</strong> Only loads images that are visible</li>
            <li><strong>Bandwidth Savings:</strong> Users don't download images they never see</li>
            <li><strong>Better Core Web Vitals:</strong> Improves LCP (Largest Contentful Paint)</li>
            <li><strong>Mobile Friendly:</strong> Especially important for mobile users with limited data</li>
          </ul>
        </div>
      </div>

      <div className={styles.practiceSection}>
        <h2 className={styles.practiceTitle}>🎓 Performance Best Practices Reference</h2>
        <p className={styles.practiceSubtitle}>
          Quick reference guide for React performance optimization techniques
        </p>
        
        <div className={styles.practiceGrid}>
          <div className={styles.practiceCard}>
            <h3>🚀 React.memo</h3>
            <p>Prevent unnecessary re-renders of functional components when props haven't changed</p>
            <code>const MyComponent = React.memo(Component);</code>
          </div>
          
          <div className={styles.practiceCard}>
            <h3>🎯 useCallback</h3>
            <p>Memoize functions to prevent child components from re-rendering unnecessarily</p>
            <code>const memoizedCallback = useCallback(fn, deps);</code>
          </div>
          
          <div className={styles.practiceCard}>
            <h3>💾 useMemo</h3>
            <p>Memoize expensive calculations to avoid recalculating on every render</p>
            <code>const memoizedValue = useMemo(() =&gt; compute(), deps);</code>
          </div>
          
          <div className={styles.practiceCard}>
            <h3>📦 Code Splitting</h3>
            <p>Split code into smaller chunks that load on demand</p>
            <code>const Component = lazy(() =&gt; import('./Component'));</code>
          </div>
          
          <div className={styles.practiceCard}>
            <h3>🔍 Profiling</h3>
            <p>Use React DevTools Profiler to identify performance bottlenecks</p>
            <code>React.Profiler onRender callback</code>
          </div>
          
          <div className={styles.practiceCard}>
            <h3>⚡ Bundle Analysis</h3>
            <p>Analyze bundle size and optimize imports to reduce load times</p>
            <code>npm run build -- --analyze</code>
          </div>

          <div className={styles.practiceCard}>
            <h3>📜 Virtual Scrolling</h3>
            <p>Render only visible items in large lists to maintain performance</p>
            <code>Only render items in viewport + buffer</code>
          </div>

          <div className={styles.practiceCard}>
            <h3>🖼️ Lazy Loading</h3>
            <p>Load images and components only when they enter the viewport</p>
            <code>IntersectionObserver + dynamic imports</code>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>✅ Performance Optimization Checklist</h2>
        <div className={styles.explanationBox}>
          <p>
            Use this checklist to ensure you're following React performance best practices in your applications:
          </p>
        </div>
        
        <div className={styles.grid}>
          <div className={styles.card}>
            <h4>🔧 Component Optimization</h4>
            <ul>
              <li>✅ Use React.memo for components that render often with same props</li>
              <li>✅ Implement useCallback for functions passed to child components</li>
              <li>✅ Use useMemo for expensive calculations</li>
              <li>✅ Avoid creating objects/arrays in render methods</li>
            </ul>
          </div>

          <div className={styles.card}>
            <h4>📦 Bundle Optimization</h4>
            <ul>
              <li>✅ Implement code splitting with React.lazy and Suspense</li>
              <li>✅ Use dynamic imports for large libraries</li>
              <li>✅ Analyze bundle size regularly</li>
              <li>✅ Remove unused dependencies</li>
            </ul>
          </div>

          <div className={styles.card}>
            <h4>🎨 Rendering Optimization</h4>
            <ul>
              <li>✅ Use virtual scrolling for large lists</li>
              <li>✅ Implement lazy loading for images and components</li>
              <li>✅ Debounce user input to reduce API calls</li>
              <li>✅ Use CSS-in-JS libraries efficiently</li>
            </ul>
          </div>

          <div className={styles.card}>
            <h4>📊 Monitoring & Debugging</h4>
            <ul>
              <li>✅ Monitor performance with React DevTools Profiler</li>
              <li>✅ Use browser DevTools for performance analysis</li>
              <li>✅ Implement performance monitoring in production</li>
              <li>✅ Set up Core Web Vitals tracking</li>
            </ul>
          </div>
        </div>

        <div className={styles.explanationBox}>
          <h4>🚀 Next Steps:</h4>
          <p>
            Now that you've learned these performance optimization techniques, try implementing them in your own React applications. 
            Start with the techniques that will have the biggest impact on your specific use case:
          </p>
          <ul>
            <li><strong>Large Lists:</strong> Implement virtual scrolling</li>
            <li><strong>Heavy Components:</strong> Use code splitting and lazy loading</li>
            <li><strong>Frequent Re-renders:</strong> Add memoization with React.memo and useMemo</li>
            <li><strong>Search Features:</strong> Implement debouncing</li>
          </ul>
        </div>

        <div className={styles.navigationFooter}>
          <div className={styles.footerContent}>
            <h4>🎓 Continue Learning</h4>
            <p>Explore more advanced React concepts:</p>
            <div className={styles.footerLinks}>
              <Link href="/react-advanced-hooks" className={styles.footerLink}>
                🪝 Advanced React Hooks
              </Link>
              <Link href="/react-patterns" className={styles.footerLink}>
                🎨 React Design Patterns
              </Link>
              <Link href="/" className={styles.footerLink}>
                🏠 Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReactPerformance;
