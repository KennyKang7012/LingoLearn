import { useState } from 'react';
import { Box, Flex, Text, Button, VStack, IconButton, HStack } from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import { FlashCard } from './FlashCard';
import type { VocabularyCard } from '../../types';

interface CardDeckProps {
    cards: VocabularyCard[];
    onSwipeRight?: (card: VocabularyCard) => void; // Known/Easy
    onSwipeLeft?: (card: VocabularyCard) => void;  // Unknown/Hard
    onPlayAudio: (text: string) => void;
}

const MotionBox = motion(Box);

export const CardDeck = ({ cards, onSwipeRight, onSwipeLeft, onPlayAudio }: CardDeckProps) => {
    const [index, setIndex] = useState(0);
    const controls = useAnimation();

    if (!cards.length) return <Text fontSize="lg" color="whiteAlpha.800">目前沒有單字卡。</Text>;
    if (index >= cards.length) return (
        <VStack justify="center" h="100%" gap={6} p={8} bg="whiteAlpha.200" backdropFilter="blur(10px)" borderRadius="3xl">
            <Text fontSize="3xl" fontWeight="bold" color="white">學習完成！ 🎉</Text>
            <Text fontSize="lg" color="whiteAlpha.900">太棒了，你已經看完了所有單字。</Text>
            <Button
                onClick={() => setIndex(0)}
                colorScheme="teal"
                size="lg"
                borderRadius="full"
                px={8}
                shadow="xl"
            >
                再次複習
            </Button>
        </VStack>
    );

    const currentCard = cards[index];

    const handleDragEnd = async (_: any, info: PanInfo) => {
        const threshold = 100;
        if (info.offset.x > threshold) {
            // Swipe Right
            await controls.start({ x: 500, opacity: 0 });
            onSwipeRight?.(currentCard);
            setIndex(index + 1);
            controls.set({ x: 0, opacity: 1 });
        } else if (info.offset.x < -threshold) {
            // Swipe Left
            await controls.start({ x: -500, opacity: 0 });
            onSwipeLeft?.(currentCard);
            setIndex(index + 1);
            controls.set({ x: 0, opacity: 1 });
        } else {
            // Snap back
            controls.start({ x: 0 });
        }
    };

    return (
        <Flex justify="center" align="center" direction="column" w="100%" h="100%" position="relative">
            {/* Background Hint Card */}
            {index + 1 < cards.length && (
                <Box
                    position="absolute"
                    w="90%"
                    h="440px"
                    bg="white"
                    borderRadius="3xl"
                    zIndex={0}
                    top="20px"
                    shadow="md"
                    border="1px solid"
                    borderColor="gray.50"
                    opacity={0.5}
                />
            )}

            <MotionBox
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.7}
                onDragEnd={handleDragEnd}
                animate={controls}
                w="100%"
                zIndex={1}
            >
                <FlashCard card={currentCard} onPlayAudio={onPlayAudio} />
            </MotionBox>

            {/* Navigation Controls */}
            <VStack mt={10} gap={6} w="100%">
                <HStack gap={8}>
                    <IconButton
                        aria-label="Previous"
                        variant="ghost"
                        size="lg"
                        borderRadius="full"
                        border="1px solid"
                        borderColor="blue.100"
                        color="blue.500"
                        bg="white"
                        shadow="sm"
                        disabled={index === 0}
                        onClick={() => setIndex(index - 1)}
                    >
                        <Text fontSize="xl">←</Text>
                    </IconButton>
                    <IconButton
                        aria-label="Shuffle"
                        variant="ghost"
                        size="lg"
                        borderRadius="full"
                        border="1px solid"
                        borderColor="blue.100"
                        color="blue.500"
                        bg="white"
                        shadow="sm"
                    >
                        <Text fontSize="xl">🔄</Text>
                    </IconButton>
                    <IconButton
                        aria-label="Next"
                        variant="ghost"
                        size="lg"
                        borderRadius="full"
                        border="1px solid"
                        borderColor="blue.100"
                        color="blue.500"
                        bg="white"
                        shadow="sm"
                        onClick={() => { onSwipeRight?.(currentCard); setIndex(index + 1); }}
                    >
                        <Text fontSize="xl">→</Text>
                    </IconButton>
                </HStack>

                <Text fontSize="xs" color="gray.400" fontWeight="bold">
                    ← 滑動切換單字 →
                </Text>
            </VStack>
        </Flex>
    );
};
