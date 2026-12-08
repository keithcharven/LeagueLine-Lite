import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'll_lite_saved_ids';
const BookmarkContext = createContext(null);

function loadSavedIds() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function BookmarkProvider({ children }) {
  const [savedIds, setSavedIds] = useState(loadSavedIds);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
  }, [savedIds]);

  const toggleSave = (leagueId) => {
    setSavedIds((prev) =>
      prev.includes(leagueId)
        ? prev.filter((id) => id !== leagueId)
        : [...prev, leagueId]
    );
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