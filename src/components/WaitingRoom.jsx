import { useGameData } from '../hooks/useGameData.js';
import {
  startRaffle,
  nukeGame,
  kickPlayer,
  claimAdmin,
} from '../services/game.js';
import { RevealCard } from './RevealCard.jsx';
import { ParticipantList } from './ParticipantList.jsx';
import { AdminControls } from './AdminController.jsx';
import { useState, useEffect, useMemo } from 'react';

export const WaitingRoom = ({ roomId, userId, onLogout }) => {
  const { game, loading } = useGameData(roomId);
  const [isRaffling, setIsRaffling] = useState(false);

  // Aseguramos que safeParticipants sea siempre un array
  const safeParticipants = useMemo(() => {
    return game?.participants || [];
  }, [game]);

  // Efecto de seguridad: si no estoy en la lista, me saca
  useEffect(() => {
    if (game && !loading) {
      const amIInTheList = safeParticipants.some((p) => p.id === userId);
      if (!amIInTheList) {
        onLogout();
      }
    }
  }, [game, loading, userId, onLogout, safeParticipants]);

  if (loading)
    return (
      <div className="flex justify-center mt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  if (!game) {
    return (
      <div className="text-center p-10 flex flex-col items-center">
        <h3 className="text-xl font-bold text-red-600 mb-2">
          ⚠️ Sala no encontrada
        </h3>
        <p className="text-gray-600 mb-6">
          La sala <strong>{roomId}</strong> no existe o ha sido eliminada.
        </p>
        <button
          onClick={onLogout}
          className="bg-red-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-red-700 transition shadow-md cursor-pointer"
        >
          Volver al Inicio
        </button>
      </div>
    );
  }

  const isAdmin = game.adminId === userId;

  if (game.status === 'revealed') {
    return (
      <RevealCard
        matches={game.matches}
        userId={userId}
        isAdmin={isAdmin}
        onLogout={onLogout}
        roomId={roomId}
      />
    );
  }

  const handleStart = async () => {
    if (
      !confirm(
        '¿Estás seguro de iniciar el sorteo? Una vez iniciado, no se podrá volver atrás.'
      )
    )
      return;

    // Iniciar el sorteo
    setIsRaffling(true);
    try {
      await startRaffle(roomId, safeParticipants);
    } catch (error) {
      alert(error.message);
      setIsRaffling(false);
    }
  };

  const handleNuke = async () => {
    if (
      confirm(
        '⚠️ ¿BORRAR A TODOS LOS JUGADORES?\nEsta acción no se puede deshacer.'
      )
    ) {
      await nukeGame(roomId);
    }
  };

  const handleClaimAdmin = async () => {
    if (
      confirm(
        '¿El administrador anterior se fue? \n\nAl aceptar, TÚ serás el nuevo administrador y tendrás el control del juego.'
      )
    ) {
      try {
        await claimAdmin(roomId, userId);
      } catch (e) {
        alert('Error al tomar control: ' + e.message);
      }
    }
  };

  const handleKick = async (participant) => {
    if (confirm(`¿Sacar a ${participant.name} de la lista?`)) {
      await kickPlayer(roomId, participant);
    }
  };

  const myName =
    safeParticipants.find((p) => p.id === userId)?.name || 'Jugador';

  return (
    <div className="max-w-md mx-auto mt-10">
      <div className="flex justify-between items-center mb-6 px-2">
        <button
          onClick={onLogout}
          className="text-sm text-gray-500 hover:text-red-500 underline"
        >
          ← Salir
        </button>
        <span className="text-xs font-mono text-gray-400">
          ID: {userId.slice(0, 4)}...
        </span>
      </div>

      <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Sala de Espera</h2>
          <p className="text-gray-600">
            Hola, <span className="font-semibold text-green-600">{myName}</span>
          </p>
          {isAdmin && (
            <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full mt-2 inline-block">
              👑 Administrador
            </span>
          )}
        </div>

        <div className="mb-6">
          <ParticipantList
            participants={safeParticipants}
            currentUserId={userId}
            isAdmin={isAdmin}
            onKick={handleKick}
          />

          {isAdmin ? (
            <AdminControls
              onStart={handleStart}
              onNuke={handleNuke}
              isRaffling={isRaffling}
              disabledStart={isRaffling || safeParticipants.length < 2}
            />
          ) : (
            <div className="flex flex-col gap-4 mt-6">
              <div className="p-4 bg-yellow-50 text-yellow-800 text-sm rounded-lg text-center animate-pulse">
                Esperando a que el administrador inicie el sorteo... 🎁
              </div>
              <button
                onClick={handleClaimAdmin}
                className="text-xs text-gray-400 hover:text-gray-600 underline text-center mt-2 transition-colors"
              >
                ¿El administrador desapareció? Tomar control
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
