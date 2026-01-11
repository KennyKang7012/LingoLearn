import { Box, VStack, Heading, Text, SimpleGrid, Flex, Button, HStack } from '@chakra-ui/react';
import { useProgressStore } from '../store/useProgressStore';
import { useColorMode } from '../hooks/useColorMode';
import { useNavigate } from 'react-router-dom';

export const SettingsPage = () => {
    const navigate = useNavigate();
    const { colorMode, toggleColorMode } = useColorMode();
    const { dailyGoal } = useProgressStore((state) => state.progress);
    const setDailyGoal = useProgressStore((state) => state.setDailyGoal);

    const handleFeatureNotReady = (feature: string) => {
        alert(`${feature} 功能即將上線，敬請期待！`);
    };

    const adjustGoal = (amount: number) => {
        const newGoal = Math.max(5, Math.min(100, (dailyGoal || 10) + amount));
        setDailyGoal(newGoal);
    };

    return (
        <VStack gap={8} align="stretch" w="100%" pb={10}>
            <Heading size="lg" color="gray.800" _dark={{ color: "white" }} px={2}>設置</Heading>

            {/* Profile Section */}
            <Box p={8} bg="white" borderRadius="3xl" shadow="sm" border="1px solid" borderColor="gray.100" _dark={{ bg: "gray.800", borderColor: "gray.700" }}>
                <Flex align="center" gap={6}>
                    <Box w="80px" h="80px" borderRadius="full" bgGradient="linear(to-br, blue.400, purple.500)" display="flex" alignItems="center" justifyContent="center">
                        <Text fontSize="4xl" color="white">👤</Text>
                    </Box>
                    <VStack align="start" gap={1}>
                        <Text fontSize="xl" fontWeight="black" color="gray.800" _dark={{ color: "white" }}>體驗用戶</Text>
                        <Text fontSize="sm" color="gray.500" _dark={{ color: "gray.400" }}>guest@lingolearn.com</Text>
                    </VStack>
                    <Button
                        ml="auto"
                        variant="outline"
                        size="sm"
                        borderRadius="full"
                        color="blue.500"
                        onClick={() => handleFeatureNotReady("編輯資料")}
                    >
                        編輯資料
                    </Button>
                </Flex>
            </Box>

            {/* Settings Groups */}
            <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
                {/* Learning Preferences */}
                <Box p={6} bg="white" borderRadius="2xl" shadow="sm" border="1px solid" borderColor="gray.100" _dark={{ bg: "gray.800", borderColor: "gray.700" }}>
                    <Heading size="xs" mb={4} color="blue.500" textTransform="uppercase">學習設置</Heading>
                    <VStack align="stretch" gap={4}>
                        <Flex justify="space-between" align="center">
                            <Text fontWeight="bold" color="gray.700" _dark={{ color: "gray.200" }}>每日學習目標</Text>
                            <HStack gap={3}>
                                <Button size="xs" onClick={() => adjustGoal(-5)} disabled={dailyGoal <= 5}>-</Button>
                                <Text color="blue.600" _dark={{ color: "blue.300" }} fontWeight="bold" minW="60px" textAlign="center">{dailyGoal || 10} 詞</Text>
                                <Button size="xs" onClick={() => adjustGoal(5)} disabled={dailyGoal >= 100}>+</Button>
                            </HStack>
                        </Flex>
                        <Box h="1px" bg="gray.100" _dark={{ bg: "gray.700" }} />
                        <Flex justify="space-between" align="center">
                            <Text fontWeight="bold" color="gray.700" _dark={{ color: "gray.200" }}>管理中心</Text>
                            <Button size="xs" colorScheme="blue" variant="outline" borderRadius="full" onClick={() => navigate('/admin')}>前往設定</Button>
                        </Flex>
                        <Box h="1px" bg="gray.100" _dark={{ bg: "gray.700" }} />
                        <Flex justify="space-between" align="center">
                            <Text fontWeight="bold" color="gray.700" _dark={{ color: "gray.200" }}>語音自動播放</Text>
                            <Button size="xs" colorScheme="blue" variant="solid" borderRadius="full" onClick={() => handleFeatureNotReady("語音設置")}>開啟</Button>
                        </Flex>
                    </VStack>
                </Box>

                {/* System Settings */}
                <Box p={6} bg="white" borderRadius="2xl" shadow="sm" border="1px solid" borderColor="gray.100" _dark={{ bg: "gray.800", borderColor: "gray.700" }}>
                    <Heading size="xs" mb={4} color="purple.500" textTransform="uppercase">系統設置</Heading>
                    <VStack align="stretch" gap={4}>
                        <Flex justify="space-between" align="center">
                            <Text fontWeight="bold" color="gray.700" _dark={{ color: "gray.200" }}>深色模式</Text>
                            <Button
                                size="xs"
                                colorScheme={colorMode === 'light' ? "gray" : "purple"}
                                variant={colorMode === 'light' ? "outline" : "solid"}
                                borderRadius="full"
                                onClick={toggleColorMode}
                            >
                                {colorMode === 'light' ? '關閉' : '開啟'}
                            </Button>
                        </Flex>
                        <Box h="1px" bg="gray.100" _dark={{ bg: "gray.700" }} />
                        <Flex justify="space-between" align="center">
                            <Text fontWeight="bold" color="gray.700" _dark={{ color: "gray.200" }}>切換語言</Text>
                            <Text color="gray.500" _dark={{ color: "gray.400" }} cursor="pointer" onClick={() => handleFeatureNotReady("語言切換")}>繁體中文</Text>
                        </Flex>
                        <Box h="1px" bg="gray.100" _dark={{ bg: "gray.700" }} />
                        <Flex justify="space-between" align="center">
                            <Text fontWeight="bold" color="gray.700" _dark={{ color: "gray.200" }}>當前版本</Text>
                            <Text color="gray.400">v1.3.0 (Pro)</Text>
                        </Flex>
                    </VStack>
                </Box>
            </SimpleGrid>

            {/* Danger Zone */}
            <Box p={6} bg="red.50" borderRadius="2xl" border="1px dashed" borderColor="red.200" _dark={{ bg: "red.900/20", borderColor: "red.800" }}>
                <VStack align="start" gap={4}>
                    <Text fontWeight="black" color="red.600" _dark={{ color: "red.400" }}>危險區域</Text>
                    <Text fontSize="sm" color="red.500" _dark={{ color: "red.300" }}>這將永久刪除所有學習數據，且無法復原。</Text>
                    <Button colorScheme="red" variant="solid" shadow="sm" onClick={() => handleFeatureNotReady("數據重置")}>重置所有進度</Button>
                </VStack>
            </Box>
        </VStack>
    );
};
