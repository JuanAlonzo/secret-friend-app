import { useState, useEffect } from 'react';
import { db } from '../services/firebase.js';
import { doc, onSnapshot } from 'firebase/firestore';

// const EVENT_ID = 'navidad2025';

export const useGameData = (roomId) => {
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!roomId) return;
    // Nos suscribimos al documento del evento
    // Cada vez que cambie algo en la nube, se ejecuta este callback
    const unsub = onSnapshot(doc(db, 'events', roomId), (doc) => {
      if (doc.exists()) {
        // Actualizamos el estado con los datos del juego
        setGame(doc.data());
      }
      // Ya no estamos cargando
      setLoading(false);
    });

    return () => unsub();
  }, [roomId]); // Solo se ejecuta una vez al montar el componente

  return { game, loading };
};
