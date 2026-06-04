import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from "firebase/firestore";
import { products } from "@/constants/mockData";
import { firestoreDb } from "./config";

const normalizeEmail = (email = "") => email.trim().toLowerCase();
const normalizeRole = (role) => (role === "driver" ? "driver" : "customer");

const userProfileForRole = (role) => ({
  name: role === "driver" ? "Teboho Mokoena" : "Mpho Thabane",
  phone: role === "driver" ? "+266 5900 1234" : "+266 5000 0000",
  title: role === "driver" ? "Community runner and delivery driver" : "Maseru grocery customer"
});

const snapshotToItems = (snapshot) =>
  snapshot.docs.map((entry) => ({
    id: entry.id,
    ...entry.data()
  }));

const deliveryDestination = {
  latitude: -29.3142,
  longitude: 27.4833
};

const pickupLocation = {
  latitude: -29.3166,
  longitude: 27.4892
};

const paymentProviderFor = (paymentMethod) => {
  if (paymentMethod === "cash") {
    return "cash_on_delivery";
  }

  if (paymentMethod === "mpesa") {
    return "mpesa";
  }

  if (paymentMethod === "ecocash") {
    return "ecocash";
  }

  return "card_gateway";
};

const isPayOnArrivalMethod = (paymentMethod) => ["cash", "card"].includes(paymentMethod);
const maskAccountNumber = (value = "") => {
  const digits = String(value).replace(/\D/g, "");

  if (digits.length <= 4) {
    return digits;
  }

  return `•••• ${digits.slice(-4)}`;
};

const createPaymentSession = async ({ orderId, amount, paymentMethod, customer, paymentDetails }) => {
  const provider = paymentProviderFor(paymentMethod);
  const checkoutBaseUrl = process.env.EXPO_PUBLIC_PAYMENT_CHECKOUT_URL;
  const paymentApiUrl = process.env.EXPO_PUBLIC_PAYMENT_API_URL;
  const reference = `PAY-${orderId}`;
  const fallbackSession = {
    reference,
    provider,
    status: isPayOnArrivalMethod(paymentMethod) ? "pending_collection" : "paid",
    checkoutUrl: null
  };

  if (isPayOnArrivalMethod(paymentMethod)) {
    return fallbackSession;
  }

  if (!paymentApiUrl) {
    return fallbackSession;
  }

  try {
    const response = await fetch(`${paymentApiUrl}/payments/initialize`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        amount,
        currency: "LSL",
        method: paymentMethod,
        provider,
        reference,
        customer,
        mobileNumber: paymentDetails?.mobileNumber,
        pin: paymentDetails?.pin
      })
    });

    if (!response.ok) {
      return fallbackSession;
    }

    const data = await response.json();

    return {
      reference: data.reference ?? reference,
      provider: data.provider ?? provider,
      status: data.status ?? "paid",
      checkoutUrl: data.checkoutUrl ?? data.authorizationUrl ?? fallbackSession.checkoutUrl
    };
  } catch {
    return fallbackSession;
  }
};

export const calculateOrderTotals = ({ cart = [], catalogProducts = [], coupon }) => {
  const items = cart
    .map((cartItem) => {
      const product = catalogProducts.find((entry) => entry.id === cartItem.productId);

      if (!product) {
        return null;
      }

      const price = Number(product.price) || 0;
      const quantity = Number(cartItem.quantity) || 1;

      return {
        productId: product.id,
        storeId: product.storeId,
        name: product.name,
        unit: product.unit,
        price,
        quantity,
        subtotal: price * quantity,
        sourceName: product.sourceName ?? null
      };
    })
    .filter(Boolean);
  const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
  const deliveryFee = subtotal > 0 ? 22 : 0;
  const serviceFee = subtotal > 0 ? 8.5 : 0;
  const tip = subtotal > 0 ? 12 : 0;
  const discount = subtotal > 0 ? coupon?.discount ?? 0 : 0;
  const total = Math.max(0, subtotal + deliveryFee + serviceFee + tip - discount);

  return {
    items,
    subtotal,
    deliveryFee,
    serviceFee,
    tip,
    discount,
    total
  };
};

