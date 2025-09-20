// Dynamic API route for individual products - handles GET, PUT, DELETE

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
  const { method, query } = req
  const { id } = query
  const productId = parseInt(id)

  // Find product by ID
  const productIndex = products.findIndex(p => p.id === productId)
  const product = products[productIndex]

  switch (method) {
    case 'GET':
      // Handle GET request - return single product
      if (!product) {
        return res.status(404).json({
          success: false,
          error: 'Product not found'
        })
      }

      res.status(200).json({
        success: true,
        data: product
      })
      break

    case 'PUT':
      // Handle PUT request - update product
      if (!product) {
        return res.status(404).json({
          success: false,
          error: 'Product not found'
        })
      }

      const { name, price, category, description, inStock } = req.body

      // Update product with provided fields
      if (name) product.name = name
      if (price) product.price = parseFloat(price)
      if (category) product.category = category
      if (description !== undefined) product.description = description
      if (inStock !== undefined) product.inStock = Boolean(inStock)

      res.status(200).json({
        success: true,
        message: 'Product updated successfully',
        data: product
      })
      break

    case 'DELETE':
      // Handle DELETE request - remove product
      if (!product) {
        return res.status(404).json({
          success: false,
          error: 'Product not found'
        })
      }

      products.splice(productIndex, 1)

      res.status(200).json({
        success: true,
        message: 'Product deleted successfully',
        data: { id: productId }
      })
      break

    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE'])
      res.status(405).end(`Method ${method} Not Allowed`)
  }
}
