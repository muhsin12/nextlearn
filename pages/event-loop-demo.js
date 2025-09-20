import { useState, useEffect, useRef } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/EventLoop.module.css'

export default function EventLoopDemo() {
  const [logs, setLogs] = useState([])
  const [isRunning, setIsRunning] = useState(false)
  const [activeExample, setActiveExample] = useState('basic')
  const [callStack, setCallStack] = useState([])
  const [callbackQueue, setCallbackQueue] = useState([])
  const [microtaskQueue, setMicrotaskQueue] = useState([])
  const logRef = useRef(null)

  const clearLogs = () => {
    setLogs([])
    setCallStack([])
    setCallbackQueue([])
    setMicrotaskQueue([])
  }

  const addLog = (message, type = 'log', delay = 0) => {
    setTimeout(() => {
      setLogs(prev => [...prev, { 
        id: Date.now() + Math.random(), 
        message, 
        type, 
        timestamp: new Date().toLocaleTimeString() 
      }])
    }, delay)
  }

  const simulateCallStack = (func) => {
    setCallStack(prev => [...prev, func])
    setTimeout(() => {
      setCallStack(prev => prev.filter(f => f !== func))
    }, 500)
  }

  const simulateCallbackQueue = (func) => {
    setCallbackQueue(prev => [...prev, func])
    setTimeout(() => {
      setCallbackQueue(prev => prev.slice(1))
    }, 1000)
  }

  const simulateMicrotaskQueue = (func) => {
    setMicrotaskQueue(prev => [...prev, func])
    setTimeout(() => {
      setMicrotaskQueue(prev => prev.slice(1))
    }, 800)
  }

  // Basic Event Loop Example
  const runBasicExample = () => {
    if (isRunning) return
    setIsRunning(true)
    clearLogs()

    addLog('🚀 Starting execution...', 'start')
    simulateCallStack('console.log("Start")')
    
    setTimeout(() => {
      simulateCallStack('setTimeout callback')
      simulateCallbackQueue('setTimeout callback')
      addLog('⏰ setTimeout callback', 'callback', 100)
    }, 1000)

    addLog('📝 Synchronous code', 'sync', 200)
    simulateCallStack('console.log("Sync")')
    
    addLog('🏁 End of script', 'end', 400)
    simulateCallStack('console.log("End")')

    setTimeout(() => setIsRunning(false), 2000)
  }

  // Promise Example
  const runPromiseExample = () => {
    if (isRunning) return
    setIsRunning(true)
    clearLogs()

    addLog('🚀 Starting Promise example...', 'start')
    simulateCallStack('console.log("Start")')

    // Promise.resolve
    setTimeout(() => {
      simulateMicrotaskQueue('Promise.resolve')
      addLog('✅ Promise resolved', 'promise', 100)
    }, 500)

    // setTimeout
    setTimeout(() => {
      simulateCallbackQueue('setTimeout')
      addLog('⏰ setTimeout callback', 'callback', 200)
    }, 1000)

    addLog('📝 Synchronous after Promise', 'sync', 300)
    simulateCallStack('console.log("Sync after Promise")')

    setTimeout(() => setIsRunning(false), 2500)
  }

  // Complex Example with multiple async operations
  const runComplexExample = () => {
    if (isRunning) return
    setIsRunning(true)
    clearLogs()

    addLog('🚀 Complex example starting...', 'start')
    
    // Immediate sync code
    simulateCallStack('console.log(1)')
    addLog('1️⃣ Synchronous: 1', 'sync')

    // setTimeout with 0 delay
    setTimeout(() => {
      simulateCallbackQueue('setTimeout(0)')
      addLog('4️⃣ setTimeout(0): 4', 'callback')
    }, 1000)

    // Promise.resolve
    setTimeout(() => {
      simulateMicrotaskQueue('Promise.resolve')
      addLog('3️⃣ Promise.resolve: 3', 'promise')
    }, 500)

    // More sync code
    setTimeout(() => {
      simulateCallStack('console.log(2)')
      addLog('2️⃣ Synchronous: 2', 'sync')
    }, 200)

    // setTimeout with delay
    setTimeout(() => {
      simulateCallbackQueue('setTimeout(100)')
      addLog('5️⃣ setTimeout(100): 5', 'callback')
    }, 1500)

    setTimeout(() => setIsRunning(false), 3000)
  }

  // Async/Await Example
  const runAsyncAwaitExample = () => {
    if (isRunning) return
    setIsRunning(true)
    clearLogs()

    addLog('🚀 Async/Await example...', 'start')
    
    simulateCallStack('async function')
    addLog('📝 Before await', 'sync')

    setTimeout(() => {
      simulateMicrotaskQueue('await Promise')
      addLog('⏳ Awaiting Promise...', 'promise')
    }, 500)

    setTimeout(() => {
      addLog('✅ After await', 'promise', 100)
    }, 1000)

    setTimeout(() => {
      simulateCallStack('console.log("End")')
      addLog('🏁 Function end', 'end')
    }, 1500)

    setTimeout(() => setIsRunning(false), 2500)
  }

  const examples = {
    basic: {
      title: '🔄 Basic Event Loop',
      description: 'Demonstrates the basic event loop with setTimeout',
      code: `console.log('Start');

setTimeout(() => {
  console.log('Timeout callback');
}, 0);

console.log('End');

// Output order:
// Start
// End  
// Timeout callback`,
      run: runBasicExample
    },
    promise: {
      title: '🎯 Promises vs setTimeout',
      description: 'Shows how Promises have higher priority than setTimeout',
      code: `console.log('Start');

Promise.resolve().then(() => {
  console.log('Promise resolved');
});

setTimeout(() => {
  console.log('Timeout callback');
}, 0);

console.log('Sync after Promise');

// Output order:
// Start
// Sync after Promise
// Promise resolved
// Timeout callback`,
      run: runPromiseExample
    },
    complex: {
      title: '🧩 Complex Example',
      description: 'Multiple async operations showing execution order',
      code: `console.log(1);

setTimeout(() => console.log(4), 0);

Promise.resolve().then(() => console.log(3));

console.log(2);

setTimeout(() => console.log(5), 100);

// Output order: 1, 2, 3, 4, 5`,
      run: runComplexExample
    },
    asyncAwait: {
      title: '⚡ Async/Await',
      description: 'How async/await works with the event loop',
      code: `async function example() {
  console.log('Before await');
  
  await Promise.resolve();
  
  console.log('After await');
}

example();
console.log('End');

// Output order:
// Before await
// End
// After await`,
      run: runAsyncAwaitExample
    }
  }

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight
    }
  }, [logs])

  return (
    <div className={styles.container}>
      <Head>
        <title>JavaScript Event Loop Demo - Next.js</title>
        <meta name="description" content="Interactive demonstration of JavaScript Event Loop" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>🔄 JavaScript Event Loop</h1>
        
        <div className={styles.description}>
          <p>
            The Event Loop is the secret behind JavaScript's asynchronous behavior. 
            It manages the execution of code, handles events, and processes callbacks.
          </p>
        </div>

        {/* Event Loop Visualization */}
        <div className={styles.visualization}>
          <h2>🎭 Event Loop Visualization</h2>
          
          <div className={styles.eventLoopDiagram}>
            <div className={styles.callStackSection}>
              <h3>📚 Call Stack</h3>
              <div className={styles.stack}>
                {callStack.map((item, index) => (
                  <div key={index} className={styles.stackItem}>
                    {item}
                  </div>
                ))}
                {callStack.length === 0 && (
                  <div className={styles.emptyStack}>Empty</div>
                )}
              </div>
            </div>

            <div className={styles.queuesSection}>
              <div className={styles.queueContainer}>
                <h3>⚡ Microtask Queue</h3>
                <div className={styles.queue}>
                  {microtaskQueue.map((item, index) => (
                    <div key={index} className={styles.queueItem}>
                      {item}
                    </div>
                  ))}
                  {microtaskQueue.length === 0 && (
                    <div className={styles.emptyQueue}>Empty</div>
                  )}
                </div>
              </div>

              <div className={styles.queueContainer}>
                <h3>📋 Callback Queue</h3>
                <div className={styles.queue}>
                  {callbackQueue.map((item, index) => (
                    <div key={index} className={styles.queueItem}>
                      {item}
                    </div>
                  ))}
                  {callbackQueue.length === 0 && (
                    <div className={styles.emptyQueue}>Empty</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Examples */}
        <div className={styles.examples}>
          <h2>🧪 Interactive Examples</h2>
          
          <div className={styles.exampleTabs}>
            {Object.entries(examples).map(([key, example]) => (
              <button
                key={key}
                onClick={() => setActiveExample(key)}
                className={`${styles.tab} ${activeExample === key ? styles.active : ''}`}
              >
                {example.title}
              </button>
            ))}
          </div>

          <div className={styles.exampleContent}>
            <div className={styles.exampleInfo}>
              <h3>{examples[activeExample].title}</h3>
              <p>{examples[activeExample].description}</p>
              
              <div className={styles.codeBlock}>
                <pre>{examples[activeExample].code}</pre>
              </div>

              <div className={styles.controls}>
                <button 
                  onClick={examples[activeExample].run}
                  disabled={isRunning}
                  className={styles.runButton}
                >
                  {isRunning ? '⏳ Running...' : '▶️ Run Example'}
                </button>
                <button 
                  onClick={clearLogs}
                  className={styles.clearButton}
                >
                  🗑️ Clear Logs
                </button>
              </div>
            </div>

            <div className={styles.outputSection}>
              <h4>📊 Execution Log</h4>
              <div className={styles.logContainer} ref={logRef}>
                {logs.map(log => (
                  <div key={log.id} className={`${styles.logEntry} ${styles[log.type]}`}>
                    <span className={styles.timestamp}>{log.timestamp}</span>
                    <span className={styles.message}>{log.message}</span>
                  </div>
                ))}
                {logs.length === 0 && (
                  <div className={styles.emptyLog}>
                    Click "Run Example" to see execution order
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Concepts Explanation */}
        <div className={styles.concepts}>
          <h2>📚 Key Concepts</h2>
          
          <div className={styles.conceptGrid}>
            <div className={styles.conceptCard}>
              <h3>📚 Call Stack</h3>
              <p>
                The call stack is where JavaScript keeps track of function calls. 
                It follows LIFO (Last In, First Out) principle. When a function is called, 
                it's pushed onto the stack. When it returns, it's popped off.
              </p>
              <ul>
                <li>Synchronous code execution</li>
                <li>LIFO structure</li>
                <li>Must be empty before processing queues</li>
              </ul>
            </div>

            <div className={styles.conceptCard}>
              <h3>⚡ Microtask Queue</h3>
              <p>
                Microtasks have the highest priority. They include Promise callbacks, 
                queueMicrotask(), and MutationObserver callbacks. All microtasks 
                are processed before any macrotasks.
              </p>
              <ul>
                <li>Promise.then/catch/finally</li>
                <li>async/await</li>
                <li>queueMicrotask()</li>
                <li>Higher priority than callback queue</li>
              </ul>
            </div>

            <div className={styles.conceptCard}>
              <h3>📋 Callback Queue (Macrotask)</h3>
              <p>
                Also called the task queue or macrotask queue. Contains callbacks 
                from setTimeout, setInterval, DOM events, and I/O operations. 
                Processed after all microtasks are complete.
              </p>
              <ul>
                <li>setTimeout/setInterval</li>
                <li>DOM events</li>
                <li>I/O operations</li>
                <li>Lower priority than microtasks</li>
              </ul>
            </div>

            <div className={styles.conceptCard}>
              <h3>🔄 Event Loop</h3>
              <p>
                The event loop continuously checks if the call stack is empty. 
                If it is, it first processes all microtasks, then one macrotask, 
                then repeats the cycle.
              </p>
              <ul>
                <li>Monitors call stack</li>
                <li>Processes microtasks first</li>
                <li>Then processes one macrotask</li>
                <li>Repeats the cycle</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Execution Order Rules */}
        <div className={styles.rules}>
          <h2>⚖️ Execution Order Rules</h2>
          
          <div className={styles.rulesList}>
            <div className={styles.rule}>
              <span className={styles.ruleNumber}>1</span>
              <div className={styles.ruleContent}>
                <h4>Synchronous Code First</h4>
                <p>All synchronous code executes immediately on the call stack</p>
              </div>
            </div>

            <div className={styles.rule}>
              <span className={styles.ruleNumber}>2</span>
              <div className={styles.ruleContent}>
                <h4>Microtasks Before Macrotasks</h4>
                <p>All microtasks (Promises) are processed before any macrotask (setTimeout)</p>
              </div>
            </div>

            <div className={styles.rule}>
              <span className={styles.ruleNumber}>3</span>
              <div className={styles.ruleContent}>
                <h4>One Macrotask at a Time</h4>
                <p>Only one macrotask is processed per event loop cycle</p>
              </div>
            </div>

            <div className={styles.rule}>
              <span className={styles.ruleNumber}>4</span>
              <div className={styles.ruleContent}>
                <h4>Empty Call Stack Required</h4>
                <p>Queues are only processed when the call stack is completely empty</p>
              </div>
            </div>
          </div>
        </div>

        {/* Common Patterns */}
        <div className={styles.patterns}>
          <h2>🎨 Common Patterns</h2>
          
          <div className={styles.patternGrid}>
            <div className={styles.patternCard}>
              <h3>🔄 Immediate Execution</h3>
              <pre>{`// Force immediate execution
setTimeout(() => {
  console.log('Immediate');
}, 0);

// Better approach
Promise.resolve().then(() => {
  console.log('Immediate');
});`}</pre>
            </div>

            <div className={styles.patternCard}>
              <h3>⏳ Debouncing</h3>
              <pre>{`function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}`}</pre>
            </div>

            <div className={styles.patternCard}>
              <h3>🔄 Throttling</h3>
              <pre>{`function throttle(func, delay) {
  let lastCall = 0;
  return function(...args) {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func.apply(this, args);
    }
  };
}`}</pre>
            </div>

            <div className={styles.patternCard}>
              <h3>⚡ Async Iteration</h3>
              <pre>{`async function processArray(array) {
  for (const item of array) {
    await processItem(item);
    // Allows other tasks to run
  }
}

// vs concurrent processing
await Promise.all(
  array.map(processItem)
);`}</pre>
            </div>
          </div>
        </div>

        <div className={styles.navigation}>
          <Link href="/state-management-demo" className={styles.navLink}>
            ← State Management
          </Link>
          <Link href="/" className={styles.navLink}>
            🏠 Home
          </Link>
        </div>
      </main>
    </div>
  )
}
