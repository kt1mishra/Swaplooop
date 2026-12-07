import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/Toast';
import SwaploopAIAssistant from './components/SwaploopAIAssistant';

// Pages
import HomePage from './pages/HomePage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import ListItemPage from './pages/ListItemPage';
import DashboardPage from './pages/DashboardPage';
import WishlistPage from './pages/WishlistPage';
import ProfilePage from './pages/ProfilePage';
import AboutPage from './pages/AboutPage';
import AuthPage from './pages/AuthPage';
import SearchResultsPage from './pages/SearchResultsPage';

// Error Boundary to prevent any blank screen crashes
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('SwapLoop ErrorBoundary caught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center p-6 text-center">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full border border-slate-200 shadow-xl space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-orange-100 text-[#ea580c] flex items-center justify-center mx-auto font-black text-xl">
              !
            </div>
            <h2 className="text-xl font-black text-slate-900">Something went wrong</h2>
            <p className="text-xs text-slate-500">
              An unexpected issue occurred while displaying this page.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <a
                href="/"
                className="px-4 py-2.5 bg-[#0b2546] hover:bg-[#ea580c] text-white text-xs font-bold rounded-xl transition-all"
              >
                Return to Marketplace
              </a>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// Helper component to scroll to top on navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-[#ea580c] selection:text-white">
          <Navbar />
          <main className="flex-1 flex flex-col">
            <ErrorBoundary>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/search" element={<SearchResultsPage />} />
                <Route path="/product/:id" element={<ProductDetailsPage />} />
                <Route path="/list-item" element={<ListItemPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/login" element={<AuthPage />} />
                <Route path="/signup" element={<AuthPage />} />
                {/* Legacy redirects */}
                <Route path="/owner-dashboard" element={<Navigate to="/dashboard?tab=listings" replace />} />
                <Route path="/renter-dashboard" element={<Navigate to="/dashboard?tab=purchases" replace />} />
                <Route path="/cart" element={<Navigate to="/dashboard?tab=purchases" replace />} />
                <Route path="/checkout" element={<Navigate to="/dashboard?tab=purchases" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </ErrorBoundary>
          </main>
          <Footer />
          <SwaploopAIAssistant />
          <ToastContainer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
