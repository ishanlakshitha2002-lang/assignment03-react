import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import ListEmployeeComponent from './Components/ListEmployeeComponent';
import AddEmployeeComponent from './Components/AddEmployeeComponent';
import Header from './Components/Header';
import Footer from './Components/Footer';

const App: React.FC = () => {
  return (
    <div>
      <Header />
      <Router>
        <Routes>
          <Route path="/" element={<ListEmployeeComponent />} />
          <Route path="/add-employee" element={<AddEmployeeComponent />} />
          <Route path="/update-employee/:id" element={<AddEmployeeComponent />} />
        </Routes>
      </Router>
      <Footer />
    </div>
  );
};

export default App;