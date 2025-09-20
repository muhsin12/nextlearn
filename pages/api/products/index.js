// API route for products - handles GET and POST requests

const products = [
  {
    id: 1,
    name: 'MacBook Pro',
    price: 1999,
    category: 'Laptops',
    description: 'Powerful laptop for professionals',
    inStock: true
  },
  {
    id: 2,
    name: 'iPhone 15',
    price: 999,
    category: 'Phones',
    description: 'Latest iPhone with advanced features',
    inStock: true
  },
  {
    id: 3,
    name: 'iPad Air',
    price: 599,
    category: 'Tablets',
    description: 'Lightweight tablet for creativity',
    inStock: false
  },
  {
    id: 4,
    name: 'AirPods Pro',
    price: 249,
    category: 'Audio',
    description: 'Premium wireless earbuds',
    inStock: true
  }
]

export default function handler(req, res) {
  const { method } = req

  switch (method) {
    case 'GET':
      // Handle GET request - return all products
      res.status(200).json({
        success: true,
        data: products,
        count: products.length,
        timestamp: new Date().toISOString()
      })
      break

    case 'POST':
      // Handle POST request - create new product
      const { name, price, category, description } = req.body

      // Basic validation
      if (!name || !price || !category) {
        return res.status(400).json({
          success: false,
          error: 'Missing required fields: name, price, category'
        })
      }

      // Create new product
      const newProduct = {
        id: products.length + 1,
        name,
        price: parseFloat(price),
        category,
        description: description || '',
        inStock: true
      }

      products.push(newProduct)

      res.status(201).json({
        success: true,
        message: 'Product created successfully',
        data: newProduct
      })
      break

    default:
      res.setHeader('Allow', ['GET', 'POST'])
      res.status(405).end(`Method ${method} Not Allowed`)
  }
}
