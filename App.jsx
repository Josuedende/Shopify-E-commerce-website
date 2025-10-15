import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { ShoppingCart, Search, Menu, Star, Heart, User, ArrowRight, ChevronDown } from 'lucide-react'
import './App.css'

function App() {
  const [cartItems, setCartItems] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState({})

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const featuredProducts = [
    {
      id: 1,
      name: "Premium Leather Handbag",
      price: 299,
      originalPrice: 399,
      image: "/api/placeholder/300/400",
      rating: 4.8,
      reviews: 124,
      badge: "Best Seller"
    },
    {
      id: 2,
      name: "Minimalist Watch",
      price: 199,
      originalPrice: 249,
      image: "/api/placeholder/300/400",
      rating: 4.9,
      reviews: 89,
      badge: "New"
    },
    {
      id: 3,
      name: "Designer Sunglasses",
      price: 149,
      originalPrice: 199,
      image: "/api/placeholder/300/400",
      rating: 4.7,
      reviews: 156,
      badge: "Sale"
    },
    {
      id: 4,
      name: "Silk Scarf Collection",
      price: 89,
      originalPrice: 129,
      image: "/api/placeholder/300/400",
      rating: 4.6,
      reviews: 78,
      badge: "Limited"
    }
  ]

  const addToCart = (productId) => {
    setCartItems(cartItems + 1)
    // Add a subtle animation feedback
    const button = document.querySelector(`[data-product-id="${productId}"]`)
    if (button) {
      button.classList.add('animate-pulse')
      setTimeout(() => button.classList.remove('animate-pulse'), 300)
    }
  }

  const toggleVisibility = (id) => {
    setIsVisible(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 text-white sticky top-0 z-50 transition-all duration-300 ${
        scrollY > 50 ? 'shadow-lg backdrop-blur-sm bg-gradient-to-r from-slate-800/95 via-slate-700/95 to-slate-600/95' : ''
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl font-bold tracking-tight hover:scale-105 transition-transform cursor-pointer">
                LUXE
              </h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {['New Arrivals', 'Women', 'Men', 'Accessories', 'Sale'].map((item) => (
                <a 
                  key={item}
                  href="#" 
                  className="relative hover:text-gray-300 transition-colors group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center space-x-4">
              <Search className="w-5 h-5 cursor-pointer hover:text-gray-300 transition-all hover:scale-110" />
              <User className="w-5 h-5 cursor-pointer hover:text-gray-300 transition-all hover:scale-110" />
              <div className="relative">
                <ShoppingCart className="w-5 h-5 cursor-pointer hover:text-gray-300 transition-all hover:scale-110" />
                {cartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-white text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium animate-bounce">
                    {cartItems}
                  </span>
                )}
              </div>
              <Menu 
                className="w-5 h-5 md:hidden cursor-pointer hover:text-gray-300 transition-all hover:scale-110"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              />
            </div>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden border-t border-gray-800 transition-all duration-300 overflow-hidden ${
            isMenuOpen ? 'max-h-64 py-4' : 'max-h-0'
          }`}>
            <nav className="flex flex-col space-y-4">
              {['New Arrivals', 'Women', 'Men', 'Accessories', 'Sale'].map((item) => (
                <a 
                  key={item}
                  href="#" 
                  className="hover:text-gray-300 transition-colors transform hover:translate-x-2"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative luxury-gradient text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl">
            <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-shadow-luxury animate-fade-in-up">
              Elevate Your
              <span className="block text-gray-300 animate-fade-in-up animation-delay-200">Style</span>
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-gray-300 leading-relaxed animate-fade-in-up animation-delay-400">
              Discover our curated collection of premium fashion and accessories. 
              Where luxury meets minimalism.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-600">
              <Button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 px-8 py-3 text-lg font-medium hover-lift group">
                Shop Collection
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-gradient-to-r hover:from-teal-500 hover:to-teal-600 hover:border-transparent px-8 py-3 text-lg font-medium hover-lift">
                View Lookbook
              </Button>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white/70" />
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-slate-700 via-blue-700 to-teal-600 bg-clip-text text-transparent">Featured Products</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Handpicked pieces that define contemporary luxury and timeless elegance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <div 
                key={product.id} 
                className="group cursor-pointer hover-lift"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden bg-gray-100 rounded-lg mb-4">
                  {/* Product Badge */}
                  {product.badge && (
                    <div className={`absolute top-4 left-4 px-3 py-1 text-xs font-semibold rounded-full z-10 ${
                      product.badge === 'Sale' ? 'bg-red-500 text-white' :
                      product.badge === 'New' ? 'bg-green-500 text-white' :
                      product.badge === 'Best Seller' ? 'bg-blue-500 text-white' :
                      'bg-gray-800 text-white'
                    }`}>
                      {product.badge}
                    </div>
                  )}
                  
                  <div className="aspect-[3/4] silver-gradient flex items-center justify-center relative overflow-hidden">
                    <span className="text-gray-500 text-sm">Product Image</span>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <Heart className="w-6 h-6 text-black hover:fill-current cursor-pointer hover:scale-110 transition-transform" />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-lg text-slate-800 group-hover:text-slate-600 transition-colors">
                    {product.name}
                  </h4>
                  
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 transition-colors ${
                            i < Math.floor(product.rating) ? 'fill-amber-500 text-amber-500' : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({product.reviews})</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span className="text-xl font-bold text-slate-800">${product.price}</span>
                    <span className="text-lg text-gray-500 line-through">${product.originalPrice}</span>
                    <span className="text-sm text-green-600 font-medium">
                      Save ${product.originalPrice - product.price}
                    </span>
                  </div>
                  
                  <Button 
                    onClick={() => addToCart(product.id)}
                    data-product-id={product.id}
                    className="w-full bg-gradient-to-r from-slate-700 to-slate-800 text-white hover:from-slate-800 hover:to-slate-900 mt-4 py-2 hover-lift group"
                  >
                    Add to Cart
                    <ShoppingCart className="ml-2 w-4 h-4 group-hover:scale-110 transition-transform" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="silver-gradient py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4 text-slate-800">Stay in the Loop</h3>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Be the first to know about new collections, exclusive offers, and style inspiration
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all hover:border-slate-400"
            />
            <Button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 px-6 py-3 hover-lift">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-1">
              <h4 className="text-2xl font-bold mb-4 hover:scale-105 transition-transform cursor-pointer">LUXE</h4>
              <p className="text-gray-400 leading-relaxed mb-4">
                Premium fashion and accessories for the modern individual. 
                Crafted with attention to detail and timeless design.
              </p>
              <div className="flex space-x-4">
                {/* Social media icons placeholder */}
                <div className="w-8 h-8 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors cursor-pointer"></div>
                <div className="w-8 h-8 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors cursor-pointer"></div>
                <div className="w-8 h-8 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors cursor-pointer"></div>
              </div>
            </div>
            
            {[
              { title: 'Shop', items: ['New Arrivals', 'Women', 'Men', 'Accessories'] },
              { title: 'Support', items: ['Contact Us', 'Size Guide', 'Returns', 'Shipping'] },
              { title: 'Company', items: ['About', 'Careers', 'Press', 'Privacy'] }
            ].map((section) => (
              <div key={section.title}>
                <h5 className="font-semibold mb-4">{section.title}</h5>
                <ul className="space-y-2 text-gray-400">
                  {section.items.map((item) => (
                    <li key={item}>
                      <a href="#" className="hover:text-white transition-colors hover:translate-x-1 transform inline-block">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Luxe Store. All rights reserved. | Designed with passion for luxury.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

