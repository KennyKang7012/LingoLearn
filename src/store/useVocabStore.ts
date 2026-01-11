import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { VocabularyCard } from '../types';
import { mockVocabList } from '../data/mock';

interface VocabState {
    vocabList: VocabularyCard[];
}

interface VocabActions {
    setVocabList: (list: VocabularyCard[]) => void;
    addWord: (word: VocabularyCard) => void;
}

export const useVocabStore = create<VocabState & VocabActions>()(
    persist(
        (set) => ({
            vocabList: mockVocabList,
            setVocabList: (list) => set({ vocabList: list }),
            addWord: (word) => set((state) => ({
                vocabList: [word, ...state.vocabList]
            })),
        }),
        {
            name: 'lingolearn-vocab',
        }
    )
);
