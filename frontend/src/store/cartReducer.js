import { ADD_TO_CART, CLEAR_CART, REMOVE_FROM_CART, SET_CART_QUANTITY } from './cartActions.js';

const initialState = { items: [] };

export default function cartReducer(state = initialState, action) {
    switch (action.type) {
        case ADD_TO_CART: {
            const existing = state.items.find((item) => item.id === action.payload.id);
            if (existing) {
                return { items: state.items.map((item) => item.id === action.payload.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item) };
            }
            return { items: [...state.items, { ...action.payload, quantity: 1 }] };
        }
        case REMOVE_FROM_CART:
            return { items: state.items.filter((item) => item.id !== action.payload) };
        case SET_CART_QUANTITY:
            return { items: state.items.map((item) => item.id === action.payload.id
                ? { ...item, quantity: Math.max(1, action.payload.quantity) }
                : item) };
        case CLEAR_CART:
            return initialState;
        default:
            return state;
    }
}