export const loginWithFirebaseStore = async ({ email, role = "customer", name }) => {
  const safeEmail = normalizeEmail(email || `${role}@mabenkeleng.co.ls`);
  const safeRole = normalizeRole(role);
  const userId = safeEmail.replace(/[^a-z0-9]/g, "-");
  const profile = userProfileForRole(safeRole);
  const fallbackUser = {
    id: userId,
    email: safeEmail,
    role: safeRole,
    name: name || profile.name,
    phone: profile.phone,
    title: profile.title,
    language: "en"
  };

  try {
    const userRef = doc(firestoreDb, "users", userId);
    const savedUser = await getDoc(userRef);
    const user = {
      ...fallbackUser,
      name: name || savedUser.data()?.name || fallbackUser.name,
      phone: savedUser.data()?.phone || fallbackUser.phone,
      title: savedUser.data()?.title || fallbackUser.title,
      language: savedUser.data()?.language || fallbackUser.language
    };

    await setDoc(
      userRef,
      {
        ...user,
        lastLoginAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );

    return user;
  } catch {
    return { ...fallbackUser, syncStatus: "local-only" };
  }
};

export const updateFirebaseUserProfile = async (userId, profile) => {
  if (!userId) {
    throw new Error("User id is required.");
  }

  const cleanProfile = {
    name: profile.name?.trim() || "Mabenkeleng user",
    phone: profile.phone?.trim() || "",
    title: profile.title?.trim() || "",
    email: profile.email?.trim().toLowerCase() || "",
    updatedAt: serverTimestamp()
  };

  await setDoc(doc(firestoreDb, "users", userId), cleanProfile, { merge: true });

  return {
    id: userId,
    ...cleanProfile,
    updatedAt: new Date().toISOString()
  };
};

export const getFirebaseStores = async () => {
  try {
    const snapshot = await getDocs(collection(firestoreDb, "stores"));
    return snapshotToItems(snapshot);
  } catch {
    return [];
  }
};

export const getFirebaseProducts = async (storeId) => {
  const productsRef = collection(firestoreDb, "products");
  const productQuery = storeId ? query(productsRef, where("storeId", "==", storeId)) : productsRef;
  const fallbackProducts = storeId ? products.filter((product) => product.storeId === storeId) : products;

  try {
    const snapshot = await getDocs(productQuery);
    const firebaseProducts = snapshotToItems(snapshot);
    return firebaseProducts.length ? firebaseProducts : fallbackProducts;
  } catch {
    return fallbackProducts;
  }
};

export const getFirebaseProduct = async (productId) => {
  try {
    const snapshot = await getDoc(doc(firestoreDb, "products", productId));

    if (snapshot.exists()) {
      return { id: snapshot.id, ...snapshot.data() };
    }
  } catch {
    return products.find((product) => product.id === productId) ?? null;
  }

  return products.find((product) => product.id === productId) ?? null;
};

export const getFirebaseActiveOrder = async () => {
  try {
    const orders = await getFirebaseCustomerOrders();
    return orders[0] ?? null;
  } catch {
    return null;
  }
};

export const getFirebaseOrder = async (orderId) => {
  if (!orderId) {
    return null;
  }

  try {
    const snapshot = await getDoc(doc(firestoreDb, "orders", orderId));
    return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
  } catch {
    return null;
  }
};

export const getFirebaseCustomerOrders = async (userId) => {
  try {
    const snapshot = await getDocs(collection(firestoreDb, "orders"));
    const orders = snapshotToItems(snapshot);
    const customerOrders = userId ? orders.filter((order) => order.customerId === userId) : orders;

    return customerOrders.sort((a, b) => {
      const aDate = a.createdAt?.toMillis?.() ?? 0;
      const bDate = b.createdAt?.toMillis?.() ?? 0;
      return bDate - aDate;
    });
  } catch {
    return [];
  }
};

export const getFirebaseUserProfile = async (userId) => {
  if (!userId) {
    return null;
  }

  const snapshot = await getDoc(doc(firestoreDb, "users", userId));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
};

export const upsertFirebaseUserProfile = async ({ userId, email, role = "customer", name }) => {
  const safeRole = normalizeRole(role);
  const profile = userProfileForRole(safeRole);
  const savedUser = await getFirebaseUserProfile(userId);
  const user = {
    id: userId,
    email: normalizeEmail(email),
    role: savedUser?.role ?? safeRole,
    name: name?.trim() || savedUser?.name || profile.name,
    phone: savedUser?.phone || profile.phone,
    title: savedUser?.title || profile.title,
    language: savedUser?.language || "en"
  };

  await setDoc(
    doc(firestoreDb, "users", userId),
    {
      ...user,
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );

  return user;
};

export const getFirebaseDeliveryOrders = async () => {
  try {
    const snapshot = await getDocs(collection(firestoreDb, "orders"));
    return snapshotToItems(snapshot)
      .sort((a, b) => {
        const aDate = a.createdAt?.toMillis?.() ?? 0;
        const bDate = b.createdAt?.toMillis?.() ?? 0;
        return bDate - aDate;
      });
  } catch {
    return [];
  }
};

export const createFirebaseOrder = async ({ user, cart, catalogProducts, coupon, paymentMethod, paymentDetails }) => {
  const totals = calculateOrderTotals({ cart, catalogProducts, coupon });

  if (!totals.items.length) {
    throw new Error("Cart is empty or products are unavailable.");
  }

  const orderRef = doc(collection(firestoreDb, "orders"));
  const paymentRef = doc(firestoreDb, "payments", orderRef.id);
  const paymentSession = await createPaymentSession({
    orderId: orderRef.id,
    amount: totals.total,
    paymentMethod,
    paymentDetails,
    customer: {
      id: user?.id ?? "guest",
      name: user?.name ?? "Guest customer",
      email: user?.email ?? "",
      phone: user?.phone ?? ""
    }
  });
  const paymentStatus = paymentSession.status;
  const payOnArrival = isPayOnArrivalMethod(paymentMethod);
  const order = {
    id: orderRef.id,
    customerId: user?.id ?? "guest",
    customerName: user?.name ?? "Guest customer",
    customerPhone: user?.phone ?? "",
    storeIds: [...new Set(totals.items.map((item) => item.storeId).filter(Boolean))],
    items: totals.items,
    coupon: coupon
      ? {
          id: coupon.id,
          code: coupon.code,
          discount: coupon.discount
        }
      : null,
    subtotal: totals.subtotal,
    deliveryFee: totals.deliveryFee,
    serviceFee: totals.serviceFee,
    tip: totals.tip,
    discount: totals.discount,
    total: totals.total,
    paymentMethod,
    paymentStatus,
    paymentReference: paymentSession.reference,
    paymentCheckoutUrl: paymentSession.checkoutUrl,
    deliveryStatus: "ready_for_delivery",
    status: payOnArrival ? "Payment due on arrival" : "Payment confirmed - ready for delivery",
    eta: "25 min",
    progress: payOnArrival ? ["Order placed", "Payment due on arrival", "Ready for driver"] : ["Order placed", "Payment confirmed", "Ready for driver"],
    destination: deliveryDestination,
    driverLocation: pickupLocation,
    driver: {
      name: "Unassigned driver",
      phone: "",
      vehicle: "Awaiting assignment"
    },
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };
  const payment = {
    id: paymentRef.id,
    orderId: orderRef.id,
    customerId: order.customerId,
    amount: totals.total,
    currency: "LSL",
    method: paymentMethod,
    provider: paymentSession.provider,
    reference: paymentSession.reference,
    checkoutUrl: paymentSession.checkoutUrl,
    status: paymentStatus,
    payerPhone: paymentDetails?.mobileNumber ?? "",
    maskedAccountNumber: paymentDetails?.accountNumber ? maskAccountNumber(paymentDetails.accountNumber) : "",
    authCaptured: Boolean(paymentDetails?.pin),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  await setDoc(orderRef, order);
  await setDoc(paymentRef, payment);

  return {
    ...order,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
};

export const updateFirebaseDeliveryOrder = async ({ orderId, driver, deliveryStatus }) => {
  const orderSnapshot = await getDoc(doc(firestoreDb, "orders", orderId));

  if (!orderSnapshot.exists()) {
    throw new Error("Delivery order was not found.");
  }

  const order = { id: orderSnapshot.id, ...orderSnapshot.data() };
  const safeDriver = {
    id: driver?.id ?? "driver",
    name: driver?.name ?? "Driver",
    phone: driver?.phone ?? "",
    vehicle: driver?.vehicle ?? driver?.title ?? "Delivery vehicle"
  };
  const statusLabels = {
    accepted: "Driver accepted",
    picked_up: "Picked up from store",
    delivered: "Delivered"
  };
  const nextProgress = [...new Set([...(order.progress ?? []), statusLabels[deliveryStatus] ?? deliveryStatus])];
  const paymentPatch =
    deliveryStatus === "delivered" && isPayOnArrivalMethod(order.paymentMethod)
      ? { paymentStatus: "collected" }
      : {};
  const orderPatch = {
    ...paymentPatch,
    deliveryStatus,
    driver: safeDriver,
    status:
      deliveryStatus === "accepted"
        ? "Driver assigned"
        : deliveryStatus === "picked_up"
          ? "On the way"
          : "Delivered",
    progress: nextProgress,
    updatedAt: serverTimestamp()
  };

  await updateDoc(doc(firestoreDb, "orders", orderId), orderPatch);

  if (paymentPatch.paymentStatus) {
    await updateDoc(doc(firestoreDb, "payments", orderId), {
      status: paymentPatch.paymentStatus,
      collectedBy: safeDriver.id,
      collectedAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  }

  return {
    ...order,
    ...orderPatch,
    updatedAt: new Date().toISOString()
  };
};

export const confirmFirebasePayment = async ({ orderId, reference, status = "paid", providerPayload = {} }) => {
  const resolvedOrderId = orderId ?? String(reference || "").replace(/^PAY-/, "");

  if (!resolvedOrderId) {
    throw new Error("Payment confirmation needs an order id or reference.");
  }

  const normalizedStatus = String(status).toLowerCase();
  const paymentStatus = ["paid", "success", "successful", "succeeded", "confirmed", "complete", "completed"].includes(normalizedStatus)
    ? "paid"
    : normalizedStatus || "pending_confirmation";
  const orderSnapshot = await getDoc(doc(firestoreDb, "orders", resolvedOrderId));
  const progress = orderSnapshot.exists() ? orderSnapshot.data()?.progress ?? [] : [];
  const nextProgress = paymentStatus === "paid" ? [...new Set([...progress, "Payment confirmed"])] : progress;

  await setDoc(
    doc(firestoreDb, "payments", resolvedOrderId),
    {
      status: paymentStatus,
      providerStatus: status,
      providerPayload,
      confirmedAt: paymentStatus === "paid" ? serverTimestamp() : null,
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );

  await setDoc(
    doc(firestoreDb, "orders", resolvedOrderId),
    {
      paymentStatus,
      status: paymentStatus === "paid" ? "Payment confirmed - ready for delivery" : `Payment ${paymentStatus}`,
      progress: nextProgress,
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );

  return {
    orderId: resolvedOrderId,
    paymentStatus
  };
};

export const fetchStores = () => getFirebaseStores();
export const fetchOrder = (orderId) => getFirebaseOrder(orderId);
export const fetchCustomerOrders = (userId) => getFirebaseCustomerOrders(userId);
export const fetchDeliveryOrders = () => getFirebaseDeliveryOrders();
export const createOrder = (payload) => createFirebaseOrder(payload);
export const updateDeliveryOrder = (payload) => updateFirebaseDeliveryOrder(payload);
export const updateUserProfile = (userId, profile) => updateFirebaseUserProfile(userId, profile);
export const confirmPayment = (payload) => confirmFirebasePayment(payload);
