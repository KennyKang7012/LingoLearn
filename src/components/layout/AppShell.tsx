import { Box, Flex, useBreakpointValue, Container, Heading, Text, VStack } from '@chakra-ui/react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { DesktopLayout } from './DesktopLayout';

const TopNav = () => (
    <Box
        as="nav"
        bg="whiteAlpha.800"
        _dark={{ bg: "blackAlpha.800", borderColor: "gray.800", color: "teal.200" }}
        py={4}
        px={6}
        position="sticky"
        top={0}
        zIndex={10}
        shadow="sm"
    >
        <Flex justify="space-between" align="center">
            <Heading size="md" letterSpacing="tight">LingoLearn</Heading>
            <Flex align="center" gap={2} bg="teal.50" px={3} py={1} borderRadius="full">
                <Text fontSize="sm" fontWeight="bold" color="teal.600">🔥 3</Text>
            </Flex>
        </Flex>
    </Box>
);

const BottomTabs = () => {
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path;

    return (
        <Flex
            as="nav"
            bg="whiteAlpha.900"
            _dark={{ bg: "#1a1a1a", borderColor: "gray.800" }}
            backdropFilter="blur(20px)"
            borderTop="1px solid"
            borderColor="gray.100"
            position="fixed"
            bottom={0}
            w="100%"
            h="70px"
            justify="space-around"
            align="center"
            zIndex={10}
            pb="env(safe-area-inset-bottom)"
            shadow="0 -4px 20px rgba(0,0,0,0.05)"
        >
            <Link to="/">
                <VStack gap={1} p={2}>
                    <Box p={1} borderRadius="xl" bg={isActive('/') ? 'blue.50' : 'transparent'} color={isActive('/') ? 'blue.500' : 'gray.400'}>
                        <Text fontSize="xl">🏠</Text>
                    </Box>
                    <Text fontSize="xs" fontWeight={isActive('/') ? 'bold' : 'normal'} color={isActive('/') ? 'blue.600' : 'gray.500'}>首頁</Text>
                </VStack>
            </Link>
            <Link to="/practice">
                <VStack gap={1} p={2}>
                    <Box p={1} borderRadius="xl" bg={isActive('/practice') ? 'blue.50' : 'transparent'} color={isActive('/practice') ? 'blue.500' : 'gray.400'}>
                        <Text fontSize="xl">📖</Text>
                    </Box>
                    <Text fontSize="xs" fontWeight={isActive('/practice') ? 'bold' : 'normal'} color={isActive('/practice') ? 'blue.600' : 'gray.500'}>練習</Text>
                </VStack>
            </Link>
            <Link to="/progress">
                <VStack gap={1} p={2}>
                    <Box p={1} borderRadius="xl" bg={isActive('/progress') ? 'blue.50' : 'transparent'} color={isActive('/progress') ? 'blue.500' : 'gray.400'}>
                        <Text fontSize="xl">📈</Text>
                    </Box>
                    <Text fontSize="xs" fontWeight={isActive('/progress') ? 'bold' : 'normal'} color={isActive('/progress') ? 'blue.600' : 'gray.500'}>進度</Text>
                </VStack>
            </Link>
            <Link to="/settings">
                <VStack gap={1} p={2}>
                    <Box p={1} borderRadius="xl" bg={isActive('/settings') ? 'blue.50' : 'transparent'} color={isActive('/settings') ? 'blue.500' : 'gray.400'}>
                        <Text fontSize="xl">⚙️</Text>
                    </Box>
                    <Text fontSize="xs" fontWeight={isActive('/settings') ? 'bold' : 'normal'} color={isActive('/settings') ? 'blue.600' : 'gray.500'}>設置</Text>
                </VStack>
            </Link>
        </Flex>
    );
};

const Sidebar = () => {
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path;

    return (
        <VStack
            as="aside"
            bg="whiteAlpha.600"
            _dark={{ bg: "gray.900", borderColor: "gray.800" }}
            backdropFilter="blur(20px)"
            borderRight="1px solid"
            borderColor="whiteAlpha.400"
            w="260px"
            h="100vh"
            position="fixed"
            left={0}
            top={0}
            pt={12}
            gap={2}
            align="stretch"
            px={4}
            shadow="lg"
        >
            <Heading size="lg" bgGradient="linear(to-r, teal.500, blue.600)" bgClip="text" mb={8} px={4}>LingoLearn</Heading>

            <Link to="/">
                <Box p={4} borderRadius="2xl" bg={isActive('/') ? 'white' : 'transparent'} transition="all 0.2s" shadow={isActive('/') ? 'md' : 'none'}>
                    <Flex align="center" gap={4}>
                        <Text fontSize="xl">🏠</Text>
                        <Text fontWeight="bold" color={isActive('/') ? 'blue.700' : 'gray.500'}>首頁</Text>
                    </Flex>
                </Box>
            </Link>
            <Link to="/practice">
                <Box p={4} borderRadius="2xl" bg={isActive('/practice') ? 'white' : 'transparent'} transition="all 0.2s" shadow={isActive('/practice') ? 'md' : 'none'}>
                    <Flex align="center" gap={4}>
                        <Text fontSize="xl">📖</Text>
                        <Text fontWeight="bold" color={isActive('/practice') ? 'blue.700' : 'gray.500'}>練習</Text>
                    </Flex>
                </Box>
            </Link>
            <Link to="/progress">
                <Box p={4} borderRadius="2xl" bg={isActive('/progress') ? 'white' : 'transparent'} transition="all 0.2s" shadow={isActive('/progress') ? 'md' : 'none'}>
                    <Flex align="center" gap={4}>
                        <Text fontSize="xl">📈</Text>
                        <Text fontWeight="bold" color={isActive('/progress') ? 'blue.700' : 'gray.500'}>進度</Text>
                    </Flex>
                </Box>
            </Link>
            <Link to="/settings">
                <Box p={4} borderRadius="2xl" bg={isActive('/settings') ? 'white' : 'transparent'} transition="all 0.2s" shadow={isActive('/settings') ? 'md' : 'none'}>
                    <Flex align="center" gap={4}>
                        <Text fontSize="xl">⚙️</Text>
                        <Text fontWeight="bold" color={isActive('/settings') ? 'blue.700' : 'gray.500'}>設置</Text>
                    </Flex>
                </Box>
            </Link>
        </VStack>
    );
};

export const AppShell = () => {
    const isMobile = useBreakpointValue({ base: true, md: false });
    const isDesktop = useBreakpointValue({ base: false, lg: true });

    return (
        <Flex
            direction="column"
            minH="100vh"
            bgGradient="linear(to-br, gray.50, teal.50, blue.50)"
            _dark={{ bgGradient: "linear(to-br, gray.900, gray.800, #0a0a0a)", color: "white" }}
        >
            {/* Top Navigation (Mobile) */}
            {isMobile && <TopNav />}

            {/* Main Content Area */}
            <Box
                as="main"
                flex={1}
                ml={!isMobile ? '260px' : 0}
                mb={isMobile ? '80px' : 0}
                h={!isMobile ? '100vh' : 'auto'}
            >
                {isDesktop ? (
                    <DesktopLayout />
                ) : (
                    <Container maxW="container.md" py={6}>
                        <Outlet />
                    </Container>
                )}
            </Box>

            {/* Navigation (Responsive) */}
            {isMobile ? <BottomTabs /> : <Sidebar />}
        </Flex>
    );
};
