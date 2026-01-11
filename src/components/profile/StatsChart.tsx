import { Box, Text, VStack, HStack } from '@chakra-ui/react';

interface StatsChartProps {
    data: number[];
    labels: string[];
}

export const DailyStatsChart = ({ data, labels }: StatsChartProps) => {
    const maxVal = Math.max(...data, 1);

    return (
        <HStack h="200px" align="flex-end" justify="space-between" w="100%" gap={2}>
            {data.map((val, idx) => (
                <VStack key={idx} h="100%" justify="flex-end" flex={1} gap={2}>
                    <Box
                        w="100%"
                        h={`${(val / maxVal) * 100}%`}
                        bgGradient="linear(to-t, teal.300, blue.400)"
                        borderRadius="md"
                        transition="all 0.4s"
                        _hover={{ opacity: 0.8, transform: 'scaleY(1.05)' }}
                        position="relative"
                        role="group"
                    >
                        {val > 0 && (
                            <Box
                                position="absolute"
                                top="-25px"
                                left="50%"
                                transform="translateX(-50%)"
                                bg="gray.800"
                                color="white"
                                fontSize="xs"
                                px={2}
                                py={1}
                                borderRadius="md"
                                opacity={0}
                                _groupHover={{ opacity: 1 }}
                                transition="opacity 0.2s"
                            >
                                {val}
                            </Box>
                        )}
                    </Box>
                    <Text fontSize="xs" color="gray.500" fontWeight="medium">{labels[idx]}</Text>
                </VStack>
            ))}
        </HStack>
    );
};
