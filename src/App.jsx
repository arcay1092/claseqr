import React from 'react';
import './App.css';
import qrCodeImage from './assets/qr-code.png'; 
function App() {
  return (
    <div className="card">
      <img src={qrCodeImage} alt="Código QR" className="qr-image" />
      <h3>MI QR</h3>
      <p>Escanea el código para visitar el sitio.</p>
    </div>
  );
}

export default App;
