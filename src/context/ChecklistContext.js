import React, { createContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@qa_saved_checklists';

export const ChecklistContext = createContext({
  currentNodeId: null,
  setCurrentNodeId: () => {},
  activeChecklistId: null,
  setActiveChecklistId: () => {},
  savedChecklists: [],
  saveChecklist: async () => {},
  deleteChecklist: async () => {},
  loadChecklist: () => null,
});

export function ChecklistProvider({ children }) {
  const [currentNodeId, setCurrentNodeId] = useState(null);
  const [activeChecklistId, setActiveChecklistId] = useState(null);
  const [savedChecklists, setSavedChecklists] = useState([]);

  // Загрузка сохранённых чек-листов при старте
  useEffect(() => {
    async function load() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          setSavedChecklists(JSON.parse(raw));
        }
      } catch (e) {
        console.error('Failed to load saved checklists:', e);
      }
    }
    load();
  }, []);

  const saveChecklist = useCallback(
    async (template, checkedItems = []) => {
      const entry = {
        id: `${Date.now()}_${template.id}`,
        templateId: template.id,
        title: template.title,
        createdAt: new Date().toISOString(),
        checkedItems,
      };

      const updated = [entry, ...savedChecklists];
      setSavedChecklists(updated);

      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save checklist:', e);
      }
    },
    [savedChecklists],
  );

  const deleteChecklist = useCallback(
    async id => {
      const updated = savedChecklists.filter(c => c.id !== id);
      setSavedChecklists(updated);

      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to delete checklist:', e);
      }
    },
    [savedChecklists],
  );

  const loadChecklist = useCallback(
    id => savedChecklists.find(c => c.id === id) || null,
    [savedChecklists],
  );

  return (
    <ChecklistContext.Provider
      value={{
        currentNodeId,
        setCurrentNodeId,
        activeChecklistId,
        setActiveChecklistId,
        savedChecklists,
        saveChecklist,
        deleteChecklist,
        loadChecklist,
      }}
    >
      {children}
    </ChecklistContext.Provider>
  );
}
