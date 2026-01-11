import { Box, Heading } from '@chakra-ui/react';
import { CardDeck } from '../components/learning/CardDeck';
import { useVocabStore } from '../store/useVocabStore';
import { useProgressStore } from '../store/useProgressStore';
import { useAudio } from '../hooks/useAudio';

export const PracticePage = () => {
    const vocabList = useVocabStore((state) => state.vocabList);
    const markLearned = useProgressStore((state) => state.markWordLearned);
    const addXP = useProgressStore((state) => state.addXP);
    const incrementStreak = useProgressStore((state) => state.incrementStreak);
    const { speak } = useAudio();

    const handleSwipeRight = (card: any) => {
        markLearned(card.id);
        addXP(10);
        incrementStreak(); // Simple logic: any practice counts
        // speak('Correct!'); // Feedback (Optional)
    };

    const handleSwipeLeft = () => {
        addXP(2); // Effort points
    };

    return (
        <Box>
            <Heading size="lg" mb={6} textAlign="center">單字卡</Heading>
            <Box h="600px">
                <CardDeck
                    cards={vocabList}
                    onSwipeRight={handleSwipeRight}
                    onSwipeLeft={handleSwipeLeft}
                    onPlayAudio={speak}
                />
            </Box>
        </Box>
    );
};
