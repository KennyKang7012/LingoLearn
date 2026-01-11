import { Box, VStack, Heading, Text, Flex, SimpleGrid } from '@chakra-ui/react';
import { useProgressStore } from '../store/useProgressStore';
import { DailyStatsChart } from '../components/profile/StatsChart';

export const ProgressPage = () => {
    const { streak, totalLearned } = useProgressStore((state) => state.progress);

    // Mock data for chart
    const days = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];
    const data = [5, 12, 8, 15, 3, 20, 10]; // Mock activity

    return (
        <VStack gap={8} w="100%" pb={20}>
            {/* Header / Streak */}
            <Flex
                w="100%"
                p={8}
                bg="white"
                borderRadius="3xl"
                direction="column"
                align="center"
                shadow="xl"
                position="relative"
                overflow="hidden"
                border="1px solid"
                borderColor="gray.100"
            >
                <Heading size="lg" mb={2} color="gray.700">學習進度</Heading>
                <Text fontSize="6xl" fontWeight="900" bgGradient="linear(to-r, teal.500, blue.500)" bgClip="text">{streak}</Text>
                <Text fontSize="lg" color="gray.500">連續天數 (Days)</Text>
            </Flex>

            {/* Stats Grid */}
            <SimpleGrid columns={2} gap={4} w="100%">
                <Box p={6} bg="whiteAlpha.900" backdropFilter="blur(10px)" borderRadius="2xl" shadow="lg">
                    <Text color="gray.500" fontSize="sm" mb={1}>已學單字</Text>
                    <Text fontSize="3xl" fontWeight="bold" color="teal.600">{totalLearned}</Text>
                </Box>
                <Box p={6} bg="whiteAlpha.900" backdropFilter="blur(10px)" borderRadius="2xl" shadow="lg">
                    <Text color="gray.500" fontSize="sm" mb={1}>測驗平均分</Text>
                    <Text fontSize="3xl" fontWeight="bold" color="orange.400">85%</Text>
                </Box>
            </SimpleGrid>

            {/* Activity Chart */}
            <Box w="100%" p={6} bg="whiteAlpha.900" backdropFilter="blur(10px)" borderRadius="3xl" shadow="lg">
                <Heading size="sm" mb={6} color="gray.700">本週活躍度</Heading>
                <DailyStatsChart data={data} labels={days} />
            </Box>

            {/* Achievements/Badges */}
            <VStack w="100%" align="stretch" gap={4}>
                <Heading size="sm" color="gray.600" ml={2}>近期成就</Heading>
                <Flex gap={4} overflowX="auto" pb={4} css={{ '&::-webkit-scrollbar': { display: 'none' } }}>
                    {['🚀 起步', '🎯 神射手', '🔥 堅持不懈'].map((badge, i) => (
                        <Box
                            key={i}
                            minW="120px"
                            p={4}
                            bg="white"
                            borderRadius="2xl"
                            textAlign="center"
                            shadow="md"
                            border="1px solid"
                            borderColor="gray.100"
                        >
                            <Text fontSize="2xl" mb={2}>{badge.split(' ')[0]}</Text>
                            <Text fontSize="sm" fontWeight="bold" color="gray.700">{badge.split(' ')[1]}</Text>
                        </Box>
                    ))}
                </Flex>
            </VStack>
        </VStack>
    );
};
