import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  INITIAL_ACTIVITIES,
  INITIAL_CERTIFICATES,
  INITIAL_USERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_OPPORTUNITIES
} from "../utils/mockData";
import { useAuth } from "./AuthContext";
import { api } from "../services/api";

const INITIAL_DEPARTMENTS = [
  { id: "dept-1", name: "Computer Science & Engineering", code: "CSE", hod: "Dr. Mehta", studentsCount: 180, facultyCount: 22, accreditationStatus: "NAAC Accredited" },
  { id: "dept-2", name: "Information Technology", code: "IT", hod: "Dr. Shah", studentsCount: 140, facultyCount: 16, accreditationStatus: "NBA Accredited" },
  { id: "dept-3", name: "AI & Data Science", code: "AIDS", hod: "Dr. Patel", studentsCount: 110, facultyCount: 14, accreditationStatus: "NAAC Accredited" },
  { id: "dept-4", name: "Mechanical Engineering", code: "ME", hod: "Dr. Joshi", studentsCount: 150, facultyCount: 20, accreditationStatus: "NAAC Accredited" },
];

const INITIAL_SETTINGS = {
  collegeName: "ABC Engineering College",
  university: "Gujarat Technological University",
  email: "info@college.edu",
  phone: "+91 9876543210",
  website: "www.college.edu",
  address: "123 College Road, Ahmedabad, Gujarat",
  academicYear: "2026 - 2027",
  gradingScale: "10-Point CGPA",
  accreditationBody: "NAAC & NIRF",
  portalPreferences: {
    allowStudentSelfRegistration: true,
    requireFacultyCertificateVerification: true,
    publicPortfolioEnabled: true,
    maintenanceMode: false,
    minCreditsForHonors: 20,
    maxCreditsPerActivity: 10,
  },
  notificationChannels: { email: true, sms: false, push: true },
  integrations: [
    { id: "int-moodle", name: "Moodle / Campus LMS", type: "LMS", endpointUrl: "https://lms.hei-campus.edu/webservice/rest", apiKeyMasked: "mdl_live_••••••••82a1", status: "Connected", autoSync: true, lastSyncedAt: new Date().toISOString(), recordsSynced: 142 },
    { id: "int-erp", name: "University Academic ERP (CGPA & Attendance)", type: "ERP", endpointUrl: "https://erp.gtu-portal.edu/api/v2/students", apiKeyMasked: "erp_prod_••••••••19c4", status: "Connected", autoSync: true, lastSyncedAt: new Date().toISOString(), recordsSynced: 520 },
    { id: "int-nad", name: "ABC / DigiLocker Academic Bank of Credits", type: "University", endpointUrl: "https://api.nad.gov.in/abc/v1/credits", apiKeyMasked: "abc_gov_••••••••51e9", status: "Connected", autoSync: false, lastSyncedAt: new Date().toISOString(), recordsSynced: 88 },
  ],
};

const DataContext = createContext();

const normalizeId = (item) => ({
  ...item,
  id: item._id || item.id,
});

const readFileAsDataUrl = (file) =>
  new Promise((resolve) => {
    if (!file) return resolve("");
    if (file.size > 3.5 * 1024 * 1024) {
      return resolve(URL.createObjectURL(file));
    }
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => resolve(URL.createObjectURL(file));
    reader.readAsDataURL(file);
  });

