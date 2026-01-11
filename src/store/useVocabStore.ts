import { create } from 'zustand';
import type { VocabularyCard } from '../types';
import { mockVocabList } from '../data/mock';

interface VocabState {
    vocabList: VocabularyCard[];
    // Future: filter methods, etc.
}

interface VocabActions {
    setVocabList: (list: VocabularyCard[]) => void;
}

export const useVocabStore = create<VocabState & VocabActions>((set) => ({
    vocabList: mockVocabList,
    setVocabList: (list) => set({ vocabList: list }),
}));
