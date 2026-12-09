import { createContext, useContext, useState } from 'react';
import initialItems from '../data/items.js';

const ItemsContext = createContext(null);

export function ItemsProvider({ children }) {
    const [items] = useState(initialItems);

    return <ItemsContext.Provider value={items}>{children}</ItemsContext.Provider>;
}

export function useItems() {
    const items = useContext(ItemsContext);
    if (!items) throw new Error('useItems must be used inside ItemsProvider.');
    return items;
}
