import { Box, VStack, Heading, Text, Flex, SimpleGrid } from '@chakra-ui/react';
import { useProgressStore } from '../store/useProgressStore';
import { DailyStatsChart } from '../components/profile/StatsChart';

export const ProgressPage = () => {
    const { streak, totalLearned, badges, dailyStats, dailyGoal } = useProgressStore((state) => state.progress);

    // Mock data for chart
    const days = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];
    const data = [5, 12, 8, 15, 3, 20, 10]; // Mock activity

    return (
        <VStack gap={8} w="100%" pb={20} align="stretch">
            <Heading size="lg" color="gray.800" _dark={{ color: "white" }} px={2}>學習概覽</Heading>

            {/* Stats Grid - 6 Cards */}
            <SimpleGrid columns={{ base: 2, md: 3 }} gap={4} w="100%">
                {(() => {
                    const today = new Date().toISOString().split('T')[0];
                    const todayStats = dailyStats[today] || { wordsLearned: 0, timeSpent: 0 };
                    const statsCount = Object.keys(dailyStats).length;

                    // Simple estimate for practice count: totalLearned / 5 (since we learn in sessions)
                    const estimatedPracticeCount = Math.ceil(totalLearned / 5);
                    // Simple estimate for hours: totalLearned * 2 minutes / 60
                    const estimatedHours = (totalLearned * 2 / 60).toFixed(1);
                    const goal = dailyGoal || 10;

                    const stats = [
                        { label: '連續天數', value: streak.toString(), unit: '天', icon: '📈', color: 'green.50', sub: streak > 0 ? '目標 30 天' : '快開始吧！', progress: Math.min((streak / 30) * 100, 100) },
                        { label: '掌握單字', value: totalLearned.toString(), unit: '個', icon: '📖', color: 'purple.50', sub: '累計掌握' },
                        { label: '今日單字', value: todayStats.wordsLearned.toString(), unit: '個', icon: '📝', color: 'teal.50', sub: `今日目標 ${goal}`, progress: Math.min((todayStats.wordsLearned / goal) * 100, 100) },
                        { label: '學習天數', value: statsCount.toString(), unit: '天', icon: '📅', color: 'blue.50', sub: '總累計天數' },
                        { label: '練習次數', value: estimatedPracticeCount.toString(), unit: '次', icon: '🎯', color: 'orange.50', sub: '累計完成' },
                        { label: '學習時長', value: estimatedHours, unit: '小時', icon: '⏰', color: 'pink.50', sub: '累計投入' },
                    ];

                    return stats.map((stat, i) => (
                        <Box
                            key={i}
                            p={5}
                            bg="white"
                            _dark={{ bg: "gray.800", borderColor: "gray.700" }}
                            borderRadius="2xl"
                            shadow="sm"
                            border="1px solid"
                            borderColor="gray.100"
                            position="relative"
                            overflow="hidden"
                        >
                            {/* Decorative Circle Icon Background */}
                            <Box position="absolute" top="-10px" right="-10px" w="60px" h="60px" bg={stat.color} borderRadius="full" opacity={0.5} zIndex={0} />

                            <VStack align="start" gap={2} position="relative" zIndex={1}>
                                <Flex align="center" gap={2}>
                                    <Text fontSize="lg">{stat.icon}</Text>
                                    <Text fontSize="xs" fontWeight="bold" color="gray.500">{stat.label}</Text>
                                </Flex>

                                <Flex align="baseline" gap={1}>
                                    <Text fontSize="3xl" fontWeight="800" color="gray.800" _dark={{ color: "white" }}>{stat.value}</Text>
                                    <Text fontSize="xs" fontWeight="bold" color="gray.400">{stat.unit}</Text>
                                </Flex>

                                <Text fontSize="2xs" color="gray.400">{stat.sub}</Text>

                                {stat.progress !== undefined && (
                                    <Box w="100%" h="4px" bg="gray.100" borderRadius="full" mt={2}>
                                        <Box w={`${stat.progress}%`} h="100%" bg="blue.400" borderRadius="full" />
                                    </Box>
                                )}
                            </VStack>
                        </Box>
                    ));
                })()}
            </SimpleGrid>

            {/* Activity Chart */}
            <Box w="100%" p={8} bg="white" _dark={{ bg: "gray.800", borderColor: "gray.700" }} borderRadius="3xl" shadow="sm" border="1px solid" borderColor="gray.100">
                <Heading size="md" mb={8} color="gray.800" _dark={{ color: "white" }}>本週學習趨勢</Heading>
                <DailyStatsChart data={data} labels={days} />
            </Box>

            {/* Achievements Section */}
            <VStack w="100%" align="stretch" gap={4}>
                <Heading size="md" color="gray.800" ml={2}>榮譽成就</Heading>
                <Flex gap={4} overflowX="auto" pb={4} px={2} css={{ '&::-webkit-scrollbar': { display: 'none' } }}>
                    {badges.map((badge, i) => (
                        <VStack
                            key={i}
                            minW="100px"
                            p={5}
                            bg="white"
                            _dark={{ bg: "gray.800", borderColor: "gray.700" }}
                            borderRadius="2xl"
                            textAlign="center"
                            shadow="sm"
                            border="1px solid"
                            borderColor="gray.100"
                            gap={2}
                        >
                            <Box w="50px" h="50px" bg="yellow.50" _dark={{ bg: "yellow.900/40" }} borderRadius="full" display="flex" alignItems="center" justifyContent="center" fontSize="2xl">
                                🏆
                            </Box>
                            <Text fontSize="xs" fontWeight="black" color="gray.700" _dark={{ color: "gray.200" }}>{badge}</Text>
                        </VStack>
                    ))}
                </Flex>
            </VStack>
        </VStack>
    );
};
