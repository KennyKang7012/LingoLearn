import { Box, Flex, Heading, Text, VStack, SimpleGrid, Button } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useProgressStore } from '../store/useProgressStore';

export const Dashboard = () => {
    const navigate = useNavigate();
    const { streak, totalLearned, dailyStats, dailyGoal } = useProgressStore((state) => state.progress);

    // Calculate today's progress
    const today = new Date().toISOString().split('T')[0];
    const todayStats = dailyStats[today] || { wordsLearned: 0 };
    const goal = dailyGoal || 10;
    const progressPercent = Math.min((todayStats.wordsLearned / goal) * 100, 100);

    return (
        <VStack gap={8} align="stretch" w="100%" pb={10}>
            {/* Top Progress Bar Widget */}
            <Box px={2}>
                <Flex justify="space-between" align="bottom" mb={2}>
                    <Text fontWeight="bold" fontSize="sm" color="gray.600" _dark={{ color: "gray.400" }}>今日進度</Text>
                    <Text fontWeight="bold" fontSize="sm" color="teal.500">{Math.round(progressPercent)}%</Text>
                </Flex>
                <Box h="8px" bg="gray.100" _dark={{ bg: "gray.800" }} borderRadius="full" overflow="hidden">
                    <Box
                        w={`${progressPercent}%`}
                        h="100%"
                        bgGradient="to-r"
                        gradientFrom="teal.400"
                        gradientTo="blue.500"
                        borderRadius="full"
                        transition="width 0.5s ease-out"
                    />
                </Box>
            </Box>

            {/* Welcome Message Section */}
            <Box
                p={10}
                borderRadius="3xl"
                bg="blue.600"
                backgroundImage="linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)"
                color="white"
                shadow="2xl"
                position="relative"
                overflow="hidden"
                _after={{
                    content: '""',
                    position: 'absolute',
                    top: '-50%',
                    right: '-10%',
                    w: '300px',
                    h: '300px',
                    bg: 'whiteAlpha.100',
                    borderRadius: 'full',
                    filter: 'blur(50px)',
                    zIndex: 0
                }}
            >
                <VStack align="start" gap={5} position="relative" zIndex={1}>
                    <VStack align="start" gap={1}>
                        <Heading size="xl" fontWeight="900">歡迎回來！</Heading>
                        <Text opacity={0.9} fontSize="lg">今天也要加油學習新單字哦</Text>
                    </VStack>

                    <Flex gap={10} mt={2} w="100%">
                        <VStack align="start" gap={0}>
                            <Text fontSize="xs" opacity={0.7} fontWeight="bold">今日學習</Text>
                            <Text fontSize="2xl" fontWeight="900">{todayStats.wordsLearned}</Text>
                        </VStack>
                        <VStack align="start" gap={0}>
                            <Text fontSize="xs" opacity={0.7} fontWeight="bold">連續天數</Text>
                            <Text fontSize="2xl" fontWeight="900">{streak}</Text>
                        </VStack>
                        <VStack align="start" gap={0}>
                            <Text fontSize="xs" opacity={0.7} fontWeight="bold">總掌握單字</Text>
                            <Text fontSize="2xl" fontWeight="900">{totalLearned}</Text>
                        </VStack>
                    </Flex>

                    <Button
                        bg="white"
                        color="blue.600"
                        size="lg"
                        height="60px"
                        px={12}
                        borderRadius="full"
                        fontSize="xl"
                        fontWeight="900"
                        _hover={{ transform: 'scale(1.05)', shadow: 'dark-lg' }}
                        transition="all 0.2s"
                        onClick={() => navigate('/practice')}
                        boxShadow="0 4px 15px rgba(0,0,0,0.2)"
                    >
                        ▶ 開始學習
                    </Button>
                </VStack>
            </Box>

            {/* Quick Start Grid */}
            <Box>
                <Heading size="md" mb={4} color="gray.700">快速開始</Heading>
                <SimpleGrid columns={2} gap={4}>
                    {[
                        { title: '單字學習', sub: '學習新單字', icon: '📖', color: 'blue.50' },
                        { title: '練習測試', sub: '鞏固記憶', icon: '▶', color: 'blue.50' },
                        { title: '學習進度', sub: '查看統計', icon: '📈', color: 'blue.50' },
                        { title: '我的收藏', sub: '複習重點', icon: '⭐', color: 'blue.50' },
                    ].map((item, i) => (
                        <VStack
                            key={i}
                            p={6}
                            bg="white"
                            _dark={{ bg: "gray.800", borderColor: "gray.700" }}
                            borderRadius="2xl"
                            shadow="sm"
                            border="1px solid"
                            borderColor="gray.100"
                            align="center"
                            gap={3}
                            transition="all 0.2s"
                            _hover={{ transform: 'translateY(-4px)', shadow: 'md', borderColor: 'blue.200' }}
                            cursor="pointer"
                            onClick={() => {
                                if (item.title === '學習進度') navigate('/progress');
                                else navigate('/practice');
                            }}
                        >
                            <Box
                                w="60px"
                                h="60px"
                                bg={item.color}
                                _dark={{ bg: "whiteAlpha.100" }}
                                borderRadius="full"
                                display="flex"
                                alignItems="center"
                                justifyContent="center"
                                fontSize="2xl"
                            >
                                {item.icon}
                            </Box>
                            <VStack gap={0}>
                                <Text fontWeight="bold" color="gray.800" _dark={{ color: "white" }}>{item.title}</Text>
                                <Text fontSize="xs" color="gray.500" _dark={{ color: "gray.400" }}>{item.sub}</Text>
                            </VStack>
                        </VStack>
                    ))}
                </SimpleGrid>
            </Box>

            {/* Study Categories */}
            <Box>
                <Flex justify="space-between" align="center" mb={4}>
                    <Heading size="md" color="gray.700" _dark={{ color: "white" }}>學習分類</Heading>
                    <Button variant="ghost" size="sm" color="blue.500" onClick={() => alert('分類功能即將推出更多內容！')}>查看全部</Button>
                </Flex>
                <SimpleGrid columns={3} gap={4}>
                    {[
                        { title: '食物', icon: '🍎', count: '45 詞' },
                        { title: '動物', icon: '🐘', count: '32 詞' },
                        { title: '科技', icon: '💻', count: '28 詞' },
                    ].map((item, i) => (
                        <VStack
                            key={i}
                            p={4}
                            bg="white"
                            _dark={{ bg: "gray.800", borderColor: "gray.700" }}
                            borderRadius="2xl"
                            shadow="sm"
                            align="center"
                            _hover={{ shadow: 'md', transform: 'scale(1.05)' }}
                            transition="all 0.2s"
                            cursor="pointer"
                            onClick={() => alert(`即將開始 ${item.title} 分類學習`)}
                        >
                            <Text fontSize="3xl">{item.icon}</Text>
                            <Text fontWeight="bold" fontSize="sm" color="gray.700" _dark={{ color: "gray.200" }}>{item.title}</Text>
                            <Text fontSize="2xs" color="gray.400">{item.count}</Text>
                        </VStack>
                    ))}
                </SimpleGrid>
            </Box>
        </VStack>
    );
};
