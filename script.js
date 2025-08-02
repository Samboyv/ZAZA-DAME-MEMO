function abrirVentanaConVideo() {
  const texto = document.getElementById("textInput").value;

  const ventana = window.open("","_blank", "width=800,height=500");

  ventana.document.write(`
    <html>
    <head>
      <title>Video</title>
      <style>
        body {
          margin: 0;
          background-color: #000;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          height: 100vh;
          color: white;
          font-family: sans-serif;
        }
        video {
          width: 90%;
          max-width: 720px;
          border-radius: 20px;
        }
        p {
          margin-top: 20px;
          font-size: 1.2rem;
        }
      </style>
    </head>
    <body>
      <video src="zazadamememo.mp4" controls autoplay></video>
      <p>${texto ? texto.replace(/</g, "&lt;").replace(/>/g, "&gt;") : "Video Reproduciéndose..."}</p>
    </body>
    </html>
  `);
}