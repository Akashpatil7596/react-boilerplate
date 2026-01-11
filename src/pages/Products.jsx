import { useState, useEffect } from 'react';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch products
    const fetchProducts = async () => {
      try {
        // Replace with actual API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setProducts([
          {
            id: 1,
            name: 'Product One',
            description: 'High-quality product with amazing features',
            price: 99.99,
            image: '🎁'
          },
          {
            id: 2,
            name: 'Product Two',
            description: 'Premium product for professionals',
            price: 149.99,
            image: '📦'
          },
          {
            id: 3,
            name: 'Product Three',
            description: 'Best-selling item of the year',
            price: 79.99,
            image: '🎯'
          },
          {
            id: 4,
            name: 'Product Four',
            description: 'Innovative solution for your needs',
            price: 129.99,
            image: '💎'
          },
          {
            id: 5,
            name: 'Product Five',
            description: 'Eco-friendly and sustainable',
            price: 89.99,
            image: '🌱'
          },
          {
            id: 6,
            name: 'Product Six',
            description: 'Limited edition special offer',
            price: 199.99,
            image: '⭐'
          }
        ]);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Products</h1>
        <p className="text-gray-600">Browse our exclusive collection</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-6xl">
              {product.image}
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {product.name}
              </h3>
              
              <p className="text-gray-600 text-sm mb-4">
                {product.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-blue-600">
                  ${product.price}
                </span>
                
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
