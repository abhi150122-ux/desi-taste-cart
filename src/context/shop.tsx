import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  apiAddCartItem,
  apiClearCart,
  apiCreateCustomerAddress,
  apiCreateOrder,
  apiCustomerProfile,
  apiDeleteCartItem,
  apiDeliveryFee,
  apiGetCustomerAddresses,
  apiGetCustomerCart,
  apiGetCustomerOrders,
  apiUpdateCartItem,
  setAuthToken,
} from "@/lib/api";
import { normalizeImageUrl, type Product } from "@/lib/catalog";
import { COUPONS, TAX_RATE } from "@/lib/format";

export type CartLine = {
  productId: string;
  qty: number;
  unitPrice?: number;
  product?:
    | {
        name?: string;
        slug?: string;
        unit?: string;
        price?: number;
        image?: string;
      }
    | undefined;
};
export type Address = {
  id: string;
  fullName: string;
  mobile: string;
  house: string;
  street: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
};
export type OrderItem = {
  productId: string;
  name: string;
  unit: string;
  qty: number;
  price: number;
};
export type Order = {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  payment: string;
  address: Address;
  status: "Confirmed" | "Packed" | "Out for Delivery" | "Delivered";
  eta: string;
};
export type User = {
  id?: string | number;
  name: string;
  email: string;
  mobile: string;
};

type ShopState = {
  cart: CartLine[];
  wishlist: string[];
  orders: Order[];
  addresses: Address[];
  user: User | null;
  coupon: string | null;
  recentlyViewed: string[];
};

const KEY = "jdp-shop-v1";
const PENDING_CART_ACTION_KEY = "jdp-pending-cart-action";

type ShopPath = "/account" | "/cart" | "/checkout" | "/notifications" | "/orders" | "/wishlist";
type PendingCartAction = {
  productId: string;
  quantity: number;
  returnTo: ShopPath;
  removeFromWishlist: boolean;
};

const normalizeReturnTo = (path?: string): ShopPath =>
  path === "/cart" ||
  path === "/checkout" ||
  path === "/notifications" ||
  path === "/orders" ||
  path === "/wishlist"
    ? path
    : "/account";

const normalizeMobile = (value: unknown): string => {
  const mobile = String(value ?? "").trim();
  const digits = mobile.replace(/\D/g, "");
  return digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : mobile;
};

const normalizeAddress = (entry: any, fallback?: Address): Address => {
  const fullName =
    entry?.full_name || entry?.fullName || entry?.label || entry?.name || fallback?.fullName || "";
  const mobile = normalizeMobile(
    entry?.mobile || entry?.phone || entry?.phone_number || fallback?.mobile,
  );
  const house =
    entry?.house ||
    entry?.line_one ||
    entry?.address_line_1 ||
    entry?.line1 ||
    fallback?.house ||
    "";
  const street =
    entry?.street ||
    entry?.line_two ||
    entry?.area ||
    entry?.address_line_2 ||
    entry?.line2 ||
    fallback?.street ||
    "";
  const landmark = entry?.landmark || fallback?.landmark || "";
  const city = entry?.city || fallback?.city || "";
  const state = entry?.state || fallback?.state || "";
  const pincode = entry?.pincode || entry?.postal_code || fallback?.pincode || "";

  return {
    id: String(entry?.id ?? fallback?.id ?? `addr-${Date.now()}`),
    fullName,
    mobile,
    house,
    street,
    landmark,
    city,
    state,
    pincode,
  };
};

const normalizeUser = (entry: any): User => ({
  id: entry?.id ?? entry?.customer_id ?? entry?.user_id,
  name: entry?.name || entry?.full_name || entry?.first_name || "Jain Customer",
  email: entry?.email || "customer@jaindesiandpure.in",
  mobile: normalizeMobile(entry?.mobile || entry?.phone || entry?.phone_number),
});

const fallbackProductFromCartLine = (line: CartLine): Product | null => {
  const snapshot = line.product;
  const price = Number(line.unitPrice ?? snapshot?.price ?? 0);
  if (!snapshot?.name && price <= 0) return null;

  return {
    id: line.productId,
    name: snapshot?.name || "Product",
    slug: snapshot?.slug || line.productId,
    category: "",
    categoryName: "",
    description: "",
    price,
    mrp: price,
    discount: 0,
    unit: snapshot?.unit || "",
    image: normalizeImageUrl(snapshot?.image),
    stock: 0,
    rating: 0,
    reviewCount: 0,
    tags: [],
    bestseller: false,
    featured: false,
    brand: "Jain Desi and Pure",
  };
};

