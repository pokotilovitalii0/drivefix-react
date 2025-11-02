import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import FeedbackPage from './pages/FeedbackPage';



function App() {
  return (
    <div className="min-h-screen bg-[url('@/assets/img/keys.jpg')] bg-repeat">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="catalogs" element={<CatalogPage />} />
          <Route path="feedback" element={<FeedbackPage />} />
          <Route path="*" element={<h2>Сторінку не знайдено (404)</h2>} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;

