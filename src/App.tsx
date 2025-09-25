import React, { useState } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Banner } from './components/Banner';
import { ProductGrid } from './components/ProductGrid';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { useAuth } from './hooks/useAuth';

function App() {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  const { isAuthenticated, admin, token, login, logout } = useAuth();

  const handleAdminClick = () => {
    if (isAuthenticated && admin) {
      setShowAdminDashboard(true);
    } else {
      setShowAdminLogin(true);
    }
  };

  const handleLoginSuccess = async (username: string, password: string) => {
    const result = await login(username, password);
    if (result.success) {
      setShowAdminDashboard(true);
    }
    return result;
  };

  const handleLogout = () => {
    logout();
    setShowAdminDashboard(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header onAdminClick={handleAdminClick} />

      {/* Main Content */}
      <main>
        {/* Hero Banner Section */}
        <section id="home">
          <Banner />
        </section>

        {/* Products Section */}
        <ProductGrid />

        {/* About Section */}
        <section id="about" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                About StoreFront
              </h2>
              <div className="max-w-3xl mx-auto">
                <p className="text-lg text-gray-600 mb-6">
                  Welcome to StoreFront, your premier destination for high-quality products 
                  at unbeatable prices. We're committed to providing exceptional customer 
                  service and a seamless shopping experience.
                </p>
                <p className="text-lg text-gray-600 mb-8">
                  Our carefully curated collection spans multiple categories, ensuring you 
                  find exactly what you're looking for. From the latest electronics to 
                  stylish clothing and home essentials, we've got you covered.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">🚚</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Fast Shipping</h3>
                    <p className="text-gray-600">Free shipping on orders over $50</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">🛡️</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Secure Shopping</h3>
                    <p className="text-gray-600">Your data is protected and secure</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">💯</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Quality Guarantee</h3>
                    <p className="text-gray-600">30-day return policy on all items</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                Get in Touch
              </h2>
              <p className="text-lg text-gray-600 mb-12">
                Have questions? We'd love to hear from you.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-blue-600 text-xl">📧</span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Email Us</h3>
                  <p className="text-gray-600">info@storefront.com</p>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-blue-600 text-xl">📞</span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Call Us</h3>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-blue-600 text-xl">📍</span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Visit Us</h3>
                  <p className="text-gray-600">123 Commerce St<br />City, ST 12345</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />

      {/* Admin Login Modal */}
      <AdminLogin
        isOpen={showAdminLogin}
        onClose={() => setShowAdminLogin(false)}
        onLogin={handleLoginSuccess}
      />

      {/* Admin Dashboard Modal */}
      {isAuthenticated && admin && (
        <AdminDashboard
          admin={admin}
          token={token!}
          isOpen={showAdminDashboard}
          onClose={() => setShowAdminDashboard(false)}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default App;