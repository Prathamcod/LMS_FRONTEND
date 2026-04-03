import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthContext } from "./authContext";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const TOKEN_STORAGE_KEY = "lms_token";

const readStoredToken = () => {
	try {
		return localStorage.getItem(TOKEN_STORAGE_KEY);
	} catch {
		return null;
	}
};

const saveStoredToken = (token) => {
	try {
		if (token) {
			localStorage.setItem(TOKEN_STORAGE_KEY, token);
		} else {
			localStorage.removeItem(TOKEN_STORAGE_KEY);
		}
	} catch {
		// Ignore storage errors in private mode or restricted environments.
	}
};

export const AuthProvider = ({ children }) => {
	const [token, setToken] = useState(readStoredToken);
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);

	const isSignedIn = Boolean(token && user);

	const authorizedFetch = useCallback(async (path, options = {}) => {
		const headers = {
			"Content-Type": "application/json",
			...(options.headers || {}),
		};

		if (token) {
			headers.Authorization = `Bearer ${token}`;
		}

		return fetch(`${API_BASE_URL}${path}`, {
			...options,
			headers,
		});
	}, [token]);

	useEffect(() => {
		let isCancelled = false;

		const loadProfile = async () => {
			if (!token) {
				if (!isCancelled) {
					setUser(null);
					setLoading(false);
				}
				return;
			}

			if (!isCancelled) {
				setLoading(true);
			}

			try {
				const response = await fetch(`${API_BASE_URL}/auth/me`, {
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${token}`,
					},
				});

				if (!response.ok) {
					throw new Error("Unable to load session");
				}

				const data = await response.json();

				if (!isCancelled) {
					setUser(data.user);
				}
			} catch {
				if (!isCancelled) {
					setToken(null);
					saveStoredToken(null);
					setUser(null);
				}
			} finally {
				if (!isCancelled) {
					setLoading(false);
				}
			}
		};

		loadProfile();

		return () => {
			isCancelled = true;
		};
	}, [token]);

	const signUp = async ({ name, email, password, role }) => {
		const response = await fetch(`${API_BASE_URL}/auth/signup`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ name, email, password, role }),
		});

		const data = await response.json();

		if (!response.ok) {
			throw new Error(data.message || "Sign up failed");
		}

		setToken(data.token);
		saveStoredToken(data.token);
		setUser(data.user);
		setLoading(false);

		return data.user;
	};

	const signIn = async ({ email, password }) => {
		const response = await fetch(`${API_BASE_URL}/auth/login`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ email, password }),
		});

		const data = await response.json();

		if (!response.ok) {
			throw new Error(data.message || "Login failed");
		}

		setToken(data.token);
		saveStoredToken(data.token);
		setUser(data.user);
		setLoading(false);

		return data.user;
	};

	const signOut = () => {
		setToken(null);
		saveStoredToken(null);
		setUser(null);
		setLoading(false);
	};

	const value = useMemo(
		() => ({
			user,
			token,
			loading,
			isSignedIn,
			signUp,
			signIn,
			signOut,
			authorizedFetch,
		}),
		[authorizedFetch, isSignedIn, loading, token, user]
	);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

