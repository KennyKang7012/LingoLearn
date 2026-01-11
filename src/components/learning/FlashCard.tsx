import { useState } from 'react';
import { Box, Text, VStack, IconButton, Badge, Flex, HStack } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import type { VocabularyCard } from '../../types';

interface FlashCardProps {
    card: VocabularyCard;
    onPlayAudio?: (text: string) => void;
}

const MotionBox = motion(Box);

export const FlashCard = ({ card, onPlayAudio }: FlashCardProps) => {
    const [isFlipped, setIsFlipped] = useState(false);

    // Modern Minimalist Design
    const bgFront = 'white';
    const bgBack = 'linear-gradient(135deg, #f8faff 0%, #edf2f7 100%)';

    const handleFlip = () => setIsFlipped(!isFlipped);

    const handleAudio = (e: React.MouseEvent) => {
        e.stopPropagation();
        onPlayAudio?.(card.word);
    };

    return (
        <Box w="100%" h="480px" perspective="1000px" onClick={handleFlip} cursor="pointer">
            <MotionBox
                w="100%"
                h="100%"
                position="relative"
                style={{ transformStyle: 'preserve-3d' }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 25 }}
                borderRadius="3xl"
                boxShadow="2xl"
                border="1px solid"
                borderColor="gray.100"
            >
                {/* Front - Word */}
                <Box
                    position="absolute"
                    w="100%"
                    h="100%"
                    bg={bgFront}
                    borderRadius="3xl"
                    p={8}
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    justifyContent="space-between"
                    style={{ backfaceVisibility: 'hidden' }}
                >
                    <Flex w="100%" justify="space-between" align="center">
                        <Badge px={4} py={1} borderRadius="full" bg="green.50" color="green.600" fontSize="xs" fontWeight="bold">
                            {card.category || '一般'}
                        </Badge>
                        <HStack gap={4}>
                            <IconButton
                                aria-label="Play audio"
                                variant="ghost"
                                size="sm"
                                onClick={handleAudio}
                                fontSize="xl"
                                _hover={{ color: 'blue.500' }}
                            >
                                🔊
                            </IconButton>
                            <IconButton
                                aria-label="Favorite"
                                variant="ghost"
                                size="sm"
                                fontSize="xl"
                                color="gray.300"
                                _hover={{ color: 'red.400' }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                ❤️
                            </IconButton>
                        </HStack>
                    </Flex>

                    <VStack gap={4} py={10} w="100%" px={4}>
                        <Text
                            fontSize={card.word.length > 12 ? "3xl" : card.word.length > 7 ? "4xl" : "5xl"}
                            fontWeight="800"
                            color="gray.800"
                            textAlign="center"
                            letterSpacing="tight"
                            wordBreak="break-word"
                            lineHeight="1.1"
                        >
                            {card.word.toLowerCase()}
                        </Text>
                        <Text fontSize="lg" color="gray.400" fontWeight="medium" textAlign="center">
                            {card.phonetic}
                        </Text>
                    </VStack>

                    <HStack gap={2} mb={4} opacity={0.6}>
                        <Text fontSize="sm" color="gray.500">🔄 點擊翻轉查看釋義</Text>
                    </HStack>
                </Box>

                {/* Back - Meaning & Sentence */}
                <Box
                    position="absolute"
                    w="100%"
                    h="100%"
                    bg={bgBack}
                    borderRadius="3xl"
                    p={10}
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    justifyContent="center"
                    style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)'
                    }}
                >
                    <VStack gap={8} w="100%">
                        <VStack gap={2}>
                            <Text fontSize="sm" color="blue.500" fontWeight="bold" letterSpacing="widest">釋義</Text>
                            <Text fontSize="4xl" fontWeight="800" color="gray.800">
                                {card.meaning}
                            </Text>
                        </VStack>

                        <Box p={8} bg="white" borderRadius="2xl" w="100%" shadow="sm" border="1px solid" borderColor="blue.50">
                            <Text fontSize="sm" color="blue.400" mb={3} fontWeight="bold">例句</Text>
                            <Text fontStyle="italic" color="gray.700" textAlign="left" fontSize="xl" lineHeight="tall">
                                "{card.sentence}"
                            </Text>
                        </Box>
                    </VStack>
                </Box>
            </MotionBox>
        </Box>
    );
};
