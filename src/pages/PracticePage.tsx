import { Box, VStack, Flex, Text, Button } from '@chakra-ui/react';
import { CardDeck } from '../components/learning/CardDeck';
import { useVocabStore } from '../store/useVocabStore';
import { useProgressStore } from '../store/useProgressStore';
import { useAudio } from '../hooks/useAudio';

import { useNavigate } from 'react-router-dom';

export const PracticePage = () => {
    const navigate = useNavigate();
    const vocabList = useVocabStore((state) => state.vocabList);
    const { dailyStats, dailyGoal } = useProgressStore((state) => state.progress);
    const markLearned = useProgressStore((state) => state.markWordLearned);
    const addXP = useProgressStore((state) => state.addXP);
    const incrementStreak = useProgressStore((state) => state.incrementStreak);
    const { speak } = useAudio();

    const today = new Date().toISOString().split('T')[0];
    const todayStats = dailyStats[today] || { wordsLearned: 0 };
    const goal = dailyGoal || 10;
    const progressPercent = Math.min((todayStats.wordsLearned / goal) * 100, 100);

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
        <VStack gap={6} align="stretch" w="100%" pb={10}>
            <Box px={2}>
                <Button
                    variant="ghost"
                    size="sm"
                    mb={4}
                    onClick={() => navigate('/')}
                    color="gray.500"
                    _hover={{ color: 'blue.500', bg: 'blue.50' }}
                >
                    <Text as="span" mr={2}>←</Text> 返回主頁
                </Button>
                <Flex justify="space-between" align="bottom" mb={1}>
                    <Text fontSize="2xl" fontWeight="black" color="gray.800">單字卡訓練</Text>
                    <VStack align="end" gap={0}>
                        <Text fontSize="xs" color="gray.400" fontWeight="bold">庫存總計 {vocabList.length} 詞</Text>
                        <Text fontSize="sm" color="blue.500" fontWeight="black">今日達成 {todayStats.wordsLearned} / {goal}</Text>
                    </VStack>
                </Flex>
                <Box h="6px" bg="gray.100" borderRadius="full" overflow="hidden">
                    <Box w={`${progressPercent}%`} h="100%" bg="blue.400" borderRadius="full" transition="width 0.3s ease" />
                </Box>
            </Box>

            <Box px={0}>
                <CardDeck
                    cards={vocabList}
                    onSwipeRight={handleSwipeRight}
                    onSwipeLeft={handleSwipeLeft}
                    onPlayAudio={speak}
                />
            </Box>
        </VStack>
    );
};
