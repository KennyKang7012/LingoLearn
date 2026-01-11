import { Flex, Text } from '@chakra-ui/react';

interface StreakBadgeProps {
    streak: number;
}

export const StreakBadge = ({ streak }: StreakBadgeProps) => {
    return (
        <Flex
            align="center"
            justify="center"
            direction="column"
            p={4}
            bg="orange.50"
            border="1px solid"
            borderColor="orange.200"
            borderRadius="xl"
            w="100%"
        >
            <Text fontSize="4xl">🔥</Text>
            <Text fontSize="2xl" fontWeight="bold" color="orange.600">
                {streak}
            </Text>
            <Text fontSize="sm" color="orange.800" fontWeight="medium">
                連續天數
            </Text>
        </Flex>
    );
};