export const DataProvider = ({ children }) => {
  const { user } = useAuth();

  const [activities, setActivities] = useState(() => {
    try {
      const saved = localStorage.getItem("ssh_activities");
      return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
    } catch {
      return INITIAL_ACTIVITIES;
    }
  });

  const [certificates, setCertificates] = useState(() => {
    try {
      const saved = localStorage.getItem("ssh_certificates");
      return saved ? JSON.parse(saved) : INITIAL_CERTIFICATES;
    } catch {
      return INITIAL_CERTIFICATES;
    }
  });

  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem("ssh_users");
      return saved ? JSON.parse(saved) : INITIAL_USERS;
    } catch {
      return INITIAL_USERS;
    }
  });

  const [departments, setDepartments] = useState(() => {
    try {
      const saved = localStorage.getItem("ssh_departments");
      return saved ? JSON.parse(saved) : INITIAL_DEPARTMENTS;
    } catch {
      return INITIAL_DEPARTMENTS;
    }
  });

  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem("ssh_notifications");
      return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });

  const [opportunities, setOpportunities] = useState(() => {
    try {
      const saved = localStorage.getItem("ssh_opportunities");
      return saved ? JSON.parse(saved) : INITIAL_OPPORTUNITIES;
    } catch {
      return INITIAL_OPPORTUNITIES;
    }
  });

  const [systemSettings, setSystemSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("ssh_system_settings");
      return saved ? { ...INITIAL_SETTINGS, ...JSON.parse(saved) } : INITIAL_SETTINGS;
    } catch {
      return INITIAL_SETTINGS;
    }
  });

  const [backendConnected, setBackendConnected] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  }, []);

  // Hydrate from real backend API when user has JWT token
  const refreshFromBackend = useCallback(async () => {
    if (!user?.token) {
      setBackendConnected(false);
      return;
    }

    try {
      const actPromise =
        user.role === "student"
          ? api.activities.getMyActivities()
          : api.activities.getAllActivities();

      const [actRes, oppRes, notifRes, certRes] = await Promise.allSettled([
        actPromise,
        api.opportunities.getAll(),
        api.notifications.getAll(),
        api.certificates.getAll(),
      ]);

      let anySuccess = false;

      if (actRes.status === "fulfilled" && actRes.value?.success) {
        anySuccess = true;
        setActivities((actRes.value.data || []).map(normalizeId));
      }

      if (oppRes.status === "fulfilled" && oppRes.value?.success) {
        anySuccess = true;
        setOpportunities((oppRes.value.data || []).map(normalizeId));
      }

      if (notifRes.status === "fulfilled" && notifRes.value?.success) {
        anySuccess = true;
        setNotifications((notifRes.value.data || []).map(normalizeId));
      }

      if (certRes.status === "fulfilled" && certRes.value?.success) {
        anySuccess = true;
        const mappedCerts = (certRes.value.data || []).map((c) => ({
          id: c._id,
          _id: c._id,
          title: c.activity?.title || c.originalFileName,
          issuer: c.activity?.organization || "Accredited Body",
          issueDate: c.activity?.startDate || (c.uploadedAt ? c.uploadedAt.split("T")[0] : "2026"),
          category: c.activity?.category || "Certification",
          verificationStatus: c.activity?.status === "Approved" ? "Verified" : c.activity?.status || "Pending",
          fileUrl: c.fileUrl,
          mimeType: c.mimeType,
          fileName: c.originalFileName,
          fileSize: c.fileSize ? `${(c.fileSize / (1024 * 1024)).toFixed(2)} MB` : "1.2 MB",
        }));
        setCertificates(mappedCerts);
      }

      if (user.role === "admin") {
        const [usersRes, deptRes, setRes] = await Promise.allSettled([
          api.admin.getUsers(),
          api.admin.getDepartments(),
          api.admin.getSettings(),
        ]);
        if (usersRes.status === "fulfilled" && usersRes.value?.success) {
          setUsers((usersRes.value.data || []).map((u) => ({
            ...normalizeId(u),
            name: u.fullName || u.name,
            status: u.isActive === false ? "Inactive" : "Active",
          })));
        }
        if (deptRes.status === "fulfilled" && deptRes.value?.success && deptRes.value.data?.length) {
          setDepartments(deptRes.value.data.map(normalizeId));
        }
        if (setRes.status === "fulfilled" && setRes.value?.success && setRes.value.data) {
          setSystemSettings((prev) => ({ ...prev, ...setRes.value.data }));
        }
      } else if (user.role === "faculty") {
        const stuRes = await api.faculty.getStudents().catch(() => null);
        if (stuRes?.success && Array.isArray(stuRes.data)) {
          setUsers(stuRes.data.map((u) => ({
            ...normalizeId(u),
            name: u.fullName || u.name,
            status: u.isActive === false ? "Inactive" : "Active",
          })));
        }
      }

      setBackendConnected(anySuccess);
    } catch {
      setBackendConnected(false);
    }
  }, [user]);

  useEffect(() => {
    refreshFromBackend();
  }, [refreshFromBackend]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("ssh_activities", JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    try {
      localStorage.setItem("ssh_certificates", JSON.stringify(certificates));
    } catch { /* ignore storage quota errors for large files */ }
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem("ssh_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("ssh_departments", JSON.stringify(departments));
  }, [departments]);

  useEffect(() => {
    localStorage.setItem("ssh_notifications", JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("ssh_opportunities", JSON.stringify(opportunities));
  }, [opportunities]);

  useEffect(() => {
    localStorage.setItem("ssh_system_settings", JSON.stringify(systemSettings));
  }, [systemSettings]);

  // Activity Actions
  const addActivity = async (activityData, currentUserObj, certificateFile = null) => {
    let createdAct = null;

    if (currentUserObj?.token) {
      try {
        const res = await api.activities.createActivity({
          title: activityData.title,
          description: activityData.description,
          category: activityData.category,
          organization: activityData.organization,
          achievementLevel: activityData.achievementLevel || "Institutional",
          participationType: activityData.participationType || "Individual",
          startDate: activityData.startDate || activityData.date,
          endDate: activityData.endDate || activityData.date,
          credits: Number(activityData.credits) || 2,
          skills: activityData.skills || [],
          certificateUrl: certificateFile ? await readFileAsDataUrl(certificateFile) : activityData.certificateUrl || "",
      certificateName: certificateFile ? certificateFile.name : activityData.certificateName || "",
        });
        if (res?.success && res.data) {
          createdAct = normalizeId(res.data);
          if (certificateFile) {
            const fd = new FormData();
            fd.append("certificate", certificateFile);
            fd.append("activityId", createdAct.id);
            const certRes = await api.certificates.upload(fd).catch(() => null);
            if (certRes?.success && certRes.data) {
              createdAct.certificateUrl = certRes.data.fileUrl;
              createdAct.certificateName = certRes.data.originalFileName;
            }
          }
          setActivities((prev) => [createdAct, ...prev]);
          showToast("Achievement submitted to server for faculty verification!", "success");
          return createdAct;
        }
      } catch (err) {
        console.warn("Backend createActivity fallback:", err.message);
      }
    }

    const newAct = {
      id: `act-${Date.now()}`,
      studentId: currentUserObj?.studentId || "CS2022045",
      studentName: currentUserObj?.fullName || currentUserObj?.name || "Alex Rivera",
      department: currentUserObj?.department || "Computer Science & Engineering",
      credits: Number(activityData.credits) || 2,
      achievementLevel: activityData.achievementLevel || "Institutional",
      participationType: activityData.participationType || "Individual",
      ...activityData,
      certificateName: certificateFile ? certificateFile.name : activityData.certificateName || "",
      status: "Pending",
      submittedDate: new Date().toISOString().split("T")[0],
      verifiedBy: null,
      verifiedDate: null,
      remarks: null,
    };

    setActivities((prev) => [newAct, ...prev]);

    const newNotif = {
      id: `notif-${Date.now()}`,
      userId: "usr-02",
      title: "New Verification Request 📩",
      message: `${newAct.studentName} submitted '${newAct.title}' for verification.`,
      date: new Date().toLocaleString(),
      read: false,
      type: "info",
      link: "/activity-approval",
    };
    setNotifications((prev) => [newNotif, ...prev]);

    showToast("Achievement submitted successfully for verification!", "success");
    return newAct;
  };

  const updateActivity = async (id, updatedFields) => {
    if (user?.token && id && !String(id).startsWith("act-")) {
      try {
        const res = await api.activities.updateActivity(id, updatedFields);
        if (res?.success && res.data) {
          const norm = normalizeId(res.data);
          setActivities((prev) => prev.map((act) => (act.id === id ? norm : act)));
          showToast("Achievement updated successfully.", "info");
          return;
        }
      } catch (err) {
        console.warn("Backend updateActivity fallback:", err.message);
      }
    }

    setActivities((prev) =>
      prev.map((act) => (act.id === id || act._id === id ? { ...act, ...updatedFields } : act))
    );
    showToast("Achievement details updated successfully.", "info");
  };

  const resubmitActivity = async (id, updatedFields) => {
    if (user?.token && id && !String(id).startsWith("act-")) {
      try {
        const res = await api.activities.resubmitActivity(id, updatedFields);
        if (res?.success && res.data) {
          const norm = normalizeId(res.data);
          setActivities((prev) => prev.map((act) => (act.id === id ? norm : act)));
          showToast("Resubmitted for verification!", "success");
          return;
        }
      } catch (err) {
        console.warn("Backend resubmitActivity fallback:", err.message);
      }
    }

    setActivities((prev) =>
      prev.map((act) => {
        if (act.id === id || act._id === id) {
          return {
            ...act,
            ...updatedFields,
            status: "Pending",
            remarks: null,
            rejectionReason: "",
            submittedDate: new Date().toISOString().split("T")[0],
          };
        }
        return act;
      })
    );
    showToast("Resubmitted for verification!", "success");
  };

  const deleteActivity = async (id) => {
    if (user?.token && id && !String(id).startsWith("act-")) {
      try {
        await api.activities.deleteActivity(id);
      } catch (err) {
        console.warn("Backend deleteActivity fallback:", err.message);
      }
    }
    setActivities((prev) => prev.filter((act) => act.id !== id && act._id !== id));
    showToast("Achievement record removed.", "warning");
  };

  // Faculty Verification Action
  const verifyActivity = async (id, newStatus, remarks = "", verifierName = "Dr. Robert Chen") => {
    if (user?.token && id && !String(id).startsWith("act-")) {
      try {
        const res =
          newStatus === "Approved"
            ? await api.faculty.approveActivity(id, remarks)
            : await api.faculty.rejectActivity(id, remarks || "Documentation criteria not met.", remarks);
        if (res?.success && res.data) {
          const norm = normalizeId(res.data);
          setActivities((prev) => prev.map((act) => (act.id === id || act._id === id ? norm : act)));
          showToast(`Submission ${newStatus.toLowerCase()}!`, newStatus === "Approved" ? "success" : "error");
          return;
        }
      } catch (err) {
        console.warn("Backend verifyActivity fallback:", err.message);
      }
    }

    let targetAct = null;
    setActivities((prev) =>
      prev.map((act) => {
        if (act.id === id || act._id === id) {
          targetAct = {
            ...act,
            status: newStatus,
            remarks:
              remarks ||
              (newStatus === "Approved" ? "Verified against HEI records." : "Document criteria not met."),
            rejectionReason: newStatus === "Rejected" ? remarks || "Document criteria not met." : "",
            verifiedBy: verifierName,
            reviewerName: verifierName,
            verifiedDate: new Date().toISOString().split("T")[0],
          };
          return targetAct;
        }
        return act;
      })
    );

    if (targetAct) {
      const notifTitle = newStatus === "Approved" ? "Achievement Approved 🎉" : "Achievement Rejected ⚠️";
      const notifMsg =
        newStatus === "Approved"
          ? `Your achievement '${targetAct.title}' was verified & approved by ${verifierName}.`
          : `Your achievement '${targetAct.title}' was rejected by ${verifierName}. Remarks: ${
              remarks || "Requires correction."
            }`;

      const newNotif = {
        id: `notif-${Date.now()}`,
        userId: "usr-01",
        title: notifTitle,
        message: notifMsg,
        date: new Date().toLocaleString(),
        read: false,
        type: newStatus === "Approved" ? "success" : "warning",
        link: "/activities",
      };
      setNotifications((prev) => [newNotif, ...prev]);

      if (newStatus === "Approved" && targetAct.certificateName) {
        const newCert = {
          id: `cert-${Date.now()}`,
          title: targetAct.title,
          issuer: targetAct.organization,
          issueDate: targetAct.endDate || targetAct.startDate || new Date().toISOString().split("T")[0],
          category: targetAct.category,
          verificationStatus: "Verified",
          fileUrl: targetAct.certificateUrl || "verified_document.pdf",
          fileName: targetAct.certificateName,
          fileSize: "2.1 MB",
        };
        setCertificates((prev) => {
          if (!prev.some((c) => c.title === targetAct.title)) {
            return [newCert, ...prev];
          }
          return prev;
        });
      }
    }

    showToast(`Submission status updated to ${newStatus}.`, newStatus === "Approved" ? "success" : "error");
  };

  // Certificate Actions
  const uploadCertificate = async (certData, file = null) => {
    if (user?.token && file) {
      try {
        const fd = new FormData();
        fd.append("certificate", file);
        if (certData.activityId) fd.append("activityId", certData.activityId);
        if (certData.title) fd.append("title", certData.title);
        if (certData.issuer) fd.append("issuer", certData.issuer);
        if (certData.issueDate) fd.append("issueDate", certData.issueDate);

        const res = await api.certificates.upload(fd);
        if (res?.success && res.data) {
          const newCert = {
            id: res.data._id,
            _id: res.data._id,
            title: certData.title || res.data.originalFileName,
            issuer: certData.issuer || "Accredited Body",
            issueDate: certData.issueDate || new Date().toISOString().split("T")[0],
            category: "Certification",
            verificationStatus: "Pending",
            fileUrl: res.data.fileUrl,
            mimeType: res.data.mimeType || (file ? file.type : ""),
            fileName: res.data.originalFileName,
            fileSize: `${(res.data.fileSize / (1024 * 1024)).toFixed(2)} MB`,
          };
          setCertificates((prev) => [newCert, ...prev]);
          refreshFromBackend();
          showToast("Certificate uploaded to server!", "success");
          return newCert;
        }
      } catch (err) {
        console.warn("Backend certificate upload fallback:", err.message);
      }
    }

    const localDataUrl = file ? await readFileAsDataUrl(file) : certData.fileUrl || "";
    const newCert = {
      id: `cert-${Date.now()}`,
      ...certData,
      fileUrl: localDataUrl,
      mimeType: file ? file.type : certData.mimeType || "",
      fileName: file ? file.name : certData.fileName || "certificate.pdf",
      fileSize: file ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` : certData.fileSize || "1.8 MB",
      verificationStatus: "Self Uploaded",
    };
    setCertificates((prev) => [newCert, ...prev]);
    showToast("Certificate uploaded successfully!", "success");
    return newCert;
  };

  const deleteCertificate = async (id) => {
    if (user?.token && id && !String(id).startsWith("cert-")) {
      try {
        await api.certificates.delete(id);
      } catch (err) {
        console.warn("Backend deleteCertificate fallback:", err.message);
      }
    }
    setCertificates((prev) => prev.filter((c) => c.id !== id && c._id !== id));
    showToast("Certificate deleted.", "warning");
  };

  // Opportunities Actions
  const toggleBookmarkOpportunity = (id) => {
    setOpportunities((prev) =>
      prev.map((opp) => (opp.id === id || opp._id === id ? { ...opp, bookmarked: !opp.bookmarked } : opp))
    );
  };

  const addOpportunity = async (oppData) => {
    if (user?.token) {
      try {
        const res = await api.opportunities.create(oppData);
        if (res?.success && res.data) {
          setOpportunities((prev) => [normalizeId(res.data), ...prev]);
          showToast("Opportunity published!", "success");
          return;
        }
      } catch (err) {
        console.warn("Backend addOpportunity fallback:", err.message);
      }
    }
    const newOpp = { id: `opp-${Date.now()}`, ...oppData, bookmarked: false };
    setOpportunities((prev) => [newOpp, ...prev]);
    showToast("Opportunity published!", "success");
  };

  const deleteOpportunity = async (id) => {
    if (user?.token && id && !String(id).startsWith("opp-")) {
      try {
        await api.opportunities.delete(id);
      } catch {}
    }
    setOpportunities((prev) => prev.filter((o) => o.id !== id && o._id !== id));
    showToast("Opportunity removed.", "warning");
  };

  // User Management Actions (Admin)
  const addUser = async (userData) => {
    if (user?.token) {
      try {
        const res = await api.admin.createUser(userData);
        if (res?.success && res.data) {
          const norm = {
            ...normalizeId(res.data),
            name: res.data.fullName || res.data.name,
            status: res.data.isActive === false ? "Inactive" : "Active",
          };
          setUsers((prev) => [norm, ...prev]);
          showToast(`User ${norm.name} created successfully.`, "success");
          return;
        }
      } catch (err) {
        console.warn("Backend createUser fallback:", err.message);
      }
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      ...userData,
      fullName: userData.fullName || userData.name,
      name: userData.fullName || userData.name,
      status: "Active",
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
        userData.fullName || userData.name
      )}&background=1e40af&color=fff`,
    };
    setUsers((prev) => [newUser, ...prev]);
    showToast(`User ${newUser.name} created successfully.`, "success");
  };

  const toggleUserStatus = async (id) => {
    const target = users.find((u) => u.id === id || u._id === id);
    const nextActive = target ? target.status !== "Active" : false;

    if (user?.token && id && !String(id).startsWith("usr-") && !String(id).startsWith("fac-")) {
      try {
        await api.admin.updateUserStatus(id, nextActive);
      } catch (err) {
        showToast(err.message || "Could not update user status", "error");
        return;
      }
    }

    setUsers((prev) =>
      prev.map((u) =>
        u.id === id || u._id === id ? { ...u, status: u.status === "Active" ? "Inactive" : "Active", isActive: nextActive } : u
      )
    );
    showToast("User account status updated.", "info");
  };

  const updateUserAdmin = async (id, fields) => {
    if (user?.token && fields.role && id && !String(id).startsWith("usr-")) {
      try {
        await api.admin.updateUserRole(id, fields.role);
      } catch (err) {
        showToast(err.message || "Could not update user role", "error");
        return;
      }
    }

    setUsers((prev) => prev.map((u) => (u.id === id || u._id === id ? { ...u, ...fields } : u)));
    showToast("User record updated.", "success");
  };

  // Department Actions
  const addDepartment = async (deptData) => {
    if (user?.token) {
      try {
        const res = await api.admin.createDepartment(deptData);
        if (res?.success && res.data) {
          setDepartments((prev) => [normalizeId(res.data), ...prev]);
          showToast("Department added!", "success");
          return;
        }
      } catch (err) {
        console.warn("Backend createDepartment fallback:", err.message);
      }
    }
    setDepartments((prev) => [{ id: `dept-${Date.now()}`, ...deptData }, ...prev]);
    showToast("Department added!", "success");
  };

  const updateDepartment = async (id, fields) => {
    if (user?.token && id && !String(id).startsWith("dept-")) {
      try {
        await api.admin.updateDepartment(id, fields);
      } catch {}
    }
    setDepartments((prev) => prev.map((d) => (d.id === id || d._id === id ? { ...d, ...fields } : d)));
    showToast("Department updated.", "success");
  };

  const deleteDepartment = async (id) => {
    if (user?.token && id && !String(id).startsWith("dept-")) {
      try {
        await api.admin.deleteDepartment(id);
      } catch {}
    }
    setDepartments((prev) => prev.filter((d) => d.id !== id && d._id !== id));
    showToast("Department removed.", "warning");
  };

  // Settings & Integrations
  const saveSystemSettings = async (updated) => {
    const merged = {
      ...systemSettings,
      ...updated,
      notificationChannels: {
        ...(systemSettings?.notificationChannels || {}),
        ...(updated?.notificationChannels || {}),
      },
      portalPreferences: {
        ...(systemSettings?.portalPreferences || {}),
        ...(updated?.portalPreferences || {}),
      },
    };
    let synced = false;
    if (user?.token) {
      try {
        const res = await api.admin.updateSettings(merged);
        if (res?.success && res.data) {
          synced = true;
          const serverMerged = { ...merged, ...res.data };
          setSystemSettings(serverMerged);
          showToast("Institutional settings saved & synced to database!", "success");
          return { success: true, synced: true, data: serverMerged };
        }
      } catch (err) {
        console.warn("Backend settings save fallback:", err.message);
      }
    }
    setSystemSettings(merged);
    showToast("Institutional settings saved successfully!", "success");
    return { success: true, synced, data: merged };
  };

  const triggerIntegrationSync = async (integrationId) => {
    if (user?.token) {
      try {
        const res = await api.admin.syncIntegration(integrationId);
        if (res?.success && res.data) {
          setSystemSettings((prev) => ({
            ...prev,
            integrations: (prev.integrations || []).map((i) => (i.id === integrationId ? res.data : i)),
          }));
          showToast(res.message || "Integration synced successfully!", "success");
          return;
        }
      } catch {}
    }

    setSystemSettings((prev) => ({
      ...prev,
      integrations: (prev.integrations || []).map((i) =>
        i.id === integrationId
          ? {
              ...i,
              lastSyncedAt: new Date().toISOString(),
              recordsSynced: (i.recordsSynced || 0) + Math.floor(5 + Math.random() * 12),
              status: "Connected",
            }
          : i
      ),
    }));
    showToast("External LMS/ERP sync completed!", "success");
  };

  // Notification Actions
  const markNotificationRead = async (id) => {
    if (user?.token && id && !String(id).startsWith("notif-")) {
      api.notifications.markAsRead(id).catch(() => {});
    }
    setNotifications((prev) => prev.map((n) => (n.id === id || n._id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = async () => {
    if (user?.token) {
      api.notifications.markAllAsRead().catch(() => {});
    }
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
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
    localStorage.removeItem("ssh_departments");
    localStorage.removeItem("ssh_notifications");
    localStorage.removeItem("ssh_opportunities");
    localStorage.removeItem("ssh_system_settings");
    localStorage.removeItem("ssh_user_preferences");
    setActivities(INITIAL_ACTIVITIES);
    setCertificates(INITIAL_CERTIFICATES);
    setUsers(INITIAL_USERS);
    setDepartments(INITIAL_DEPARTMENTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setOpportunities(INITIAL_OPPORTUNITIES);
    setSystemSettings(INITIAL_SETTINGS);
    showToast("Demo data reset to initial default state.", "info");
  };

  return (
    <DataContext.Provider
      value={{
        activities,
        certificates,
        users,
        departments,
        notifications,
        opportunities,
        systemSettings,
        backendConnected,
        toast,
        showToast,
        refreshFromBackend,
        addActivity,
        updateActivity,
        resubmitActivity,
        deleteActivity,
        verifyActivity,
        uploadCertificate,
        deleteCertificate,
        toggleBookmarkOpportunity,
        addOpportunity,
        deleteOpportunity,
        addUser,
        toggleUserStatus,
        updateUserAdmin,
        addDepartment,
        updateDepartment,
        deleteDepartment,
        saveSystemSettings,
        triggerIntegrationSync,
        markNotificationRead,
        markAllNotificationsRead,
        clearNotifications,
        resetDemoData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
