import { Box, VStack, Heading, Text, Flex, Button, Input, SimpleGrid } from '@chakra-ui/react';
import { useState } from 'react';
import { useVocabStore } from '../store/useVocabStore';
import { useNavigate } from 'react-router-dom';
import type { VocabularyCard } from '../types';

export const AdminPage = () => {
    const navigate = useNavigate();
    const addWord = useVocabStore((state) => state.addWord);

    const [formData, setFormData] = useState({
        word: '',
        meaning: '',
        sentence: '',
        phonetic: '',
        category: '生活',
        difficulty: 'medium' as const,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const newWord: VocabularyCard = {
            id: Date.now().toString(),
            ...formData,
        };

        addWord(newWord);
        alert('單字已成功新增！');

        // Reset form
        setFormData({
            word: '',
            meaning: '',
            sentence: '',
            phonetic: '',
            category: '生活',
            difficulty: 'medium',
        });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <VStack gap={8} align="stretch" w="100%" pb={20}>
            <Flex justify="space-between" align="center" px={2}>
                <VStack align="start" gap={1}>
                    <Heading size="lg" color="gray.800">管理中心</Heading>
                    <Text color="gray.500" fontSize="sm">手動新增單字到庫存</Text>
                </VStack>
                <Button variant="outline" size="sm" onClick={() => navigate('/')}>返回首頁</Button>
            </Flex>

            <Box p={8} bg="white" _dark={{ bg: "gray.800", borderColor: "gray.700" }} borderRadius="3xl" shadow="sm" border="1px solid" borderColor="gray.100">
                <form onSubmit={handleSubmit}>
                    <VStack gap={6} align="stretch">
                        <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
                            <VStack align="start" gap={2}>
                                <Text fontWeight="bold" fontSize="sm" color="gray.700">英文單字</Text>
                                <Input
                                    name="word"
                                    placeholder="例如: Persistent"
                                    value={formData.word}
                                    onChange={handleChange}
                                    required
                                    h="50px"
                                    borderRadius="xl"
                                />
                            </VStack>
                            <VStack align="start" gap={2}>
                                <Text fontWeight="bold" fontSize="sm" color="gray.700">中文意義</Text>
                                <Input
                                    name="meaning"
                                    placeholder="例如: 堅持不懈的"
                                    value={formData.meaning}
                                    onChange={handleChange}
                                    required
                                    h="50px"
                                    borderRadius="xl"
                                />
                            </VStack>
                        </SimpleGrid>

                        <VStack align="start" gap={2}>
                            <Text fontWeight="bold" fontSize="sm" color="gray.700">例句</Text>
                            <Input
                                name="sentence"
                                placeholder="例句"
                                value={formData.sentence}
                                onChange={handleChange}
                                required
                                h="50px"
                                borderRadius="xl"
                            />
                        </VStack>

                        <SimpleGrid columns={{ base: 1, md: 3 }} gap={6}>
                            <VStack align="start" gap={2}>
                                <Text fontWeight="bold" fontSize="sm" color="gray.700">音標</Text>
                                <Input
                                    name="phonetic"
                                    placeholder="/pəˈsɪs.tənt/"
                                    value={formData.phonetic}
                                    onChange={handleChange}
                                    h="50px"
                                    borderRadius="xl"
                                />
                            </VStack>
                            <VStack align="start" gap={2}>
                                <Text fontWeight="bold" fontSize="sm" color="gray.700">分類</Text>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    style={{
                                        width: '100%',
                                        height: '50px',
                                        borderRadius: '12px',
                                        border: '1px solid #E2E8F0',
                                        padding: '0 16px',
                                        background: 'transparent',
                                        color: 'inherit'
                                    }}
                                >
                                    <option value="生活">生活</option>
                                    <option value="職場">職場</option>
                                    <option value="學習">學習</option>
                                    <option value="科技">科技</option>
                                    <option value="入門">入門</option>
                                    <option value="進階">進階</option>
                                </select>
                            </VStack>
                            <VStack align="start" gap={2}>
                                <Text fontWeight="bold" fontSize="sm" color="gray.700">難易度</Text>
                                <select
                                    name="difficulty"
                                    value={formData.difficulty}
                                    onChange={handleChange}
                                    style={{
                                        width: '100%',
                                        height: '50px',
                                        borderRadius: '12px',
                                        border: '1px solid #E2E8F0',
                                        padding: '0 16px',
                                        background: 'transparent',
                                        color: 'inherit'
                                    }}
                                >
                                    <option value="easy">容易 (Easy)</option>
                                    <option value="medium">中等 (Medium)</option>
                                    <option value="hard">困難 (Hard)</option>
                                </select>
                            </VStack>
                        </SimpleGrid>

                        <Button
                            type="submit"
                            size="lg"
                            bgGradient="to-r"
                            gradientFrom="blue.500"
                            gradientTo="purple.500"
                            color="white"
                            h="60px"
                            shadow="lg"
                            _hover={{ transform: 'scale(1.02)' }}
                            transition="all 0.2s"
                        >
                            確認新增單字
                        </Button>
                    </VStack>
                </form>
            </Box>
        </VStack>
    );
};
