import React from "react";
import "./App.css";

function App() {
  const usarVideoFondo = false;

  const embedUrl = "https://www.youtube.com/embed/gRP7_5wa_2w";

  return (
    <div
      className="container"
      style={{
        backgroundImage: !usarVideoFondo
          ? "url('/EXTERIOR 4K.png')"
          : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {usarVideoFondo && (
        <video
          className="video"
          src="/ssstik.io_@rishartst_1754966888366.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
      )}

      <div className="overlay" />


      <div className="logo-center">
        <img
          src="/Diseño_sin_título__1_-removebg-preview.png"
          alt="Logo Horizon Breeze"
          style={{
            backgroundColor: "transparent",
            display: "block",
            height: "280px",
            width: "auto",
          }}
        />
      </div>

      <div className="content">
        <h1>Bienvenido a</h1>
        <h2>HORIZON BREEZE</h2>
        <p>
          Nuestro hotel cinco estrellas se encuentra en la exclusiva zona de
          Barbasquillo, en la vibrante ciudad costera de Manta, en la provincia
          de Manabí, Ecuador. Esta ubicación estratégica combina lujo,
          comodidad y una conexión inigualable con el entorno natural del
          Pacífico Sur.
        </p>
        <p>
          La idea generatriz se caracteriza por una necesidad funcional, en este
          caso nuestro proyecto usa de eje compositivo la dirección de los
          vientos predominantes de la zona, que llegan de Suroeste. Como tal
          nuestra idea generatriz toma de base la naturaleza del lugar, el flujo
          de los vientos.
        </p>


        <div className="video-section">
          <iframe
            className="video-reproducible"
            src={`${embedUrl}?rel=0`}
            title="Video de YouTube"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default App;
