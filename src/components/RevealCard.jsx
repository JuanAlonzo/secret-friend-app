import { useState } from 'react';
import confetti from 'canvas-confetti';
import { resetGame } from '../services/game.js';

export const RevealCard = ({ matches, userId, isAdmin, onLogout, roomId }) => {
  const [revealed, setRevealed] = useState(false);
  // Buscamos a quien le tocó al usuario actual
  const myMatch = matches.find((m) => m.giverId === userId);

  const handleReveal = () => {
    // Efecto de confeti al revelar
    setRevealed(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF0000', '#00FF00', '#ffffff'],
    });
  };

  const handleReset = async () => {
    if (
      confirm(
        '¿Estás seguro de reiniciar el juego? Esto volverá a la sala de espera.'
      )
    ) {
      await resetGame(roomId);
    }
  };

  if (!myMatch) {
    return (
      <div className="flex items-center justify-center min-h-[50vh] px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border-l-8 border-yellow-400 p-8 transform transition-all hover:scale-105">
          <div className="flex justify-between items-start">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              🕵️‍♂️ Modo Espectador
            </h2>
            <button
              onClick={onLogout}
              className="text-sm text-gray-400 underline hover:text-red-500"
            >
              Salir
            </button>
          </div>

          <p className="text-gray-600 mb-6 leading-relaxed">
            El sorteo ya se realizó y tú no estabas en la lista original.
            <br />
            <br />
            Puedes esperar a que reinicien el juego.
          </p>

          <div className="flex flex-col gap-3">
            {/* Si es Admin reconocido, botón normal */}
            {isAdmin && (
              <button
                onClick={handleReset}
                className="w-full bg-gray-800 text-white font-bold py-3 px-4 rounded-xl hover:bg-gray-700 transition shadow-lg"
              >
                🔄 Reiniciar Sorteo (Admin)
              </button>
            )}

            {/* BOTÓN DE EMERGENCIA (Por si el Admin se fue y hay que salvar la fiesta) */}
            {!isAdmin && (
              <button
                onClick={handleReset}
                className="w-full bg-yellow-50 text-yellow-600 text-xs py-3 px-4 rounded-xl hover:bg-yellow-100 transition border border-yellow-200 mt-4"
              >
                ⚠️ ¿El Admin desapareció? Forzar Reinicio
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-sm mx-auto mt-10 text-center px-4">
      <div className="flex justify-between mb-4 items-center">
        <button
          onClick={onLogout}
          className="text-gray-400 hover:text-red-500 underline text-sm transition"
        >
          ← Salir
        </button>
        {isAdmin && (
          <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full font-bold">
            👑 Admin
          </span>
        )}
      </div>

      <h2 className="text-3xl font-extrabold text-gray-800 mb-8 tracking-tight">
        🎄 ¡Sorteo Listo!
      </h2>

      <div className="relative group perspective-1000 mb-8">
        <div className="w-full h-72 bg-linear-to-br from-red-600 to-red-800 rounded-3xl shadow-2xl flex flex-col items-center justify-center p-6 text-white transform transition-all duration-500 hover:rotate-1 hover:scale-[1.02] border-4 border-red-900/20">
          {!revealed ? (
            <div className="flex flex-col items-center animate-fade-in">
              <span className="text-7xl mb-4 drop-shadow-md">🎁</span>
              <p className="text-xl font-medium opacity-90">
                Tu Amigo Secreto es...
              </p>
              <button
                onClick={handleReveal}
                className="mt-8 bg-white text-red-700 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-red-50 hover:scale-105 transition-all active:scale-95"
              >
                Tocar para ver
              </button>
            </div>
          ) : (
            <div className="animate-bounce-in flex flex-col items-center">
              <p className="text-lg opacity-80 mb-1 font-medium">
                Le regalas a:
              </p>
              <h1 className="text-4xl font-black text-yellow-300 tracking-wider drop-shadow-lg mb-6 wrap-break-word w-full">
                {myMatch.receiver}
              </h1>
              <div className="bg-red-900/30 px-4 py-2 rounded-lg">
                <p className="text-xs text-red-100 opacity-90">
                  🤫 ¡Shhh! Es un secreto.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {isAdmin && (
        <button
          onClick={handleReset}
          className="text-sm text-gray-400 border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 hover:text-gray-600 transition"
        >
          🔄 Reiniciar Sorteo
        </button>
      )}
    </div>
  );
};
