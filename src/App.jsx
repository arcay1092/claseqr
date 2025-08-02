import { QRCode } from "react-qrcode-logo";
import "./App.css";

function App() {
  return (
    <div className="container">
      <section className="card">
        <QRCode
          value="https://wa.me/573214329880"
          size={250}
          bgColor="#ffffff"
          fgColor="#005eff"
          logoText="Genaro"
          quietZone={10}
          ecLevel="H"
          logoWidth={80}
        />
      </section>
      <h3>QR REAL</h3>
      <p>Este QR es de Genaro Garcia.</p>
    </div>
  );
}

export default App;
