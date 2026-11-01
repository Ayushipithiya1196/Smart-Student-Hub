// Helper to export an array of objects to CSV download in browser
export const exportToCSV = (data, filename = "export.csv") => {
  if (!data || !data.length) return;
  const headers = Object.keys(data[0]);
  const csvRows = [];
  
  // Add header row
  csvRows.push(headers.join(","));
  
  // Add data rows
  for (const row of data) {
    const values = headers.map(header => {
      const val = row[header] === null || row[header] === undefined ? "" : row[header];
      const escaped = ('' + val).replace(/"/g, '""');
      return `"${escaped}"`;
    });
    csvRows.push(values.join(","));
  }
  
  const csvString = csvRows.join("\n");
  const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Returns Tailwind CSS classes for achievement & verification status badges
export const getStatusBadgeClass = (status) => {
  switch (status?.toLowerCase()) {
    case "approved":
    case "verified":
    case "active":
      return "bg-emerald-100 text-emerald-800 border-emerald-300 font-medium";
    case "pending":
      return "bg-amber-100 text-amber-800 border-amber-300 font-medium";
    case "rejected":
    case "inactive":
      return "bg-rose-100 text-rose-800 border-rose-300 font-medium";
    default:
      return "bg-slate-100 text-slate-800 border-slate-300 font-medium";
  }
};

// Returns Tailwind CSS badge classes for categories
export const getCategoryBadgeClass = (category) => {
  switch (category?.toLowerCase()) {
    case "internship":
      return "bg-indigo-50 text-indigo-700 border-indigo-200";
    case "competition":
      return "bg-purple-50 text-purple-700 border-purple-200";
    case "workshop":
    case "seminar":
    case "conference":
      return "bg-blue-50 text-blue-700 border-blue-200";
    case "certification":
      return "bg-teal-50 text-teal-700 border-teal-200";
    case "leadership":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "volunteering":
    case "community service":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    default:
      return "bg-slate-50 text-slate-700 border-slate-200";
  }
};

// Formats YYYY-MM-DD date into readable string (e.g. "Aug 15, 2024")
export const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  } catch {
    return dateString;
  }
};
