import { request } from "./apiClient";
import { clearAuth, setAuth } from "./storage";

export async function login({ agentId, password, role = "agent" }) {
  const data = await request("/auth/login", {
    method: "POST",
    body: { role, agentId, password },
    auth: false,
  });

  await setAuth({ token: data?.token, user: data?.user });
  return data;
}

export async function register(payload) {
  const data = await request("/auth/register", {
    method: "POST",
    body: payload,
    auth: false,
  });

  if (data?.token || data?.user) {
    await setAuth({ token: data?.token, user: data?.user });
  }

  return data;
}

export async function logout() {
  await clearAuth();
}
