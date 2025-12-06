export const ParticipantList = ({
  participants,
  currentUserId,
  isAdmin,
  onKick,
}) => {
  return (
    <ul className="space-y-2 mb-6">
      {participants.map((participant) => (
        <li
          key={participant.id}
          className={`flex items-center justify-between p-3 rounded-lg ${
            participant.id === currentUserId
              ? 'bg-green-50 border border-green-200'
              : 'bg-gray-50'
          }`}
        >
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-linear-to-br from-red-400 to-red-600 flex items-center justify-center text-white font-bold text-sm mr-3">
              {participant.name.charAt(0).toUpperCase()}
            </div>
            <span className="text-gray-700 font-medium">
              {participant.name} {participant.id === currentUserId && '(Tú)'}
            </span>
          </div>

          {isAdmin && participant.id !== currentUserId && (
            <button
              onClick={() => onKick(participant)}
              className="text-gray-400 hover:text-red-600 p-2 transition-colors"
              title="Expulsar"
            >
              🗑️
            </button>
          )}
        </li>
      ))}
    </ul>
  );
};
