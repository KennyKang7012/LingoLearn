import { Box, Button, Heading, Text, VStack } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';

interface QuizResultProps {
    score: number;
    total: number;
    onRetry: () => void;
}

export const QuizResult = ({ score, total, onRetry }: QuizResultProps) => {
    const navigate = useNavigate();

    return (
        <VStack
            gap={8}
            bg="whiteAlpha.900"
            backdropFilter="blur(20px)"
            p={10}
            borderRadius="3xl"
            shadow="2xl"
            textAlign="center"
            maxW="sm"
            mx="auto"
        >
            <Text fontSize="6xl">🎉</Text>
            <Heading size="xl" bgGradient="linear(to-r, teal.500, blue.600)" bgClip="text">
                測驗結束！
            </Heading>

            <Box>
                <Text fontSize="md" color="gray.500">您的得分</Text>
                <Text fontSize="5xl" fontWeight="900" color="teal.600">
                    {score} / {total}
                </Text>
            </Box>

            <VStack gap={4} w="100%" maxW="200px">
                <Button onClick={onRetry} colorScheme="teal" size="lg" w="100%" borderRadius="full" shadow="lg">
                    再試一次
                </Button>
                <Button onClick={() => navigate('/')} variant="ghost" colorScheme="gray" size="lg" w="100%" borderRadius="full">
                    回首頁
                </Button>
            </VStack>
        </VStack>
    );
};
