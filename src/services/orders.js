import { request } from "./apiClient";

export function getAvailableOrders() {
  return request("/orders/available");
}

export function getAssignedOrders() {
  return request("/orders/assigned");
}

export function acceptOrder(orderId) {
  return request(`/orders/${orderId}/accept`, { method: "POST" });
}

export function completeOrder(orderId) {
  return request(`/orders/${orderId}/complete`, { method: "POST" });
}

export function createOrder(payload) {
  return request("/orders", { method: "POST", body: payload });
}

export function getMyOrders() {
  return request("/orders/my");
}
