import React, { useState } from 'react';

export default function App() {
  const [status, setStatus] = useState('Desconhecido');

  async function verificarBluetooth() {
    if (!navigator.bluetooth) {
      alert('Web Bluetooth API não suportada neste navegador.');
      setStatus('Não suportado');
      return;
    }

    try {
      const device = await navigator.bluetooth.requestDevice({
        acceptAllDevices: true,
      });
      setStatus(`Dispositivo conectado: ${device.name || 'Nome desconhecido'}`);

      // Envia status para backend
      await fetch('http://10.133.126.63:3000/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bluetooth: `Conectado: ${device.name || 'desconhecido'}` }),
      });
    } catch (error) {
      alert('Erro ao acessar Bluetooth: ' + error.message);
      setStatus('Erro ao conectar');
    }
  }

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h1>Status do Bluetooth</h1>
      <p>{status}</p>
      <button onClick={verificarBluetooth}>Verificar Bluetooth</button>
    </div>
  );
}
