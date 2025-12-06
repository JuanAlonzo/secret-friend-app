import { useUserIdentity } from './hooks/useUserIdentity.js';
import { RegisterForm } from './components/RegisterForm.jsx';
import { WaitingRoom } from './components/WaitingRoom.jsx';
import { useState } from 'react';

function App() {
  // Usamos el hook personalizado para manejar la identidad del usuario
  const { userId, login, logout } = useUserIdentity();
  const [roomId] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('room') || null;
  });

  // useEffect(() => {
  //   const params = new URLSearchParams(window.location.search);
  //   const roomParam = params.get('room');
  //   if (roomParam) {
  //     setRoomId(roomParam);
  //   }
  // }, []);

  // Función para crear sala (redirige recargando con el parámetro)
  const handleCreateRoom = (roomName) => {
    const cleanName = roomName.trim().replace(/\s+/g, '-').toLowerCase();
    window.location.search = `?room=${cleanName}`;
  };

  // Si NO hay sala, mostramos selector de sala
  if (!roomId) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-xl shadow-xl max-w-md w-full text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            🎄 Crea tu Sala
          </h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCreateRoom(e.target.room.value);
            }}
          >
            <input
              name="room"
              placeholder="Ej: familia-perez"
              className="w-full border p-3 rounded-lg mb-4 text-lg"
              autoFocus
            />
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg">
              Ir a la Sala
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 font-sans">
      <div className="text-center mb-4 text-gray-400 text-xs">
        Sala: <strong>{roomId}</strong>
      </div>
      {/* Si no hay userId, mostramos el formulario de registro */}
      {!userId ? (
        <RegisterForm onJoin={login} roomId={roomId} />
      ) : (
        <WaitingRoom userId={userId} onLogout={logout} roomId={roomId} />
      )}
    </div>
  );
}

export default App;
