import React, { useState, useEffect, cloneElement, Children } from 'react';
import styles from '../styles/ReactPatterns.module.css';

// Higher-Order Component (HOC) Pattern
const withLoading = (WrappedComponent) => {
  return function WithLoadingComponent(props) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const timer = setTimeout(() => setLoading(false), 2000);
      return () => clearTimeout(timer);
    }, []);

    if (loading) {
      return (
        <div className={styles.loadingSpinner}>
          <div className={styles.spinner}></div>
          <p>Loading...</p>
        </div>
      );
    }

    return <WrappedComponent {...props} />;
  };
};

const withAuth = (WrappedComponent) => {
  return function WithAuthComponent(props) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
      // Simulate auth check
      const timer = setTimeout(() => setIsAuthenticated(true), 1000);
      return () => clearTimeout(timer);
    }, []);

    if (!isAuthenticated) {
      return (
        <div className={styles.authRequired}>
          <h3>🔒 Authentication Required</h3>
          <p>Please log in to access this content.</p>
          <button onClick={() => setIsAuthenticated(true)}>
            Simulate Login
          </button>
        </div>
      );
    }

    return <WrappedComponent {...props} />;
  };
};

// Components to wrap with HOCs
const UserProfile = ({ name = "John Doe" }) => (
  <div className={styles.userProfile}>
    <h3>User Profile</h3>
    <p>Welcome, {name}!</p>
    <p>This component is wrapped with HOCs for loading and authentication.</p>
  </div>
);

const EnhancedUserProfile = withAuth(withLoading(UserProfile));

// Render Props Pattern
class DataFetcher extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      data: null,
      loading: true,
      error: null
    };
  }

  componentDidMount() {
    this.fetchData();
  }

  fetchData = async () => {
    try {
      this.setState({ loading: true });
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      const mockData = {
        users: [
          { id: 1, name: 'Alice', email: 'alice@example.com' },
          { id: 2, name: 'Bob', email: 'bob@example.com' },
          { id: 3, name: 'Charlie', email: 'charlie@example.com' }
        ]
      };
      this.setState({ data: mockData, loading: false });
    } catch (error) {
      this.setState({ error: error.message, loading: false });
    }
  };

  render() {
    return this.props.render(this.state);
  }
}

// Function as Children Pattern
const Toggle = ({ children }) => {
  const [isOn, setIsOn] = useState(false);
  
  const toggle = () => setIsOn(!isOn);
  
  return children({ isOn, toggle });
};

// Compound Components Pattern
const Accordion = ({ children, allowMultiple = false }) => {
  const [openItems, setOpenItems] = useState(new Set());

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems);
    
    if (allowMultiple) {
      if (newOpenItems.has(index)) {
        newOpenItems.delete(index);
      } else {
        newOpenItems.add(index);
      }
    } else {
      if (newOpenItems.has(index)) {
        newOpenItems.clear();
      } else {
        newOpenItems.clear();
        newOpenItems.add(index);
      }
    }
    
    setOpenItems(newOpenItems);
  };

  return (
    <div className={styles.accordion}>
      {Children.map(children, (child, index) =>
        cloneElement(child, {
          isOpen: openItems.has(index),
          onToggle: () => toggleItem(index),
          index
        })
      )}
    </div>
  );
};

const AccordionItem = ({ title, children, isOpen, onToggle }) => (
  <div className={styles.accordionItem}>
    <div 
      className={styles.accordionHeader}
      onClick={onToggle}
    >
      <h4>{title}</h4>
      <span className={`${styles.accordionIcon} ${isOpen ? styles.open : ''}`}>
        ▼
      </span>
    </div>
    {isOpen && (
      <div className={styles.accordionContent}>
        {children}
      </div>
    )}
  </div>
);

// Controlled vs Uncontrolled Components
const ControlledInput = () => {
  const [value, setValue] = useState('');
  
  return (
    <div className={styles.inputExample}>
      <h4>Controlled Component</h4>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Controlled input"
      />
      <p>Value: {value}</p>
    </div>
  );
};

const UncontrolledInput = () => {
  const inputRef = React.useRef();
  const [displayValue, setDisplayValue] = useState('');
  
  const handleSubmit = () => {
    setDisplayValue(inputRef.current.value);
  };
  
  return (
    <div className={styles.inputExample}>
      <h4>Uncontrolled Component</h4>
      <input
        ref={inputRef}
        type="text"
        defaultValue="Default value"
        placeholder="Uncontrolled input"
      />
      <button onClick={handleSubmit}>Get Value</button>
      <p>Value: {displayValue}</p>
    </div>
  );
};

