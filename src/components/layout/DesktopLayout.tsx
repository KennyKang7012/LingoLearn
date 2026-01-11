import { Box, Flex, Text } from '@chakra-ui/react';
import { Outlet } from 'react-router-dom';
import { StreakBadge } from '../profile/StreakBadge';
import { useProgressStore } from '../../store/useProgressStore';

export const DesktopLayout = () => {
    const streak = useProgressStore(state => state.progress.streak);

    return (
        <Flex w="100%" h="100%" gap={8} p={8} overflow="hidden">
            {/* Main Content (Middle) - Glass Card */}
            <Box
                flex={1}
                bg="whiteAlpha.900"
                backdropFilter="blur(20px)"
                borderRadius="3xl"
                shadow="2xl"
                p={8}
                overflowY="auto"
                position="relative"
            >
                <Outlet />
            </Box>

            {/* Right Sidebar (Details/Stats) - Transparent Glass */}
            <Box w="320px" display={{ base: 'none', lg: 'block' }}>
                <Box position="sticky" top="0" zIndex={1}>
                    <StreakBadge streak={streak} />

                    <Box mt={6} p={6} bg="white" borderRadius="2xl" shadow="lg" border="1px solid" borderColor="gray.100">
                        <Text fontWeight="bold" color="gray.700" mb={2} fontSize="lg">今日目標</Text>
                        <Text color="gray.500" fontSize="sm">已完成 3 / 10 個單字</Text>
                        {/* Simple progress bar */}
                        <Box w="100%" h="6px" bg="gray.100" borderRadius="full" mt={3}>
                            <Box w="30%" h="100%" bg="teal.400" borderRadius="full" boxShadow="0 0 10px teal" />
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Flex>
    );
};
