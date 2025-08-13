import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MapboxViewer from './Mapbox';
import MapComponents from './Map';
const App: React.FC = () => {


  return (
    <Router>
      <Routes>
        <Route path="/" element={<MapboxViewer />} />
        <Route path="/mapView" element={<MapComponents />} />
      </Routes>
    </Router>
  );
};

export default App;