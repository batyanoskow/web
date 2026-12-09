export const ADD_TO_CART = 'cart/add';
export const REMOVE_FROM_CART = 'cart/remove';
export const SET_CART_QUANTITY = 'cart/setQuantity';
export const CLEAR_CART = 'cart/clear';

export const addToCart = (item) => ({ type: ADD_TO_CART, payload: item });
export const removeFromCart = (id) => ({ type: REMOVE_FROM_CART, payload: id });
export const setCartQuantity = (id, quantity) => ({
    type: SET_CART_QUANTITY,
    payload: { id, quantity }
});
export const clearCart = () => ({ type: CLEAR_CART });