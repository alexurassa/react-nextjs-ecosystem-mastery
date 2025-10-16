import React from "react";
import { create, ExtractState } from "zustand";
import { combine } from "zustand/middleware";


const useBearStore = create(
    combine({bears: 0, fishes: 0}, (set) => ({
        addBear: () => set(state => ({ bears: state.bears + 1})),
        eatFish: set(state => ({fishes: state.fishes - 1}))
    }))    
)

const usePeopleStore = create(
    combine({location: 'Tz', population: 0}, (set, get) => ({
        updateLocation: (newLocation: string) => set(() => ({location: newLocation})),
        updatePopulation: (count: number) => set(() => ({population: count})),
        updateLocationAndPopulation: (location: string, count: number) => {
        }
    }))
)


const TestingComponent: React.FC = () => {
    const {location, updateLocation} = usePeopleStore()
}