// Provider Pattern
const ThemeContext = React.createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [primaryColor, setPrimaryColor] = useState('#007bff');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  const value = {
    theme,
    primaryColor,
    toggleTheme,
    setPrimaryColor
  };
  
  return (
    <ThemeContext.Provider value={value}>
      <div className={`${styles.themeProvider} ${styles[theme]}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

const ThemeConsumer = () => {
  const { theme, primaryColor, toggleTheme, setPrimaryColor } = React.useContext(ThemeContext);
  
  return (
    <div className={styles.themeConsumer}>
      <h4>Theme Consumer</h4>
      <p>Current theme: {theme}</p>
      <p>Primary color: {primaryColor}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <input
        type="color"
        value={primaryColor}
        onChange={(e) => setPrimaryColor(e.target.value)}
      />
    </div>
  );
};

// Observer Pattern with Custom Hook
const useObserver = () => {
  const [observers, setObservers] = useState([]);
  const [data, setData] = useState(null);

  const subscribe = (callback) => {
    setObservers(prev => [...prev, callback]);
    return () => {
      setObservers(prev => prev.filter(obs => obs !== callback));
    };
  };

  const notify = (newData) => {
    setData(newData);
    observers.forEach(callback => callback(newData));
  };

  return { subscribe, notify, data };
};

const ObserverExample = () => {
  const { subscribe, notify } = useObserver();
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const unsubscribe = subscribe((data) => {
      setMessages(prev => [...prev, `Observer received: ${data}`]);
    });
    return unsubscribe;
  }, [subscribe]);

  const sendNotification = () => {
    if (inputValue.trim()) {
      notify(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className={styles.observerExample}>
      <h4>Observer Pattern</h4>
      <div className={styles.observerControls}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter message to broadcast"
        />
        <button onClick={sendNotification}>Notify Observers</button>
      </div>
      <div className={styles.observerMessages}>
        {messages.map((message, index) => (
          <div key={index} className={styles.observerMessage}>
            {message}
          </div>
        ))}
      </div>
    </div>
  );
};

// Main Component
const ReactPatterns = () => {
  return (
    <div className={styles.container}>
      <h1>Advanced React Patterns</h1>
      
      <div className={styles.section}>
        <h2>Higher-Order Components (HOCs)</h2>
        <p>HOCs are functions that take a component and return a new component with additional functionality.</p>
        <EnhancedUserProfile name="Jane Smith" />
        
        <div className={styles.codeExample}>
          <h3>HOC Example</h3>
          <pre>{`
const withLoading = (WrappedComponent) => {
  return function WithLoadingComponent(props) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const timer = setTimeout(() => setLoading(false), 2000);
      return () => clearTimeout(timer);
    }, []);

    if (loading) {
      return <LoadingSpinner />;
    }

    return <WrappedComponent {...props} />;
  };
};

const EnhancedComponent = withLoading(MyComponent);
          `}</pre>
        </div>
      </div>

      <div className={styles.section}>
        <h2>Render Props Pattern</h2>
        <p>A technique for sharing code between components using a prop whose value is a function.</p>
        
        <DataFetcher
          render={({ data, loading, error }) => (
            <div className={styles.renderPropsExample}>
              {loading && <p>Loading users...</p>}
              {error && <p>Error: {error}</p>}
              {data && (
                <div>
                  <h4>Users ({data.users.length})</h4>
                  <ul>
                    {data.users.map(user => (
                      <li key={user.id}>{user.name} - {user.email}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        />

        <div className={styles.codeExample}>
          <h3>Render Props Example</h3>
          <pre>{`
<DataFetcher
  render={({ data, loading, error }) => (
    <div>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {data && <UserList users={data.users} />}
    </div>
  )}
/>
          `}</pre>
        </div>
      </div>

      <div className={styles.section}>
        <h2>Function as Children Pattern</h2>
        <p>Similar to render props, but uses the children prop as a function.</p>
        
        <Toggle>
          {({ isOn, toggle }) => (
            <div className={styles.toggleExample}>
              <h4>Toggle State: {isOn ? 'ON' : 'OFF'}</h4>
              <button onClick={toggle}>
                {isOn ? 'Turn Off' : 'Turn On'}
              </button>
              <div className={`${styles.toggleIndicator} ${isOn ? styles.on : styles.off}`}>
                {isOn ? '🟢' : '🔴'}
              </div>
            </div>
          )}
        </Toggle>
      </div>

      <div className={styles.section}>
        <h2>Compound Components Pattern</h2>
        <p>Components that work together to form a complete UI pattern.</p>
        
        <Accordion allowMultiple={false}>
          <AccordionItem title="What is React?">
            <p>React is a JavaScript library for building user interfaces, particularly web applications.</p>
          </AccordionItem>
          <AccordionItem title="What are React Patterns?">
            <p>React patterns are reusable solutions to common problems in React development.</p>
          </AccordionItem>
          <AccordionItem title="Why use patterns?">
            <p>Patterns help create maintainable, scalable, and reusable code.</p>
          </AccordionItem>
        </Accordion>
      </div>

      <div className={styles.section}>
        <h2>Controlled vs Uncontrolled Components</h2>
        <div className={styles.inputComparison}>
          <ControlledInput />
          <UncontrolledInput />
        </div>
      </div>

      <div className={styles.section}>
        <h2>Provider Pattern</h2>
        <p>Use React Context to provide data to deeply nested components.</p>
        
        <ThemeProvider>
          <ThemeConsumer />
        </ThemeProvider>
      </div>

      <div className={styles.section}>
        <h2>Observer Pattern</h2>
        <p>Implement the observer pattern for event-driven communication.</p>
        <ObserverExample />
      </div>

      <div className={styles.bestPractices}>
        <h2>Pattern Selection Guide</h2>
        <div className={styles.practiceGrid}>
          <div className={styles.practiceCard}>
            <h3>🔧 HOCs</h3>
            <p><strong>Use when:</strong> You need to enhance multiple components with the same logic</p>
            <p><strong>Examples:</strong> Authentication, logging, data fetching</p>
          </div>
          
          <div className={styles.practiceCard}>
            <h3>🎯 Render Props</h3>
            <p><strong>Use when:</strong> You need flexible component composition</p>
            <p><strong>Examples:</strong> Data fetching, mouse tracking, form handling</p>
          </div>
          
          <div className={styles.practiceCard}>
            <h3>🧩 Compound Components</h3>
            <p><strong>Use when:</strong> Building complex UI components with multiple parts</p>
            <p><strong>Examples:</strong> Modals, accordions, tabs, dropdowns</p>
          </div>
          
          <div className={styles.practiceCard}>
            <h3>🌐 Provider Pattern</h3>
            <p><strong>Use when:</strong> Sharing state across many components</p>
            <p><strong>Examples:</strong> Theme, authentication, language settings</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReactPatterns;
