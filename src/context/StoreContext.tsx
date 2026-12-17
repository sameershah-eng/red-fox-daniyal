import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react';
import {
  FLAT_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS,
  type Product,
  type ProductVariant,
} from '../data/products';

export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface PopulatedCartLine extends CartLine {
  product: Product;
  variant: ProductVariant;
  unitPrice: number;
  lineTotal: number;
}

interface PersistedState {
  cart: CartLine[];
  wishlist: string[];
}

type Action =
  | { type: 'ADD_TO_CART'; productId: string; variantId: string; quantity: number }
  | { type: 'REMOVE_FROM_CART'; productId: string; variantId: string }
  | { type: 'UPDATE_QUANTITY'; productId: string; variantId: string; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_WISHLIST'; productId: string };

const STORAGE_KEY = 'redfox_store_v1';

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { cart: [], wishlist: [] };
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
    };
  } catch {
    return { cart: [], wishlist: [] };
  }
}

function storeReducer(state: PersistedState, action: Action): PersistedState {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const qty = Math.max(1, action.quantity);
      const idx = state.cart.findIndex(
        (item) => item.productId === action.productId && item.variantId === action.variantId,
      );
      if (idx > -1) {
        const nextCart = state.cart.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + qty } : item,
        );
        return { ...state, cart: nextCart };
      }
      return {
        ...state,
        cart: [
          ...state.cart,
          { productId: action.productId, variantId: action.variantId, quantity: qty },
        ],
      };
    }
    case 'REMOVE_FROM_CART': {
      return {
        ...state,
        cart: state.cart.filter(
          (item) => !(item.productId === action.productId && item.variantId === action.variantId),
        ),
      };
    }
    case 'UPDATE_QUANTITY': {
      if (action.quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter(
            (item) =>
              !(item.productId === action.productId && item.variantId === action.variantId),
          ),
        };
      }
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.productId === action.productId && item.variantId === action.variantId
            ? { ...item, quantity: action.quantity }
            : item,
        ),
      };
    }
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.includes(action.productId);
      return {
        ...state,
        wishlist: exists
          ? state.wishlist.filter((id) => id !== action.productId)
          : [...state.wishlist, action.productId],
      };
    }
    default:
      return state;
  }
}

export interface ToastMessage {
  id: number;
  title: string;
  subtitle?: string;
}

interface StoreContextValue {
  items: PopulatedCartLine[];
  wishlist: string[];
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  freeShippingRemaining: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  toast: ToastMessage | null;
  cartPulseKey: number;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  dismissToast: () => void;
  addToCart: (product: Product, variantId?: string, quantity?: number, openDrawer?: boolean) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(storeReducer, undefined, loadInitialState);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [cartPulseKey, setCartPulseKey] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues in restricted browsing modes
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const items = useMemo<PopulatedCartLine[]>(() => {
    return state.cart
      .map((line) => {
        const product = PRODUCTS.find((p) => p.id === line.productId);
        if (!product) return null;
        const variant =
          product.variants.find((v) => v.id === line.variantId) ?? product.variants[0];
        const unitPrice = product.price + (variant.priceDelta ?? 0);
        return {
          ...line,
          product,
          variant,
          unitPrice,
          lineTotal: unitPrice * line.quantity,
        };
      })
      .filter((x): x is PopulatedCartLine => x !== null);
  }, [state.cart]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.lineTotal, 0),
    [items],
  );

  const shippingFee = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  }, [subtotal]);

  const total = subtotal + shippingFee;
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const addToCart = useCallback(
    (product: Product, variantId?: string, quantity = 1, openDrawer = true) => {
      const targetVariantId = variantId ?? product.variants[0].id;
      const variant =
        product.variants.find((v) => v.id === targetVariantId) ?? product.variants[0];
      dispatch({
        type: 'ADD_TO_CART',
        productId: product.id,
        variantId: variant.id,
        quantity,
      });
      setCartPulseKey((prev) => prev + 1);
      setToast({
        id: Date.now(),
        title: `Added ${product.name}`,
        subtitle: `${variant.label} · Qty ${quantity}`,
      });
      if (openDrawer) {
        setIsCartOpen(true);
      }
    },
    [],
  );

  const removeFromCart = useCallback((productId: string, variantId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', productId, variantId });
  }, []);

  const updateQuantity = useCallback((productId: string, variantId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', productId, variantId, quantity });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const wasSaved = state.wishlist.includes(productId);
      const product = PRODUCTS.find((p) => p.id === productId);
      dispatch({ type: 'TOGGLE_WISHLIST', productId });
      if (product) {
        setToast({
          id: Date.now(),
          title: wasSaved ? `Removed from Wishlist` : `Saved to Wishlist`,
          subtitle: product.name,
        });
      }
    },
    [state.wishlist],
  );

  const isWishlisted = useCallback(
    (productId: string) => state.wishlist.includes(productId),
    [state.wishlist],
  );

  const value: StoreContextValue = {
    items,
    wishlist: state.wishlist,
    itemCount,
    subtotal,
    shippingFee,
    total,
    freeShippingRemaining,
    isCartOpen,
    isSearchOpen,
    toast,
    cartPulseKey,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),
    dismissToast: () => setToast(null),
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    isWishlisted,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
