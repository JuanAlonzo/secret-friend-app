import { useState } from 'react';
import { joinGame } from '../services/game.js';

export const RegisterForm = ({ roomId, onJoin }) => {
  const [name, setName] = useState(''); // Estado para el nombre
  const [loading, setLoading] = useState(false); // Nuevo estado de carga
  const [error, setError] = useState(null); // Nuevo estado de error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true); // Iniciar carga
    setError(null); // Limpiar errores previos

    try {
      // Se guarda en la base de datos
      const newUserId = await joinGame(roomId, name);

      // Avisamos a la App que ya entramos (para guardar en el localStorage)
      onJoin(newUserId);
    } catch (err) {
      console.error(err);
      setError(err.message); // Establecer mensaje de error
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-red-100 transform transition-all hover:scale-[1.01]">
        {/* Header Festivo */}
        <div className="bg-linear-to-r from-red-600 to-red-800 p-8 text-center">
          <h1 className="text-4xl font-extrabold text-white tracking-tight">
            🎅 Amigo Secreto
          </h1>
          <p className="text-red-100 mt-2 font-medium">Familia & Amigos</p>
        </div>

        {/* Cuerpo del Formulario */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ¿Cómo te llamas?
              </label>
              <input
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all text-lg placeholder-gray-400"
                type="text"
                placeholder="Ej: Tía Patty"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
                maxLength={20}
              />
            </div>

            <button
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
              type="submit"
              disabled={loading || !name.trim()}
            >
              {loading ? (
                <span className="animate-pulse">Guardando...</span>
              ) : (
                <>
                  <span>🎄</span> Entrar al Juego
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg text-center border border-red-200">
              {error}
            </div>
          )}
        </div>

        <div className="bg-gray-50 p-4 text-center text-xs text-gray-400">
          Hecho con ❤️ para la familia
        </div>
      </div>
    </div>
  );
};
