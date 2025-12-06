export const AdminControls = ({
  onStart,
  onNuke,
  isRaffling,
  disabledStart,
}) => {
  return (
    <div className="mt-8 pt-4 border-t border-gray-200">
      <button
        onClick={onStart}
        disabled={disabledStart}
        className="w-full bg-linear-to-r from-green-500 to-green-700 text-white font-bold py-4 rounded-xl shadow-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:scale-100 cursor-pointer disabled:cursor-not-allowed"
      >
        {isRaffling ? 'Calculando...' : '🎲 Iniciar sorteo'}
      </button>

      <button
        onClick={onNuke}
        className="mt-4 w-full text-xs text-red-400 hover:text-red-600 underline cursor-pointer"
      >
        Borrar lista de jugadores y empezar de cero
      </button>
    </div>
  );
};
