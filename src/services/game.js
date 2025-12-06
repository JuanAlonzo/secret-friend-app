import { db } from './firebase.js';
import {
  doc,
  setDoc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  getDoc,
} from 'firebase/firestore';
import { generateMatches } from '../utils/lotteryLogic.js';

// const EVENT_ID = 'navidad2025';

export const joinGame = async (roomId, userName) => {
  if (!userName.trim()) throw new Error('El nombre no puede estar vacío');

  const userId = crypto.randomUUID(); // Genera un ID único (ej: "550e8400-e29b...")
  const userRef = doc(db, 'events', roomId);
  // Intentamos leer el documento primero para ver si existe
  const docSnap = await getDoc(userRef);

  if (docSnap.exists()) {
    const data = docSnap.data(); // Obtener datos actuales

    const isRoomEmpty = !data.participants || data.participants.length === 0;

    if (isRoomEmpty) {
      await updateDoc(userRef, {
        adminId: userId, // el primero en entrar es el admin
        participants: arrayUnion({ id: userId, name: userName.trim() }),
        status: 'waiting', // esperando, sorteado
        matches: [],
      });
    } else {
      const nameExist = data.participants.some(
        (p) => p.name.toLowerCase() === userName.trim().toLowerCase()
      );
      if (nameExist) {
        throw new Error(
          'Ya hay alguien con ese nombre. Por favor, elige otro.'
        );
      }
      // if (data.status === "revealed") {
      //   throw new Error("El sorteo ya se ha realizado. No se pueden unir nuevos participantes.");
      // }
      // Si existe, añadimos al nuevo participante
      await updateDoc(userRef, {
        participants: arrayUnion({ id: userId, name: userName }),
      });
    }
  } else {
    // Si no existe, creamos el documento con el primer participante como admin
    await setDoc(userRef, {
      adminId: userId, // el primero en entrar es el admin
      participants: [{ id: userId, name: userName }],
      status: 'waiting', // esperando, sorteado
      matches: [],
    });
  }
  return userId; // Devolvemos el ID para guardarlo en el localStorage
};

export const startRaffle = async (roomId, participants) => {
  if (participants.length < 2)
    throw new Error(
      'Se necesitan al menos 2 participantes para iniciar el sorteo'
    );

  // Generar los emparejamientos
  const matches = generateMatches(participants);
  // Guardamos las parejas y cambiamos el estado a "revealed"
  const eventRef = doc(db, 'events', roomId);

  await updateDoc(eventRef, {
    matches: matches,
    status: 'revealed',
  });
};

export const kickPlayer = async (roomId, participantObj) => {
  const eventRef = doc(db, 'events', roomId);
  await updateDoc(eventRef, {
    participants: arrayRemove(participantObj),
  });
};

export const resetGame = async (roomId) => {
  const eventRef = doc(db, 'events', roomId); // Referencia al documento del evento
  // Reseteamos el estado del juego
  await updateDoc(eventRef, {
    matches: [],
    status: 'waiting',
  });
};

export const claimAdmin = async (roomId, newAdminId) => {
  const eventRef = doc(db, 'events', roomId);
  await updateDoc(eventRef, {
    adminId: newAdminId,
  });
};

export const nukeGame = async (roomId) => {
  const eventRef = doc(db, 'events', roomId);
  // Sobrescribimos el documento dejando solo al Admin o vaciando el array
  await updateDoc(eventRef, {
    participants: [], // Vaciamos la lista
    matches: [], // Vaciamos las parejas
    status: 'waiting',
  });
};
