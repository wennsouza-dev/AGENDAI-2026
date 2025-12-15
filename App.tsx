import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Client from './pages/Client';
import Manager from './pages/Manager';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cliente" element={<Client />} />
          <Route path="/gestor" element={<Manager />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;