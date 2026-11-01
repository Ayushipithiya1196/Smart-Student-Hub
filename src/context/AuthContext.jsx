import React, { createContext, useContext, useState, useEffect } from "react";
import { INITIAL_USERS } from "../utils/mockData";
import { api } from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("ssh_current_user");
    if (saved) {
      try { return JSON.parse(saved); } catch { return null; }
    }
    return null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("ssh_current_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("ssh_current_user");
    }
  }, [currentUser]);

  const login = async (email, password, requestedRole) => {
    // 1. Try real Backend API
    try {
      const apiRes = await api.auth.login({ email, password });
      if (apiRes && apiRes.success && apiRes.data) {
        const userObj = {
          ...apiRes.data,
          name: apiRes.data.fullName || apiRes.data.name,
        };
        setCurrentUser(userObj);
        return { success: true, user: userObj };
      }
    } catch (apiErr) {
      console.warn("Backend API login notice:", apiErr.message);
    }

    // 2. Fallback to mock / localStorage users
    const allUsersStr = localStorage.getItem("ssh_users");
    let usersList = INITIAL_USERS;
    if (allUsersStr) {
      try { usersList = JSON.parse(allUsersStr); } catch {}
    }

    const cleanEmail = (email || "").trim().toLowerCase();

    // Check exact email match
    let found = usersList.find(
      u => u.email.toLowerCase() === cleanEmail
    );

    // Match demo shortcuts like "faculty@demo.com", "admin@demo.com", "student@demo.com"
    if (!found) {
      if (cleanEmail.includes("faculty")) {
        found = usersList.find(u => u.role === "faculty");
      } else if (cleanEmail.includes("admin")) {
        found = usersList.find(u => u.role === "admin");
      } else if (cleanEmail.includes("student")) {
        found = usersList.find(u => u.role === "student");
      }
    }

    if (found) {
      if (found.status === "Inactive") {
        return { success: false, message: "Your account is deactivated by the HEI Administrator." };
      }
      const userObj = {
        ...found,
        fullName: found.fullName || found.name,
      };
      setCurrentUser(userObj);
      return { success: true, user: userObj };
    }

    return { success: false, message: "Invalid email or password." };
  };

  const switchDemoRole = (role) => {
    const allUsersStr = localStorage.getItem("ssh_users");
    let usersList = INITIAL_USERS;
    if (allUsersStr) {
      try { usersList = JSON.parse(allUsersStr); } catch {}
    }
    const demoUser = usersList.find(u => u.role === role) || INITIAL_USERS.find(u => u.role === role);
    if (demoUser) {
      setCurrentUser(demoUser);
    }
  };

  const register = (userData) => {
    const newUser = {
      id: `usr-${Date.now()}`,
      ...userData,
      fullName: userData.fullName || userData.name,
      status: "Active",
      avatar: userData.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.fullName || userData.name)}&background=1e40af&color=fff`,
      skills: userData.skills || ["Communication", "Problem Solving"],
      interests: userData.interests || ["Academic Research", "Technology"]
    };

    const allUsersStr = localStorage.getItem("ssh_users");
    let usersList = INITIAL_USERS;
    if (allUsersStr) {
      try { usersList = JSON.parse(allUsersStr); } catch {}
    }
    usersList = [newUser, ...usersList];
    localStorage.setItem("ssh_users", JSON.stringify(usersList));

    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("ssh_current_user");
  };

  const updateProfile = (updatedFields) => {
    setCurrentUser(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...updatedFields };
      const allUsersStr = localStorage.getItem("ssh_users");
      let usersList = INITIAL_USERS;
      if (allUsersStr) {
        try { usersList = JSON.parse(allUsersStr); } catch {}
      }
      const idx = usersList.findIndex(u => u.id === prev.id || u.email === prev.email);
      if (idx !== -1) {
        usersList[idx] = updated;
        localStorage.setItem("ssh_users", JSON.stringify(usersList));
      }
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user: currentUser,
        role: currentUser?.role || null,
        isAuthenticated: !!currentUser,
        login,
        switchDemoRole,
        register,
        logout,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
