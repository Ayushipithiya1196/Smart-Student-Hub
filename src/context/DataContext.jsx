import React, { createContext, useContext, useState, useEffect } from "react";
import {
  INITIAL_ACTIVITIES,
  INITIAL_CERTIFICATES,
  INITIAL_USERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_OPPORTUNITIES
} from "../utils/mockData";

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  // Activities state
  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem("ssh_activities");
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_ACTIVITIES;
  });

  // Certificates state
  const [certificates, setCertificates] = useState(() => {
    const saved = localStorage.getItem("ssh_certificates");
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_CERTIFICATES;
  });

  // Users state (for admin management)
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("ssh_users");
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_USERS;
  });

  // Notifications state
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem("ssh_notifications");
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_NOTIFICATIONS;
  });

  // Opportunities state
  const [opportunities, setOpportunities] = useState(() => {
    const saved = localStorage.getItem("ssh_opportunities");
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_OPPORTUNITIES;
  });

  // Toast state
  const [toast, setToast] = useState(null);

  // Sync state changes to LocalStorage
  useEffect(() => {
    localStorage.setItem("ssh_activities", JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem("ssh_certificates", JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem("ssh_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("ssh_notifications", JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("ssh_opportunities", JSON.stringify(opportunities));
  }, [opportunities]);

  const showToast = (message, type = "success") => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Activity Actions
  const addActivity = (activityData, user) => {
    const newAct = {
      id: `act-${Date.now()}`,
      studentId: user?.studentId || "CS2022045",
      studentName: user?.name || "Alex Rivera",
      department: user?.department || "Computer Science & Engineering",
      ...activityData,
      status: "Pending",
      submittedDate: new Date().toISOString().split("T")[0],
      verifiedBy: null,
      verifiedDate: null,
      remarks: null
    };

    setActivities(prev => [newAct, ...prev]);

    // Add notification for faculty
    const newNotif = {
      id: `notif-${Date.now()}`,
      userId: "usr-02", // Faculty
      title: "New Verification Request 📩",
      message: `${user?.name || "Student"} submitted '${newAct.title}' for verification.`,
      date: new Date().toLocaleString(),
      read: false,
      type: "info",
      link: "/faculty/verifications"
    };
    setNotifications(prev => [newNotif, ...prev]);

    showToast("Achievement submitted successfully for verification!", "success");
    return newAct;
  };

  const updateActivity = (id, updatedFields) => {
    setActivities(prev =>
      prev.map(act => (act.id === id ? { ...act, ...updatedFields } : act))
    );
    showToast("Achievement details updated successfully.", "info");
  };

  const resubmitActivity = (id, updatedFields) => {
    setActivities(prev =>
      prev.map(act => {
        if (act.id === id) {
          return {
            ...act,
            ...updatedFields,
            status: "Pending",
            remarks: null,
            submittedDate: new Date().toISOString().split("T")[0]
          };
        }
        return act;
      })
    );

    showToast("Resubmitted for verification!", "success");
  };

  const deleteActivity = (id) => {
    setActivities(prev => prev.filter(act => act.id !== id));
    showToast("Achievement record removed.", "warning");
  };

  // Faculty Verification Action
  const verifyActivity = (id, newStatus, remarks = "", verifierName = "Dr. Robert Chen") => {
    let targetAct = null;
    setActivities(prev =>
      prev.map(act => {
        if (act.id === id) {
          targetAct = {
            ...act,
            status: newStatus,
            remarks: remarks || (newStatus === "Approved" ? "Verified against HEI records." : "Document criteria not met."),
            verifiedBy: verifierName,
            verifiedDate: new Date().toISOString().split("T")[0]
          };
          return targetAct;
        }
        return act;
      })
    );

    if (targetAct) {
      // Create student notification
      const notifTitle = newStatus === "Approved" ? "Achievement Approved 🎉" : "Achievement Rejected ⚠️";
      const notifMsg = newStatus === "Approved"
        ? `Your achievement '${targetAct.title}' was verified & approved by ${verifierName}.`
        : `Your achievement '${targetAct.title}' was rejected by ${verifierName}. Remarks: ${remarks || "Requires correction."}`;

      const newNotif = {
        id: `notif-${Date.now()}`,
        userId: "usr-01", // Alex Rivera / target student
        title: notifTitle,
        message: notifMsg,
        date: new Date().toLocaleString(),
        read: false,
        type: newStatus === "Approved" ? "success" : "warning",
        link: "/student/activities"
      };
      setNotifications(prev => [newNotif, ...prev]);

      // If approved, automatically convert certificate into verified certificates gallery
      if (newStatus === "Approved" && targetAct.certificateName) {
        const newCert = {
          id: `cert-${Date.now()}`,
          title: targetAct.title,
          issuer: targetAct.organization,
          issueDate: targetAct.endDate || targetAct.startDate,
          category: targetAct.category,
          verificationStatus: "Verified",
          fileUrl: targetAct.certificateUrl || "verified_document.pdf",
          fileName: targetAct.certificateName,
          fileSize: "2.1 MB"
        };
        setCertificates(prev => {
          if (!prev.some(c => c.title === targetAct.title)) {
            return [newCert, ...prev];
          }
          return prev;
        });
      }
    }

    showToast(`Submission status updated to ${newStatus}.`, newStatus === "Approved" ? "success" : "error");
  };

  // Certificate Actions
  const uploadCertificate = (certData) => {
    const newCert = {
      id: `cert-${Date.now()}`,
      ...certData,
      verificationStatus: "Self Uploaded"
    };
    setCertificates(prev => [newCert, ...prev]);
    showToast("Certificate uploaded successfully!", "success");
  };

  const deleteCertificate = (id) => {
    setCertificates(prev => prev.filter(c => c.id !== id));
    showToast("Certificate deleted.", "warning");
  };

  // Bookmark Opportunity
  const toggleBookmarkOpportunity = (id) => {
    setOpportunities(prev =>
      prev.map(opp => (opp.id === id ? { ...opp, bookmarked: !opp.bookmarked } : opp))
    );
  };

  // User Management Actions (Admin)
  const addUser = (userData) => {
    const newUser = {
      id: `usr-${Date.now()}`,
      ...userData,
      status: "Active",
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=1e40af&color=fff`
    };
    setUsers(prev => [newUser, ...prev]);
    showToast(`User ${userData.name} created successfully.`, "success");
  };

  const toggleUserStatus = (id) => {
    setUsers(prev =>
      prev.map(u => (u.id === id ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" } : u))
    );
    showToast("User account status updated.", "info");
  };

  const updateUserAdmin = (id, fields) => {
    setUsers(prev => prev.map(u => (u.id === id ? { ...u, ...fields } : u)));
    showToast("User record updated.", "success");
  };

  // Notification Actions
  const markNotificationRead = (id) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast("All notifications marked as read.", "info");
  };

  const clearNotifications = () => {
    setNotifications([]);
    showToast("Notifications cleared.", "info");
  };

  // Reset Demo Data
  const resetDemoData = () => {
    localStorage.removeItem("ssh_activities");
    localStorage.removeItem("ssh_certificates");
    localStorage.removeItem("ssh_users");
    localStorage.removeItem("ssh_notifications");
    localStorage.removeItem("ssh_opportunities");
    setActivities(INITIAL_ACTIVITIES);
    setCertificates(INITIAL_CERTIFICATES);
    setUsers(INITIAL_USERS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setOpportunities(INITIAL_OPPORTUNITIES);
    showToast("Demo data reset to initial default state.", "info");
  };

  return (
    <DataContext.Provider
      value={{
        activities,
        certificates,
        users,
        notifications,
        opportunities,
        toast,
        showToast,
        addActivity,
        updateActivity,
        resubmitActivity,
        deleteActivity,
        verifyActivity,
        uploadCertificate,
        deleteCertificate,
        toggleBookmarkOpportunity,
        addUser,
        toggleUserStatus,
        updateUserAdmin,
        markNotificationRead,
        markAllNotificationsRead,
        clearNotifications,
        resetDemoData
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
