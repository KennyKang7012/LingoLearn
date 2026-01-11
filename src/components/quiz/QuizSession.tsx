import { useState } from 'react';
import { Box, Text, VStack, Flex, Heading } from '@chakra-ui/react';
import { useQuizEngine } from '../../hooks/useQuizEngine';
import { QuizOption } from './QuizOption';
import { QuizResult } from './QuizResult';
import { mockQuizQuestions } from '../../data/mock';
import { useProgressStore } from '../../store/useProgressStore';

export const QuizSession = () => {
    const saveResult = useProgressStore((state) => state.saveQuizResult);
    const [selected, setSelected] = useState<string | null>(null);

    const {
        currentQuestion,
        currentIndex,
        totalQuestions,
        score,
        // timeLeft, // Can add timer later if needed
        feedback,
        isFinished,
        submitAnswer
    } = useQuizEngine({
        questions: mockQuizQuestions,
        onComplete: (finalScore) => {
            saveResult(finalScore);
        }
    });

    if (isFinished) return <QuizResult score={score} total={totalQuestions} onRetry={() => window.location.reload()} />;
    if (!currentQuestion) return <Text color="white">載入測驗中...</Text>;

    const handleAnswer = (answer: string) => {
        if (!selected && !feedback) {
            setSelected(answer);
            // Submit immediately to let engine handle feedback state
            submitAnswer(answer);

            // Reset selection after delay (engine usually handles next question delay)
            setTimeout(() => {
                setSelected(null);
            }, 1000);
        }
    };

    const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;

    return (
        <VStack w="100%" maxW="md" mx="auto" gap={6} h="100%" justify="center">
            {/* Header Stats */}
            <Flex w="100%" justify="space-between" align="center" color="white" px={2}>
                <Text fontWeight="bold" fontSize="lg">第 {currentIndex + 1} / {totalQuestions} 題</Text>
                <Text fontWeight="bold" fontSize="lg">得分: {score}</Text>
            </Flex>

            {/* Progress Bar */}
            <Box w="100%" h="8px" bg="whiteAlpha.300" borderRadius="full" overflow="hidden">
                <Box h="100%" bg="teal.300" w={`${progressPercent}%`} transition="width 0.3s ease" />
            </Box>

            <Box
                w="100%"
                bg="white"
                borderRadius="3xl"
                p={8}
                shadow="2xl"
                position="relative"
            >
                <Flex justify="flex-end" mb={4}>
                    <Text fontSize="sm" color="gray.400">⏳ 計時中...</Text>
                </Flex>

                <Heading size="lg" mb={8} textAlign="center" color="gray.700">
                    {currentQuestion?.question}
                </Heading>

                <VStack w="100%" gap={4}>
                    {currentQuestion?.options ? (
                        currentQuestion.options.map((opt) => (
                            <QuizOption
                                key={opt}
                                text={opt}
                                onClick={() => handleAnswer(opt)}
                                disabled={!!selected || !!feedback}
                            />
                        ))
                    ) : (
                        <Text>填空題功能開發中...</Text>
                    )}
                </VStack>

                {/* Feedback Display */}
                {feedback && (
                    <Box
                        mt={6}
                        p={3}
                        bg={feedback === 'correct' ? 'green.100' : 'red.100'}
                        color={feedback === 'correct' ? 'green.800' : 'red.800'}
                        borderRadius="xl"
                        textAlign="center"
                        fontWeight="bold"
                        animation="fadeIn 0.3s"
                    >
                        {feedback === 'correct' ? '🎉 正確！' : '❌ 不正確'}
                    </Box>
                )}
            </Box>
        </VStack>
    );
};
