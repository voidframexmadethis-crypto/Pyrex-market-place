import React, { createContext, useContext, useState, useEffect } from 'react';
import { Pack } from '../types';

const INITIAL_PACKS: Pack[] = [
    {
        id: "pack-1",
        name: "Pyrex Essentials Vol. 1",
        trackCount: 20,
        price: 49.99,
        color: "from-red-500 to-black",
        coverImage: "/51273CB1-0CBD-45E9-A0EF-93CFC32F7B87.PNG"
    }
];

interface PacksContextType {
    packs: Pack[];
    setPacks: React.Dispatch<React.SetStateAction<Pack[]>>;
}

const PacksContext = createContext<PacksContextType | undefined>(undefined);

export function usePersistentPacks() {
    const context = useContext(PacksContext);
    if (!context) {
        throw new Error('usePersistentPacks must be used within PacksProvider');
    }
    return context;
}

export const PacksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [packs, setPacks] = useState<Pack[]>(() => {
        const saved = localStorage.getItem('pyrex_secure_packs');
        return saved ? JSON.parse(saved) : INITIAL_PACKS;
    });

    useEffect(() => {
        localStorage.setItem('pyrex_secure_packs', JSON.stringify(packs));
    }, [packs]);

    return (
        <PacksContext.Provider value={{ packs, setPacks }}>
            {children}
        </PacksContext.Provider>
    );
};
