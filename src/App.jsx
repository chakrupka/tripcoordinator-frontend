import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Welcome from './components/Welcome';
import Nav from './components/Nav';

const App = () => {
  return (
    <BrowserRouter>
      <div>
        <Nav />
        <Routes>
          <Route path="/" element={<Welcome />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
