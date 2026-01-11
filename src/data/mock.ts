import type { VocabularyCard, QuizQuestion } from '../types';

export const mockVocabList: VocabularyCard[] = [
    {
        id: '1',
        word: 'Apple',
        meaning: '蘋果',
        sentence: 'I eat an apple every day.',
        difficulty: 'easy',
    },
    {
        id: '2',
        word: 'Beautiful',
        meaning: '美麗的',
        sentence: 'The sunset is beautiful.',
        difficulty: 'easy',
    },
    {
        id: '3',
        word: 'Challenge',
        meaning: '挑戰',
        sentence: 'This puzzle is a challenge.',
        difficulty: 'medium',
    },
    {
        id: '4',
        word: 'Determine',
        meaning: '決定',
        sentence: 'She determined to leave.',
        difficulty: 'medium',
    },
    {
        id: '5',
        word: 'Efficient',
        meaning: '有效率的',
        sentence: 'The new machine is very efficient.',
        difficulty: 'hard',
    },
    // Generate more items for virtual scrolling test
    ...Array.from({ length: 100 }).map((_, i) => ({
        id: `gen-${i}`,
        word: `Word ${i}`,
        meaning: `Meaning ${i}`,
        sentence: `Example sentence for word ${i}.`,
        difficulty: i % 3 === 0 ? 'easy' : i % 3 === 1 ? 'medium' : 'hard',
    })) as VocabularyCard[],
];

export const mockQuizQuestions: QuizQuestion[] = [
    {
        id: 'q1',
        type: 'choice',
        question: 'What is the meaning of "Apple"?',
        options: ['香蕉', '蘋果', '橘子', '葡萄'],
        answer: '蘋果',
    },
    {
        id: 'q2',
        type: 'fill-in',
        question: 'I eat an _____ every day. (apple)',
        answer: 'apple',
    },
    {
        id: 'q3',
        type: 'listening',
        question: 'Listen and select the word you hear.',
        options: ['Apple', 'Apricot', 'Apply', 'Appeal'],
        answer: 'Apple',
    },
];
