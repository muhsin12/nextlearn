import React, { useState, useEffect, useCallback, useMemo, useRef, useReducer, useContext, createContext } from 'react';
import styles from '../styles/ReactAdvanced.module.css';

// Custom Hook Examples
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
};

const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network response was not ok');
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
};

const useCounter = (initialValue = 0) => {
  const [count, setCount] = useState(initialValue);

  const increment = useCallback(() => setCount(c => c + 1), []);
  const decrement = useCallback(() => setCount(c => c - 1), []);
  const reset = useCallback(() => setCount(initialValue), [initialValue]);

  return { count, increment, decrement, reset };
};

// Performance Optimization Examples
const ExpensiveComponent = React.memo(({ value, onUpdate }) => {
  console.log('ExpensiveComponent rendered');
  
  const expensiveCalculation = useMemo(() => {
    console.log('Expensive calculation running...');
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += Math.random();
    }
    return result * value;
  }, [value]);

  return (
    <div className={styles.expensiveComponent}>
      <h4>Expensive Component (React.memo)</h4>
      <p>Value: {value}</p>
      <p>Expensive Calculation Result: {expensiveCalculation.toFixed(2)}</p>
      <button onClick={onUpdate}>Update Parent</button>
    </div>
  );
});

// useCallback Example
const CallbackExample = () => {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([]);

  // Without useCallback - creates new function on every render
  const addItemBad = () => {
    setItems(prev => [...prev, `Item ${prev.length + 1}`]);
  };

  // With useCallback - memoized function
  const addItemGood = useCallback(() => {
    setItems(prev => [...prev, `Item ${prev.length + 1}`]);
  }, []);

  const clearItems = useCallback(() => {
    setItems([]);
  }, []);

  return (
    <div className={styles.callbackExample}>
      <h3>useCallback Example</h3>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment Count</button>
      
      <div className={styles.itemsList}>
        <h4>Items ({items.length}):</h4>
        {items.map((item, index) => (
          <div key={index}>{item}</div>
        ))}
        <button onClick={addItemGood}>Add Item (useCallback)</button>
        <button onClick={clearItems}>Clear Items</button>
      </div>
    </div>
  );
};

// useReducer Example
const todoReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, { id: Date.now(), text: action.payload, completed: false }];
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.payload);
    default:
      return state;
  }
};

const TodoApp = () => {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim()) {
      dispatch({ type: 'ADD_TODO', payload: inputValue });
      setInputValue('');
    }
  };

  return (
    <div className={styles.todoApp}>
      <h3>useReducer Todo App</h3>
      <div className={styles.todoInput}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a todo..."
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>Add</button>
      </div>
      
      <div className={styles.todoList}>
        {todos.map(todo => (
          <div key={todo.id} className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}>
            <span onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}>
              {todo.text}
            </span>
            <button onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Context Example
const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const ThemedComponent = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  
  return (
    <div className={`${styles.themedComponent} ${styles[theme]}`}>
      <h4>Themed Component</h4>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
};

// Main Component
const ReactAdvancedHooks = () => {
  const [name, setName] = useLocalStorage('name', '');
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const { count, increment, decrement, reset } = useCounter(0);
  const [parentUpdateCount, setParentUpdateCount] = useState(0);

  const { data: users, loading, error } = useFetch('/api/users');

  const memoizedValue = useMemo(() => {
    console.log('Computing memoized value...');
    return count * 2 + Math.random();
  }, [count]);

  const handleExpensiveUpdate = useCallback(() => {
    setParentUpdateCount(prev => prev + 1);
  }, []);

  useEffect(() => {
    console.log('Debounced search term:', debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  return (
    <div className={styles.container}>
      <h1>Advanced React Hooks & Patterns</h1>
      
      <div className={styles.section}>
        <h2>Custom Hooks</h2>
        
        <div className={styles.hookExample}>
          <h3>useLocalStorage Hook</h3>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name (saved to localStorage)"
          />
          <p>Stored name: {name}</p>
        </div>

        <div className={styles.hookExample}>
          <h3>useDebounce Hook</h3>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search (debounced by 500ms)"
          />
          <p>Debounced value: {debouncedSearchTerm}</p>
        </div>

        <div className={styles.hookExample}>
          <h3>useCounter Hook</h3>
          <p>Count: {count}</p>
          <div className={styles.buttonGroup}>
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
            <button onClick={reset}>Reset</button>
          </div>
        </div>

        <div className={styles.hookExample}>
          <h3>useFetch Hook</h3>
          {loading && <p>Loading users...</p>}
          {error && <p>Error: {error}</p>}
          {users && (
            <div>
              <p>Loaded {users.length} users</p>
              <ul>
                {users.slice(0, 3).map(user => (
                  <li key={user.id}>{user.name}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className={styles.section}>
        <h2>Performance Optimization</h2>
        
        <div className={styles.hookExample}>
          <h3>useMemo Example</h3>
          <p>Count: {count}</p>
          <p>Memoized Value: {memoizedValue.toFixed(4)}</p>
          <button onClick={increment}>Increment (triggers useMemo)</button>
          <button onClick={() => setParentUpdateCount(prev => prev + 1)}>
            Update Parent (doesn't trigger useMemo)
          </button>
          <p>Parent updates: {parentUpdateCount}</p>
        </div>

        <ExpensiveComponent 
          value={count} 
          onUpdate={handleExpensiveUpdate}
        />

        <CallbackExample />
      </div>

      <div className={styles.section}>
        <h2>useReducer Pattern</h2>
        <TodoApp />
      </div>

      <div className={styles.section}>
        <h2>Context Pattern</h2>
        <ThemeProvider>
          <ThemedComponent />
        </ThemeProvider>
      </div>

      <div className={styles.codeExamples}>
        <h2>Code Examples</h2>
        <div className={styles.codeBlock}>
          <h3>Custom Hook Pattern</h3>
          <pre>{`
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
};
          `}</pre>
        </div>

        <div className={styles.codeBlock}>
          <h3>Performance Optimization</h3>
          <pre>{`
// useMemo - expensive calculations
const expensiveValue = useMemo(() => {
  return heavyCalculation(data);
}, [data]);

// useCallback - memoized functions
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);

// React.memo - component memoization
const MyComponent = React.memo(({ prop1, prop2 }) => {
  return <div>{prop1} {prop2}</div>;
});
          `}</pre>
        </div>
      </div>
    </div>
  );
};

export default ReactAdvancedHooks;
