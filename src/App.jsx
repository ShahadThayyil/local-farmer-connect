import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Components
import Navbar from './components/common/Navbar';
import ProtectedRoute from './components/auth/ProtectedRoute'; // New Import

// Import Pages
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import AddProduce from './pages/AddProduce';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Signup from './pages/Signup';


function App() {
  return (
    <Router>
      <div className="min-h-screen bg-stone-50 font-['Inter']">
        
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/marketplace" element={<Marketplace />} />
          
          {/* PROTECTED ROUTE: Only accessible if logged in */}
          <Route 
            path="/add-produce" 
            element={
              <ProtectedRoute>
                <AddProduce />
              </ProtectedRoute>
            } 
          />
        

          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center h-[60vh]">
              <h1 className="text-4xl font-['Outfit'] font-bold text-emerald-900">404</h1>
              <p className="text-gray-500">Page not found</p>
            </div>
          } />
        </Routes>

      </div>
    </Router>
  );
}

export default App;