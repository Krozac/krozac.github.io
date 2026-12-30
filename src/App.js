import React from 'react';
import { HashRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './components/pages/Home';
import Work from './components/pages/Work';
import Homelab from './components/pages/Homelab';
import About from './components/pages/About';
import Frame from './components/layout/Frame';
import Background from './components/common/Background';
import ThemeSwitcher from './components/common/ThemeSwitcher';
import './styles/App.css';

import Console from './components/common/Console';

function App() {
    return (
        <Router>
            <Header />
            <Frame />
            <Background />
            <Console />
            <ThemeSwitcher />
            <div className="content-wrapper">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/work" element={<Work />} />
                    <Route path="/homelab" element={<Homelab />} />
                    <Route path="/about" element={<About />} />
                </Routes>
            </div>
            <Footer />
        </Router>
    );
}

export default App;
