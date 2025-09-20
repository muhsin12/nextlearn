// Heavy calculation module that will be lazy loaded
export function performHeavyCalculation(iterations) {
  console.log(`Starting heavy calculation with ${iterations} iterations...`)
  
  let result = 0
  const startTime = Date.now()
  
  // Simulate heavy computation
  for (let i = 0; i < iterations; i++) {
    result += Math.sqrt(i) * Math.sin(i) * Math.cos(i)
  }
  
  const endTime = Date.now()
  const duration = endTime - startTime
  
  return {
    result: Math.round(result * 100) / 100,
    iterations,
    duration: `${duration}ms`,
    timestamp: new Date().toISOString(),
    message: 'Heavy calculation completed successfully!'
  }
}

export function fibonacci(n) {
  if (n <= 1) return n
  return fibonacci(n - 1) + fibonacci(n - 2)
}

export function primeFactors(n) {
  const factors = []
  let divisor = 2
  
  while (n >= 2) {
    if (n % divisor === 0) {
      factors.push(divisor)
      n = n / divisor
    } else {
      divisor++
    }
  }
  
  return factors
}
