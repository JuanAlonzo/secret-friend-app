import { useState, useCallback } from 'react';

const STORAGE_KEY = 'amigo_secreto_user_id';

// Hook que gestiona la identidad del usuario
export const useUserIdentity = () => {
  const [userId, setUserId] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(STORAGE_KEY) || null;
    }
    return null;
  });

  // Función para guardar cuando el usuario se registra por primera vez
  const login = useCallback((id) => {
    localStorage.setItem(STORAGE_KEY, id);
    setUserId(id);
  }, []);

  // Por si alguien se equivocó y quiere salir
  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUserId(null);
  }, []);

  return { userId, login, logout };
};
