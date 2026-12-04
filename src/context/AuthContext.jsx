import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { INITIAL_USERS } from "../utils/mockData";
import { api } from "../services/api";

const AuthContext = createContext();

const DEFAULT_USER_SETTINGS = {
  notifications: {
    inApp: true,
    emailDigest: true,
    opportunityAlerts: true,
    approvalAlerts: true,
  },
  privacy: {
    publicPortfolio: true,
    showCgpaOnPortfolio: true,
    showAttendanceOnPortfolio: false,
    allowRecruiterDiscovery: true,
  },
  appearance: {
    theme: "light",
    compactMode: false,
    language: "en",
  },
  facultyPreferences: {
    autoApproveVerifiedCerts: false,
    defaultReviewSort: "newest",
    requireRemarksOnReject: true,
  },
};

const mergeUserSettings = (base = {}, incoming = {}) => ({
  notifications: {
    ...DEFAULT_USER_SETTINGS.notifications,
    ...(base?.notifications || {}),
    ...(incoming?.notifications || {}),
  },
  privacy: {
    ...DEFAULT_USER_SETTINGS.privacy,
    ...(base?.privacy || {}),
    ...(incoming?.privacy || {}),
  },
  appearance: {
    ...DEFAULT_USER_SETTINGS.appearance,
    ...(base?.appearance || {}),
    ...(incoming?.appearance || {}),
  },
  facultyPreferences: {
    ...DEFAULT_USER_SETTINGS.facultyPreferences,
    ...(base?.facultyPreferences || {}),
    ...(incoming?.facultyPreferences || {}),
  },
});

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("ssh_current_user");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  const [userSettings, setUserSettings] = useState(() => {
    try {
      const savedUser = JSON.parse(localStorage.getItem("ssh_current_user") || "null");
      const savedPrefs = JSON.parse(localStorage.getItem("ssh_user_preferences") || "null");
      return mergeUserSettings(savedPrefs || {}, savedUser?.preferences || {});
    } catch {
      return DEFAULT_USER_SETTINGS;
    }
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("ssh_current_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("ssh_current_user");
    }
  }, [currentUser]);

  // Hydrate user settings from backend when authenticated with JWT
  useEffect(() => {
    let active = true;
    if (!currentUser?.token) return;
    api.auth
      .getSettings()
      .then((res) => {
        if (active && res?.success && res.data) {
          const merged = mergeUserSettings(DEFAULT_USER_SETTINGS, res.data);
          setUserSettings(merged);
          localStorage.setItem("ssh_user_preferences", JSON.stringify(merged));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [currentUser?.token]);

  // Apply appearance settings (Theme + Compact Mode) to document root
  useEffect(() => {
    const root = document.documentElement;
    const theme = userSettings?.appearance?.theme || "light";
    const prefersDark =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const effectiveDark = theme === "dark" || (theme === "system" && prefersDark);

    root.setAttribute("data-theme", effectiveDark ? "dark" : "light");
    root.classList.toggle("ssh-dark", effectiveDark);
    root.classList.toggle("ssh-compact", !!userSettings?.appearance?.compactMode);
    localStorage.setItem("ssh_user_preferences", JSON.stringify(userSettings));
  }, [userSettings]);

  const login = async (email, password) => {
    // 1. Try real Backend API first
    try {
      const apiRes = await api.auth.login({ email, password });
      if (apiRes && apiRes.success && apiRes.data) {
        const userObj = {
          ...apiRes.data,
          id: apiRes.data._id || apiRes.data.id,
          name: apiRes.data.fullName || apiRes.data.name,
        };
        setCurrentUser(userObj);
        if (userObj.preferences) {
          setUserSettings(mergeUserSettings(DEFAULT_USER_SETTINGS, userObj.preferences));
        }
        return { success: true, user: userObj };
      }
    } catch (apiErr) {
      console.warn("Backend API login fallback to local demo:", apiErr.message);
    }

    // 2. Fallback to mock / localStorage users
    const allUsersStr = localStorage.getItem("ssh_users");
    let usersList = INITIAL_USERS;
    if (allUsersStr) {
      try {
        usersList = JSON.parse(allUsersStr);
      } catch { /* ignore malformed storage */ }
    }

    const cleanEmail = (email || "").trim().toLowerCase();

    let found = usersList.find((u) => u.email.toLowerCase() === cleanEmail);

    if (!found) {
      if (cleanEmail.includes("faculty")) {
        found = usersList.find((u) => u.role === "faculty");
      } else if (cleanEmail.includes("admin")) {
        found = usersList.find((u) => u.role === "admin");
      } else if (cleanEmail.includes("student")) {
        found = usersList.find((u) => u.role === "student");
      }
    }

    if (found) {
      if (found.status === "Inactive" || found.isActive === false) {
        return { success: false, message: "Your account is deactivated by the HEI Administrator." };
      }
      const userObj = {
        ...found,
        fullName: found.fullName || found.name,
        name: found.fullName || found.name,
      };
      setCurrentUser(userObj);
      if (userObj.preferences) {
        setUserSettings(mergeUserSettings(DEFAULT_USER_SETTINGS, userObj.preferences));
      }
      return { success: true, user: userObj };
    }

    return { success: false, message: "Invalid email or password." };
  };

  const switchDemoRole = (role) => {
    const allUsersStr = localStorage.getItem("ssh_users");
    let usersList = INITIAL_USERS;
    if (allUsersStr) {
      try {
        usersList = JSON.parse(allUsersStr);
      } catch { /* ignore malformed storage */ }
    }
    const demoUser = usersList.find((u) => u.role === role) || INITIAL_USERS.find((u) => u.role === role);
    if (demoUser) {
      setCurrentUser(demoUser);
    }
  };

  const register = async (userData) => {
    // Try real Backend API first
    try {
      const apiRes = await api.auth.register({
        fullName: userData.fullName || userData.name,
        email: userData.email,
        password: userData.password,
        studentId: userData.studentId || userData.enrollmentNumber,
        enrollmentNumber: userData.enrollmentNumber || userData.studentId,
        department: userData.department,
        semester: userData.semester,
        course: userData.course || "B.Tech Computer Science",
      });
      if (apiRes && apiRes.success && apiRes.data) {
        const userObj = {
          ...apiRes.data,
          id: apiRes.data._id || apiRes.data.id,
          name: apiRes.data.fullName || apiRes.data.name,
        };
        setCurrentUser(userObj);
        return { success: true, user: userObj };
      }
    } catch (apiErr) {
      console.warn("Backend register fallback to local demo:", apiErr.message);
      if (apiErr.message && apiErr.message.toLowerCase().includes("already exists")) {
        return { success: false, message: apiErr.message };
      }
    }

    // Local demo fallback
    const newUser = {
      id: `usr-${Date.now()}`,
      ...userData,
      fullName: userData.fullName || userData.name,
      name: userData.fullName || userData.name,
      status: "Active",
      cgpa: 8.5,
      attendancePercentage: 90,
      creditsEarned: 0,
      avatar:
        userData.avatar ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.fullName || userData.name)}&background=1e40af&color=fff`,
      skills: userData.skills || ["Communication", "Problem Solving"],
      interests: userData.interests || ["Academic Research", "Technology"],
      preferences: DEFAULT_USER_SETTINGS,
    };

    const allUsersStr = localStorage.getItem("ssh_users");
    let usersList = INITIAL_USERS;
    if (allUsersStr) {
      try {
        usersList = JSON.parse(allUsersStr);
      } catch { /* ignore malformed storage */ }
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

  const updateProfile = async (updatedFields) => {
    if (currentUser?.token) {
      try {
        const res = await api.auth.updateProfile(updatedFields);
        if (res && res.success && res.data) {
          setCurrentUser((prev) => ({
            ...prev,
            ...res.data,
            id: res.data._id || prev?.id,
            name: res.data.fullName || prev?.name,
          }));
          return { success: true };
        }
      } catch (err) {
        console.warn("Backend profile update fallback:", err.message);
      }
    }

    setCurrentUser((prev) => {
      if (!prev) return prev;
      const updated = {
        ...prev,
        ...updatedFields,
        name: updatedFields.fullName || updatedFields.name || prev.name,
      };
      const allUsersStr = localStorage.getItem("ssh_users");
      let usersList = INITIAL_USERS;
      if (allUsersStr) {
        try {
          usersList = JSON.parse(allUsersStr);
        } catch { /* ignore malformed storage */ }
      }
      const idx = usersList.findIndex((u) => u.id === prev.id || u.email === prev.email);
      if (idx !== -1) {
        usersList[idx] = updated;
        localStorage.setItem("ssh_users", JSON.stringify(usersList));
      }
      return updated;
    });
    return { success: true };
  };

  const changePassword = async (currentPassword, newPassword) => {
    if (!currentPassword || !newPassword) {
      throw new Error("Please enter both current and new passwords.");
    }
    if (newPassword.length < 6) {
      throw new Error("New password must be at least 6 characters long.");
    }
    if (currentPassword === newPassword) {
      throw new Error("New password must be different from your current password.");
    }
    if (currentUser?.token) {
      return await api.auth.changePassword({ currentPassword, newPassword });
    }
    return { success: true, message: "Password updated in local demo mode." };
  };

  const updateUserSettings = useCallback(
    async (partialSettings) => {
      const next = mergeUserSettings(userSettings, partialSettings);
      setUserSettings(next);
      localStorage.setItem("ssh_user_preferences", JSON.stringify(next));

      setCurrentUser((prev) => {
        if (!prev) return prev;
        const updated = { ...prev, preferences: next };
        try {
          const allUsersStr = localStorage.getItem("ssh_users");
          if (allUsersStr) {
            const usersList = JSON.parse(allUsersStr);
            const idx = usersList.findIndex((u) => u.id === prev.id || u.email === prev.email);
            if (idx !== -1) {
              usersList[idx] = { ...usersList[idx], preferences: next };
              localStorage.setItem("ssh_users", JSON.stringify(usersList));
            }
          }
        } catch { /* ignore malformed storage */ }
        return updated;
      });

      if (currentUser?.token) {
        try {
          const res = await api.auth.updateSettings(next);
          if (res?.success && res.data) {
            const serverMerged = mergeUserSettings(DEFAULT_USER_SETTINGS, res.data);
            setUserSettings(serverMerged);
            localStorage.setItem("ssh_user_preferences", JSON.stringify(serverMerged));
            return { success: true, synced: true, data: serverMerged };
          }
        } catch (err) {
          console.warn("Backend settings save fallback:", err.message);
          return { success: true, synced: false, data: next };
        }
      }

      return { success: true, synced: false, data: next };
    },
    [userSettings, currentUser?.token]
  );

  const resetUserSettings = useCallback(async () => {
    return updateUserSettings(DEFAULT_USER_SETTINGS);
  }, [updateUserSettings]);

  return (
    <AuthContext.Provider
      value={{
        user: currentUser,
        role: currentUser?.role || null,
        isAuthenticated: !!currentUser,
        userSettings,
        login,
        switchDemoRole,
        register,
        logout,
        updateProfile,
        changePassword,
        updateUserSettings,
        resetUserSettings,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
