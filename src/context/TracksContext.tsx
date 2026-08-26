import React, { createContext, useContext, useState, useEffect } from 'react';
import { Track } from '../types';

const INITIAL_BEATS: Track[] = [
    {
        id: "1",
        title: "Pyrex Trap Anthem",
        producer: "Pyrex Spinna",
        bpm: 145,
        duration: "3:15",
        tags: ["Trap", "Hard"],
        price: 29.99,
        plays: "1.2k",
        isNew: true,
        artwork: "/51273CB1-0CBD-45E9-A0EF-93CFC32F7B87.PNG",
        audioUrl: "/audio/beat1.mp3",
        isHighQuality: true
    }
];

interface TracksContextType {
    tracks: Track[];
    setTracks: React.Dispatch<React.SetStateAction<Track[]>>;
}

const TracksContext = createContext<TracksContextType | undefined>(undefined);

export function usePersistentBeats() {
    const context = useContext(TracksContext);
    if (!context) {
        throw new Error('usePersistentBeats must be used within TracksProvider');
    }
    return { beats: context.tracks, setBeats: context.setTracks };
}

export const TracksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [tracks, setTracks] = useState<Track[]>(() => {
        const saved = localStorage.getItem('pyrex_secure_beats');
        return saved ? JSON.parse(saved) : INITIAL_BEATS;
    });

    useEffect(() => {
        localStorage.setItem('pyrex_secure_beats', JSON.stringify(tracks));
    }, [tracks]);

    return (
        <TracksContext.Provider value={{ tracks, setTracks }}>
            {children}
        </TracksContext.Provider>
    );
};