const normalizeOrder = (
  entry: any,
  fallback?: Order,
  addressFallback?: Address,
): Order => {
  const fallbackAddress = fallback?.address ?? addressFallback;
  const address = entry?.address
    ? normalizeAddress(entry.address, fallbackAddress)
    : (fallbackAddress ?? {
        id: "addr-1",
        fullName: "",
        mobile: "",
        house: "",
        street: "",
        landmark: "",
        city: "",
        state: "",
        pincode: "",
      });

  const rawItems = Array.isArray(entry?.items)
    ? entry.items
    : Array.isArray(entry?.products)
      ? entry.products
      : [];

  const items = rawItems.map((item: any) => {
    const unit = String(item?.unit ?? item?.size ?? item?.product?.unit ?? "").trim();
    return {
      productId: String(item?.product_id ?? item?.productId ?? item?.id ?? ""),
      name: item?.name || item?.product_name || item?.product?.name || "Item",
      unit: unit === "-" || unit === "—" ? "" : unit,
      qty: Number(item?.quantity ?? item?.qty ?? 1),
      price: Number(
        item?.price ??
          item?.unit_price ??
          item?.product?.discount_price ??
          item?.product?.price ??
          0,
      ),
    };
  });

  const rawStatus = String(entry?.status ?? fallback?.status ?? "Confirmed")
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");
  const status: Order["status"] =
    rawStatus === "delivered"
      ? "Delivered"
      : rawStatus === "out_for_delivery"
        ? "Out for Delivery"
        : rawStatus === "packed"
          ? "Packed"
          : "Confirmed";
  const rawPayment = String(
    entry?.payment_method ?? entry?.payment ?? fallback?.payment ?? "Cash on Delivery",
  );
  const payment =
    rawPayment.toLowerCase() === "cod"
      ? "Cash on Delivery"
      : rawPayment.toLowerCase() === "upi"
        ? "UPI"
        : rawPayment.toLowerCase() === "card"
          ? "Credit/Debit Card"
          : rawPayment;

  return {
    id: String(entry?.id ?? entry?.order_number ?? entry?.orderId ?? fallback?.id ?? "JDP"),
    date: entry?.created_at
      ? new Date(entry.created_at).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : (fallback?.date ??
        new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })),
    items,
    total: Number(entry?.total ?? entry?.grand_total ?? entry?.amount ?? fallback?.total ?? 0),
    payment,
    address,
    status,
    eta: entry?.eta || fallback?.eta || "Tomorrow, 10 AM - 1 PM",
  };
};

const initialState: ShopState = {
  cart: [],
  wishlist: [],
  orders: [],
  addresses: [],
  user: null,
  coupon: null,
  recentlyViewed: [],
};

