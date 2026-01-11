import { useState } from 'react';
import { Box, Flex, Text, Button, VStack } from '@chakra-ui/react';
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
        <Flex justify="center" align="center" direction="column" w="100%" h="100%" position="relative" overflow="hidden">
            {/* Background/Next Card Hint */}
            {index + 1 < cards.length && (
                <Box
                    position="absolute"
                    w="90%"
                    h="380px"
                    bg="gray.100"
                    borderRadius="xl"
                    zIndex={0}
                    top="20px"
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
                bg="transparent" // Wrapper should handle touch
            >
                <FlashCard card={currentCard} onPlayAudio={onPlayAudio} />
            </MotionBox>

            <Flex mt={8} gap={6}>
                <Button
                    size="lg"
                    variant="outline"
                    colorScheme="red"
                    borderRadius="full"
                    px={8}
                    onClick={() => { onSwipeLeft?.(currentCard); setIndex(index + 1); }}
                    _hover={{ bg: 'red.50', transform: 'scale(1.05)' }}
                >
                    <Text mr={2}>👈</Text> 困難
                </Button>
                <Button
                    size="lg"
                    variant="outline"
                    colorScheme="green"
                    borderRadius="full"
                    px={8}
                    onClick={() => { onSwipeRight?.(currentCard); setIndex(index + 1); }}
                    _hover={{ bg: 'green.50', transform: 'scale(1.05)' }}
                >
                    簡單 <Text ml={2}>👉</Text>
                </Button>
            </Flex>
        </Flex>
    );
};
