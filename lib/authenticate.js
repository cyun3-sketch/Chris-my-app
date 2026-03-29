// my-app/lib/authenticate.js
import { jwtDecode } from 'jwt-decode';

// Store token in localStorage
export function setToken(token) {
  localStorage.setItem("access_token", token);
}

// Retrieve token from localStorage
export function getToken() {
  try {
    return localStorage.getItem("access_token");
  } catch (err) {
    return null;
  }
}

// Remove token from localStorage
export function removeToken() {
  localStorage.removeItem("access_token");
}

// Decode JWT to get payload (_id, userName)
export function readToken() {
  try {
    const token = getToken();
    return token ? jwtDecode(token) : null;
  } catch (err) {
    return null;
  }
}

// Check if user is authenticated
export function isAuthenticated() {
  const token = readToken();
  return token ? true : false;
}

// Login function
export async function authenticateUser(user, password) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
    method: "POST",
    body: JSON.stringify({ userName: user, password: password }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();

  if (res.status === 200) {
    setToken(data.token);
    return true;
  } else {
      setWarning(err.message);
  }
}

// Register function
export async function registerUser(user, password, password2) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
    method: "POST",
    body: JSON.stringify({ userName: user, password: password, password2 : password2 }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();

  if (res.status === 200) {
    return true; // Do NOT set token after registration
  } else {
    throw new Error(data.message);
  }
}