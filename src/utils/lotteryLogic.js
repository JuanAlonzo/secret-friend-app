export const generateMatches = (participants) => {
  // participants es un array de objetos con la estructura { id: number, name: string }
  if (participants.length < 2) {
    throw new Error(
      'Se necesitan al menos dos participantes para generar emparejamientos.'
    );
  }

  // Crear copias de los arrays de participantes para givers y receivers
  let givers = [...participants];
  let receivers = [...participants];
  let isValid = false;
  let matches = [];

  while (!isValid) {
    receivers.sort(() => Math.random() - 0.5); // Mezclar aleatoriamente los receptores

    isValid = true; // Suponemos que la asignación es válida

    // Verificar que ningún participante se haya asignado a sí mismo
    for (let i = 0; i < givers.length; i++) {
      if (givers[i].id === receivers[i].id) {
        isValid = false; // Un participante no puede darse un regalo a sí mismo
        break;
      }
    }
  }

  matches = givers.map((giver, index) => ({
    giver: giver.name,
    receiver: receivers[index].name,
    giverId: giver.id,
  }));
  return matches;
};