type ShopContextValue = ShopState & {
  hydrated: boolean;
  cartItems: { product: Product; qty: number }[];
  cartCount: number;
  totals: {
    subtotal: number;
    mrpTotal: number;
    discount: number;
    couponDiscount: number;
    delivery: number;
    deliveryReady: boolean;
    deliveryError: string | null;
    tax: number;
    total: number;
    savings: number;
  };
  qtyOf: (id: string) => number;
  addToCart: (
    id: string,
    qty?: number,
    options?: { returnTo?: ShopPath; removeFromWishlist?: boolean },
  ) => Promise<boolean>;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  inWishlist: (id: string) => boolean;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  login: (user: User, returnTo?: string) => Promise<ShopPath>;
  logout: () => void;
  addAddress: (address: Omit<Address, "id">) => Promise<Address>;
  placeOrder: (payment: string, address: Address) => Promise<Order>;
  markViewed: (id: string) => void;
};

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ShopState>(initialState);
  const [hydrated, setHydrated] = useState(false);
  const [deliveryFee, setDeliveryFee] = useState<{ subtotal: number; amount: number } | null>(
    null,
  );
  const [deliveryFeeError, setDeliveryFeeError] = useState<{
    subtotal: number;
    message: string;
  } | null>(null);

  const patch = useCallback((fn: (s: ShopState) => ShopState) => setState((s) => fn(s)), []);

  const hydrateCustomerData = useCallback(
    async (customerId?: string | number) => {
      if (!customerId) return;

      try {
        const customer = await apiCustomerProfile(String(customerId));
        const profile = normalizeUser(customer);
        const profileResponse = Array.isArray(customer?.addresses)
          ? customer.addresses
          : await apiGetCustomerAddresses(String(customerId));
        const addressFallback: Address = {
          id: "",
          fullName: profile.name,
          mobile: profile.mobile,
          house: "",
          street: "",
          landmark: "",
          city: "",
          state: "",
          pincode: "",
        };
        const addresses = (Array.isArray(profileResponse) ? profileResponse : []).map((entry) =>
          normalizeAddress(entry, addressFallback),
        );
        const ordersResponse = await apiGetCustomerOrders(String(customerId));
        const orders = (Array.isArray(ordersResponse) ? ordersResponse : []).map((entry) =>
          normalizeOrder(
            entry,
            undefined,
            addresses.find(
              (address) =>
                address.id === String(entry?.customer_address_id ?? entry?.address_id ?? ""),
            ),
          ),
        );
        const cartResponse = await apiGetCustomerCart(String(customerId));
        const remoteItems = Array.isArray(cartResponse?.items) ? cartResponse.items : [];

        patch((s) => ({
          ...s,
          user: { ...s.user, ...profile },
          addresses,
          orders,
          cart: remoteItems
            .map((item: any) => ({
              productId: String(item?.product_id ?? item?.productId ?? item?.id ?? ""),
              qty: Number(item?.quantity ?? item?.qty ?? 1),
              unitPrice: Number(item?.unit_price ?? item?.product?.price ?? 0),
              product: item?.product
                ? {
                    name: item.product.name,
                    slug: item.product.slug,
                    unit: item.product.unit,
                    price: Number(item.product.price ?? 0),
                    image: normalizeImageUrl(item.product.image_url),
                  }
                : undefined,
            }))
            .filter((line: CartLine) => Boolean(line.productId) && Number(line.qty) > 0),
        }));
      } catch (error) {
        console.warn("Customer sync failed:", error);
      }
    },
    [patch],
  );

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<ShopState>;
        const hasValidUser = Boolean(
          parsed.user && parsed.user.id !== undefined && parsed.user.id !== null,
        );
        if (parsed.user && !hasValidUser) setAuthToken(null);
        setState({ ...initialState, ...parsed, user: hasValidUser ? parsed.user! : null });
      }
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, hydrated]);

  useEffect(() => {
    if (state.user?.id) {
      hydrateCustomerData(state.user.id);
    }
  }, [state.user?.id, hydrateCustomerData]);

  const cartItems = useMemo(
    () =>
      state.cart
        .map((line) => {
          const product = fallbackProductFromCartLine(line);
          return product ? { product, qty: Number(line.qty) || 0 } : null;
        })
        .filter((v): v is { product: Product; qty: number } => v !== null && v.qty > 0),
    [state.cart],
  );

  const totals = useMemo(() => {
    const subtotal = cartItems.reduce((sum, i) => sum + i.product.price * i.qty, 0);
    const mrpTotal = cartItems.reduce((sum, i) => sum + i.product.mrp * i.qty, 0);
    const discount = mrpTotal - subtotal;
    const c = state.coupon ? COUPONS[state.coupon] : undefined;
    const couponDiscount = c && subtotal >= c.minimum ? c.amount : 0;
    const feeForSubtotal =
      deliveryFee?.subtotal === subtotal ? deliveryFee.amount : null;
    const deliveryReady = subtotal === 0 || feeForSubtotal !== null;
    const delivery = subtotal > 0 ? (feeForSubtotal ?? 0) : 0;
    const taxable = Math.max(subtotal - couponDiscount, 0);
    const tax = Math.round(taxable * TAX_RATE);
    return {
      subtotal,
      mrpTotal,
      discount,
      couponDiscount,
      delivery,
      deliveryReady,
      deliveryError:
        deliveryFeeError?.subtotal === subtotal ? deliveryFeeError.message : null,
      tax,
      total: deliveryReady ? Math.max(taxable + delivery + tax, 0) : 0,
      savings: discount + couponDiscount,
    };
  }, [cartItems, state.coupon, deliveryFee, deliveryFeeError]);

  useEffect(() => {
    let active = true;
    const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0);
    setDeliveryFeeError(null);

    if (subtotal <= 0) {
      setDeliveryFee({ subtotal: 0, amount: 0 });
      return () => {
        active = false;
      };
    }

    apiDeliveryFee({ subtotal })
      .then((response) => {
        const amount = response.delivery_fee;
        if (typeof amount !== "number" || !Number.isFinite(amount) || amount < 0) {
          throw new Error("The delivery fee response was invalid.");
        }
        if (active) setDeliveryFee({ subtotal, amount });
      })
      .catch((error) => {
        console.error("Failed to load delivery fee:", error);
        if (active) {
          setDeliveryFeeError({
            subtotal,
            message: "Unable to calculate delivery fee. Reload and try again.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [cartItems]);

  const value: ShopContextValue = {
    ...state,
    hydrated,
    cartItems,
    cartCount: state.cart.reduce((n, l) => n + (Number(l.qty) || 0), 0),
    totals,
    qtyOf: (id) => state.cart.find((l) => String(l.productId) === String(id))?.qty ?? 0,
    addToCart: async (id, qty = 1, options) => {
      if (!state.user?.id) {
        if (typeof window !== "undefined") {
          const pendingAction: PendingCartAction = {
            productId: String(id),
            quantity: qty,
            returnTo: normalizeReturnTo(options?.returnTo),
            removeFromWishlist: options?.removeFromWishlist ?? false,
          };
          window.sessionStorage.setItem(PENDING_CART_ACTION_KEY, JSON.stringify(pendingAction));
          window.location.assign("/login");
        }
        return false;
      }

      try {
        const cart = await apiGetCustomerCart(String(state.user.id));
        const items = Array.isArray(cart?.items) ? cart.items : [];
        const existing = items.find(
          (item: any) => String(item?.product_id ?? item?.productId) === String(id),
        );

        if (existing) {
          await apiUpdateCartItem(String(state.user.id), String(existing.id), {
            quantity: Number(existing.quantity ?? 0) + qty,
          });
        } else {
          await apiAddCartItem(String(state.user.id), { product_id: id, quantity: qty });
        }

        await hydrateCustomerData(state.user.id);
        return true;
      } catch (error) {
        console.error("Add-to-cart failed:", error);
        throw error;
      }
    },
    setQty: async (id, qty) => {
      if (!state.user?.id) {
        patch((s) => ({
          ...s,
          cart:
            qty <= 0
              ? s.cart.filter((l) => String(l.productId) !== String(id))
              : s.cart.map((l) => (String(l.productId) === String(id) ? { ...l, qty } : l)),
        }));
        return;
      }

      try {
        const cart = await apiGetCustomerCart(String(state.user.id));
        const items = Array.isArray(cart?.items) ? cart.items : [];
        const existing = items.find(
          (item: any) => String(item?.product_id ?? item?.productId) === String(id),
        );

        if (!existing) {
          if (qty > 0) {
            await apiAddCartItem(String(state.user.id), { product_id: id, quantity: qty });
          }
        } else if (qty <= 0) {
          await apiDeleteCartItem(String(state.user.id), String(existing.id));
        } else {
          await apiUpdateCartItem(String(state.user.id), String(existing.id), { quantity: qty });
        }

        await hydrateCustomerData(state.user.id);
      } catch (error) {
        console.error("Update cart quantity failed:", error);
      }
    },
    removeFromCart: async (id) => {
      if (!state.user?.id) {
        patch((s) => ({ ...s, cart: s.cart.filter((l) => l.productId !== id) }));
        return;
      }

      try {
        const cart = await apiGetCustomerCart(String(state.user.id));
        const items = Array.isArray(cart?.items) ? cart.items : [];
        const existing = items.find(
          (item: any) => String(item?.product_id ?? item?.productId) === String(id),
        );
        if (existing) {
          await apiDeleteCartItem(String(state.user.id), String(existing.id));
          await hydrateCustomerData(state.user.id);
        }
      } catch (error) {
        console.error("Remove from cart failed:", error);
      }
    },
    clearCart: async () => {
      if (!state.user?.id) {
        patch((s) => ({ ...s, cart: [], coupon: null }));
        return;
      }

      try {
        await apiClearCart(String(state.user.id));
        await hydrateCustomerData(state.user.id);
      } catch (error) {
        console.error("Clear cart failed:", error);
      }
    },
    toggleWishlist: (id) =>
      patch((s) => ({
        ...s,
        wishlist: s.wishlist.includes(id)
          ? s.wishlist.filter((w) => w !== id)
          : [id, ...s.wishlist],
      })),
    inWishlist: (id) => state.wishlist.includes(id),
    applyCoupon: (code) => {
      const key = code.trim().toUpperCase();
      const c = COUPONS[key];
      if (!c) return { ok: false, message: "Invalid coupon code" };
      if (totals.subtotal < c.minimum)
        return {
          ok: false,
          message: `Add items worth ₹${c.minimum - totals.subtotal} more to use ${key}`,
        };
      patch((s) => ({ ...s, coupon: key }));
      return { ok: true, message: `${key} applied — ${c.label}` };
    },
    removeCoupon: () => patch((s) => ({ ...s, coupon: null })),
    login: async (user, requestedReturnTo) => {
      const normalizedUser = normalizeUser(user);
      let returnTo = normalizeReturnTo(requestedReturnTo);
      const rawPendingAction =
        typeof window === "undefined"
          ? null
          : window.sessionStorage.getItem(PENDING_CART_ACTION_KEY);

      if (rawPendingAction) {
        let pendingAction: PendingCartAction;
        try {
          const parsed = JSON.parse(rawPendingAction) as Partial<PendingCartAction>;
          if (
            typeof parsed.productId !== "string" ||
            !parsed.productId ||
            typeof parsed.quantity !== "number" ||
            !Number.isInteger(parsed.quantity) ||
            parsed.quantity < 1
          ) {
            throw new Error("Invalid saved cart action");
          }
          pendingAction = {
            productId: parsed.productId,
            quantity: parsed.quantity,
            returnTo: normalizeReturnTo(parsed.returnTo),
            removeFromWishlist: parsed.removeFromWishlist === true,
          };
        } catch {
          throw new Error("Could not restore the saved cart item. Please try adding it again.");
        }

        if (!normalizedUser.id) {
          throw new Error("Your account could not be identified. Please try logging in again.");
        }

        const customerId = String(normalizedUser.id);
        const cart = await apiGetCustomerCart(customerId);
        const items = Array.isArray(cart?.items) ? cart.items : [];
        const existing = items.find(
          (item: any) => String(item?.product_id ?? item?.productId) === pendingAction.productId,
        );

        if (existing) {
          await apiUpdateCartItem(customerId, String(existing.id), {
            quantity: Number(existing.quantity ?? 0) + pendingAction.quantity,
          });
        } else {
          await apiAddCartItem(customerId, {
            product_id: pendingAction.productId,
            quantity: pendingAction.quantity,
          });
        }

        returnTo = pendingAction.returnTo;
        window.sessionStorage.removeItem(PENDING_CART_ACTION_KEY);
        patch((s) => ({
          ...s,
          user: normalizedUser,
          wishlist: pendingAction.removeFromWishlist
            ? s.wishlist.filter((id) => id !== pendingAction.productId)
            : s.wishlist,
        }));
        await hydrateCustomerData(customerId);
        return returnTo;
      }

      patch((s) => ({ ...s, user: normalizedUser }));
      return returnTo;
    },
    logout: () => {
      setAuthToken(null);
      patch((s) => ({ ...s, user: null, addresses: [], orders: [] }));
    },
    addAddress: async (address) => {
      if (!state.user?.id) {
        throw new Error("Please log in to save an address.");
      }

      const payload = {
        label: `${address.fullName}`.trim() || "Home",
        line_one: address.house,
        line_two: address.street,
        area: address.street || address.house,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
        landmark: address.landmark,
        is_default: true,
      };

      const created = await apiCreateCustomerAddress(String(state.user.id), payload);
      const full = normalizeAddress(created, {
        id: String(created?.id ?? `addr-${Date.now()}`),
        fullName: address.fullName,
        mobile: address.mobile,
        house: address.house,
        street: address.street,
        landmark: address.landmark,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
      });

      await hydrateCustomerData(state.user.id);
      patch((s) => ({
        ...s,
        addresses: [full, ...s.addresses.filter((entry) => entry.id !== full.id)],
      }));
      return full;
    },
    placeOrder: async (payment, address) => {
      if (!totals.deliveryReady) {
        throw new Error(
          totals.deliveryError ?? "Please wait while we calculate your delivery fee.",
        );
      }

      if (!state.user?.id) {
        throw new Error("Please log in to place an order.");
      }

      const paymentMethod =
        payment === "Cash on Delivery" ? "cod" : payment === "UPI" ? "upi" : "card";
      const response = await apiCreateOrder({
        customer_id: state.user.id,
        customer_address_id: address.id,
        payment_method: paymentMethod,
        items: cartItems.map((i) => ({
          product_id: i.product.id,
          quantity: i.qty,
        })),
        coupon_code: state.coupon,
      });

      const order = normalizeOrder(response, {
        id: String(response?.id ?? response?.order_number ?? `JDP${Date.now()}`),
        date: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        items: cartItems.map((i) => ({
          productId: i.product.id,
          name: i.product.name,
          unit: i.product.unit,
          qty: i.qty,
          price: i.product.price,
        })),
        total: totals.total,
        payment,
        address,
        status: "Confirmed",
        eta: "Tomorrow, 10 AM - 1 PM",
      });

      await apiClearCart(String(state.user.id));
      await hydrateCustomerData(state.user.id);
      patch((s) => ({ ...s, cart: [], coupon: null }));
      return order;
    },
    markViewed: (id) =>
      patch((s) => ({
        ...s,
        recentlyViewed: [id, ...s.recentlyViewed.filter((r) => r !== id)].slice(0, 8),
      })),
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
