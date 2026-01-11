import { useState, useEffect } from 'react';

export const useColorMode = () => {
    const [colorMode, setColorMode] = useState<'light' | 'dark'>(
        (localStorage.getItem('lingolearn-color-mode') as 'light' | 'dark') || 'light'
    );

    const toggleColorMode = () => {
        const nextMode = colorMode === 'light' ? 'dark' : 'light';
        setColorMode(nextMode);
        localStorage.setItem('lingolearn-color-mode', nextMode);
    };

    useEffect(() => {
        const root = window.document.documentElement;
        // Chakra UI v3 uses data-theme or class on html element
        root.classList.remove('light', 'dark');
        root.classList.add(colorMode);
        root.setAttribute('data-theme', colorMode);
        root.style.colorScheme = colorMode;
    }, [colorMode]);

    return { colorMode, toggleColorMode };
};
