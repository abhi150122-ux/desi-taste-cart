export const isMaintenanceMode =
  import.meta.env.VITE_MAINTENANCE_MODE?.toLowerCase() === "true";
