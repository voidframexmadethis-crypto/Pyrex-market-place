import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import ProfilePage from './pages/ProfilePage';
import FullPlayerPage from './pages/FullPlayerPage';
import StorefrontPage from './pages/StorefrontPage';
import ServicesPage from './pages/ServicesPage';
import PacksPage from './pages/PacksPage';
import MerchPage from './pages/MerchPage';
import TermsPage from './pages/TermsPage';
import VideosPage from './pages/VideosPage';
import AdminPage from './pages/AdminPage';
import BundlePacksPage from './pages/BundlePacksPage';
import { AudioProvider } from './context/AudioContext';
import { StatsProvider } from './context/StatsContext';
import { CartProvider } from './context/CartContext';
import { SettingsProvider } from './context/SettingsContext';
import { TracksProvider } from './context/TracksContext';
import { PacksProvider } from './context/PacksContext';

// Component to track and save the current route
const RouteTracker: React.FC = () => {
  const location = useLocation();
  
  useEffect(() => {
    // Save the current path to localStorage whenever it changes
    if (location.pathname !== '/') {
      localStorage.setItem('pyrex_active_page', location.pathname);
    }
  }, [location]);

  return null;
};

// Component to handle initial redirect based on saved state
const InitialRedirect: React.FC = () => {
  const savedPage = localStorage.getItem('pyrex_active_page');
  
  // Convert old string formats to paths if necessary, defaulting to '/player' (tracks)
  let targetPath = '/player';
  if (savedPage) {
    if (savedPage === 'tracks') targetPath = '/player';
    else if (savedPage.startsWith('/')) targetPath = savedPage;
    else targetPath = `/${savedPage}`;
  }
  
  return <Navigate to={targetPath} replace />;
};

const App: React.FC = () => {
  return (
    <SettingsProvider>
      <PacksProvider>
        <TracksProvider>
          <StatsProvider>
          <CartProvider>
            <AudioProvider>
            <BrowserRouter>
              <RouteTracker />
              <Routes>
                <Route path="/" element={<Layout />}>
                  <Route index element={<InitialRedirect />} />
                  <Route path="profile" element={<ProfilePage />} />
                  <Route path="player" element={<FullPlayerPage />} />
                  <Route path="store" element={<StorefrontPage />} />
                  <Route path="services" element={<ServicesPage />} />
                  <Route path="packs" element={<PacksPage />} />
                  <Route path="bundles" element={<BundlePacksPage />} />
                  <Route path="merch" element={<MerchPage />} />
                  <Route path="terms" element={<TermsPage />} />
                  <Route path="videos" element={<VideosPage />} />
                  <Route path="admin" element={<AdminPage />} />
                  <Route path="*" element={<Navigate to="/profile" replace />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </AudioProvider>
        </CartProvider>
      </StatsProvider>
      </TracksProvider>
      </PacksProvider>
    </SettingsProvider>
  );
};

export default App;
