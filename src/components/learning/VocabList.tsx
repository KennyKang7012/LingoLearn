import { Box, Flex, Text } from '@chakra-ui/react';
// @ts-ignore
import { FixedSizeList as List } from 'react-window';
import { useVocabStore } from '../../store/useVocabStore';
// @ts-ignore
import React from 'react';

const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => {
    // @ts-ignore
    const vocabList = useVocabStore((state: any) => state.vocabList);
    const card = vocabList[index];

    return (
        <div style={{ ...style, padding: '8px 16px' }}>
            <Flex
                align="center"
                justify="space-between"
                p={4}
                bg="whiteAlpha.800"
                backdropFilter="blur(5px)"
                borderRadius="xl"
                shadow="sm"
                transition="all 0.2s"
                _hover={{ transform: 'translateY(-2px)', shadow: 'md', bg: 'white' }}
                cursor="pointer"
            >
                <Box>
                    <Text fontWeight="bold" fontSize="lg" color="teal.800">{card.word}</Text>
                    <Text fontSize="sm" color="gray.600">{card.meaning}</Text>
                </Box>
                <Box
                    px={3} py={1} borderRadius="full" fontSize="xs" fontWeight="bold"
                    bg={card.difficulty === 'hard' ? 'red.100' : card.difficulty === 'medium' ? 'yellow.100' : 'green.100'}
                    color={card.difficulty === 'hard' ? 'red.700' : card.difficulty === 'medium' ? 'yellow.700' : 'green.700'}
                >
                    {card.difficulty === 'hard' ? '困難' : card.difficulty === 'medium' ? '中等' : '簡單'}
                </Box>
            </Flex>
        </div>
    );
};

export const VocabList = () => {
    // @ts-ignore
    const vocabList = useVocabStore((state: any) => state.vocabList);

    return (
        <Box w="100%" h="100%">
            <List
                height={600}
                itemCount={vocabList.length}
                itemSize={90}
                width="100%"
            >
                {Row}
            </List>
        </Box>
    );
};
