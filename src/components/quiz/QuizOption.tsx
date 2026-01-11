import { Button } from '@chakra-ui/react';

interface QuizOptionProps {
    text: string;
    onClick: () => void;
    disabled?: boolean;
}

export const QuizOption = ({ text, onClick, disabled }: QuizOptionProps) => {
    return (
        <Button
            w="100%"
            h="auto"
            py={4}
            variant="outline"
            justifyContent="space-between"
            px={6}
            borderColor="gray.200"
            _hover={{ bg: 'teal.50', borderColor: 'teal.300', transform: 'translateY(-2px)' }}
            _active={{ bg: 'teal.100' }}
            onClick={onClick}
            disabled={disabled}
            fontSize="lg"
            fontWeight="medium"
            borderRadius="2xl"
            whiteSpace="normal"
            textAlign="left"
            transition="all 0.2s"
        >
            {text}
        </Button>
    );
};
