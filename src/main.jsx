import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Achievements from './pages/Achievements';
import Execom from './pages/Execom';
import Resources from './pages/Resources';
import Chapter from './pages/Chapter';
import './styles/global.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/pages.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/execom" element={<Execom />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/chapters/:id" element={<Chapter />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
