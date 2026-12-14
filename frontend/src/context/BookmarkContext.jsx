import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

const STORAGE_KEY = 'll_lite_saved_by_user';
const BookmarkContext = createContext(null);

function loadAll() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

export function BookmarkProvider({ children }) {
  const { user } = useAuth();
  const [savedByUser, setSavedByUser] = useState(loadAll);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedByUser));
  }, [savedByUser]);

  const savedIds = user ? savedByUser[user.email] || [] : [];

  const toggleSave = (leagueId) => {
    if (!user) return;
    setSavedByUser((prev) => {
      const mine = prev[user.email] || [];
      const next = mine.includes(leagueId)
        ? mine.filter((id) => id !== leagueId)
        : [...mine, leagueId];
      return { ...prev, [user.email]: next };
    });
  };

  const isSaved = (leagueId) => savedIds.includes(leagueId);

  return (
    <BookmarkContext.Provider value={{ savedIds, toggleSave, isSaved }}>
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  const ctx = useContext(BookmarkContext);
  if (!ctx) {
    throw new Error('useBookmarks must be used inside BookmarkProvider');
  }
  return ctx;
}