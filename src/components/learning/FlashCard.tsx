import { useState } from 'react';
import { Box, Text, VStack, IconButton } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import type { VocabularyCard } from '../../types';

interface FlashCardProps {
    card: VocabularyCard;
    onPlayAudio?: (text: string) => void;
}

const MotionBox = motion(Box);

export const FlashCard = ({ card, onPlayAudio }: FlashCardProps) => {
    const [isFlipped, setIsFlipped] = useState(false);

    // New Gradient Designs
    const bgFront = 'linear-gradient(135deg, #ffffff 0%, #f0f7ff 100%)';
    const bgBack = 'linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%)';

    const handleFlip = () => setIsFlipped(!isFlipped);

    const handleAudio = (e: React.MouseEvent) => {
        e.stopPropagation();
        onPlayAudio?.(card.word);
    };

    return (
        <Box w="100%" h="420px" perspective="1000px" onClick={handleFlip} cursor="pointer">
            <MotionBox
                w="100%"
                h="100%"
                position="relative"
                style={{ transformStyle: 'preserve-3d' }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                borderRadius="3xl"
                boxShadow="2xl"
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
                    justifyContent="center"
                    style={{ backfaceVisibility: 'hidden' }}
                    border="4px solid"
                    borderColor="white"
                >
                    <VStack gap={6}>
                        <Text
                            fontSize="5xl"
                            fontWeight="900"
                            color="teal.600"
                            textAlign="center"
                        >
                            {card.word}
                        </Text>
                        <IconButton
                            aria-label="Play pronunciation"
                            onClick={handleAudio}
                            variant="outline"
                            colorScheme="teal"
                            size="lg"
                            borderWidth="2px"
                            _hover={{ bg: 'teal.50', transform: 'scale(1.1)' }}
                        >
                            🔊
                        </IconButton>
                    </VStack>
                    <Text position="absolute" bottom={6} color="gray.400" fontSize="sm" fontWeight="medium" letterSpacing="wide">
                        點擊翻轉查看釋義
                    </Text>
                </Box>

                {/* Back - Meaning & Sentence */}
                <Box
                    position="absolute"
                    w="100%"
                    h="100%"
                    bg={bgBack}
                    borderRadius="3xl"
                    p={8}
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    justifyContent="center"
                    style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)'
                    }}
                    border="4px solid"
                    borderColor="white"
                >
                    <VStack gap={6} w="100%">
                        <Text fontSize="4xl" fontWeight="bold" color="teal.800">
                            {card.meaning}
                        </Text>
                        <Box p={6} bg="whiteAlpha.600" backdropFilter="blur(5px)" borderRadius="xl" w="100%" shadow="sm">
                            <Text fontStyle="italic" color="teal.900" textAlign="center" fontSize="lg">
                                "{card.sentence}"
                            </Text>
                        </Box>
                    </VStack>
                </Box>
            </MotionBox>
        </Box>
    );
};
