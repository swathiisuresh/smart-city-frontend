import { SERVER_URL } from "./serverURL";
import { commonAPI } from "./commonAPI";

// Register API
export const registerAPI = async (user) => {
    return await commonAPI("POST", `${SERVER_URL}/api/auth/register`, user, "");
};

// Login API
export const loginAPI = async (user) => {
    return await commonAPI("POST", `${SERVER_URL}/api/auth/login`, user, "");
};

// Apply Permit API
export const applyPermitAPI = async (formData, reqHeader) => {
    return await commonAPI("POST", `${SERVER_URL}/api/permits/apply`, formData, reqHeader);
};

// GetMyPermitsAPI
export const getMyPermitsAPI = async (reqHeader) => {
    return await commonAPI("GET", `${SERVER_URL}/api/permits/my`, "", reqHeader);
};

// raise complaint API
export const raiseComplaintAPI = async (formData, reqHeader) => {
    return await commonAPI("POST", `${SERVER_URL}/api/complaints/raise`, formData, reqHeader);
};

// getmycomplaints API
export const getMyComplaintsAPI = async (reqHeader) => {
    return await commonAPI("GET", `${SERVER_URL}/api/complaints/my`, "", reqHeader);
};
// get all permit API
export const getAllPermitsAPI = async (reqHeader) => {
    return await commonAPI("GET", `${SERVER_URL}/api/permits/all`, "", reqHeader);
};


export const getAllUsersAPI = async (header) => {
    return await commonAPI("GET", `${SERVER_URL}/api/admin/users`, "", header);
}

export const updateUserStatusAPI = async (id, statusData, header) => {
    return await commonAPI("PUT", `${SERVER_URL}/api/admin/users/${id}/status`, statusData, header);
}
// new Department
export const addDepartmentAPI = async (deptData, header) => {
    return await commonAPI("POST", `${SERVER_URL}/api/admin/departments`, deptData, header);
};

// get all Departments
export const getDepartmentsAPI = async (header) => {
    return await commonAPI("GET", `${SERVER_URL}/api/admin/departments`, "", header);
};

export const updateUserDepartmentAPI = async (userId, data, header) => {
    return await commonAPI("PUT", `${SERVER_URL}/api/admin/users/${userId}/department`, data, header);
}

export const getAllComplaintsAPI = async (header) => {
    return await commonAPI("GET", `${SERVER_URL}/api/complaints/all`, "", header);
};

export const assignComplaintAPI = async (complaintId, data, header) => {
    return await commonAPI("PUT", `${SERVER_URL}/api/admin/complaints/${complaintId}/assign`, data, header);
}
export const assignPermitAPI = async (permitId, data, header) => {
    return await commonAPI("PUT", `${SERVER_URL}/api/permits/${permitId}/assign`, data, header);
};

export const updatePermitStatusAPI = async (permitId, statusData, header) => {
    return await commonAPI("PUT", `${SERVER_URL}/api/permits/status/${permitId}`, statusData, header);
};

export const getPermitDetailsAPI = async (id, header) => {
    return await commonAPI("GET", `${SERVER_URL}/api/permits/details/${id}`, "", header);
};

export const deletePermitAPI = async (id, reqHeader) => {
    return await commonAPI("DELETE", `${SERVER_URL}/api/permits/delete/${id}`, {}, reqHeader);
};


export const getOfficerTasksAPI = async (header) => {
    return await commonAPI("GET", `${SERVER_URL}/api/officer/tasks`, "", header);
};

export const getComplaintDetailsAPI = async (id, header) => {
    return await commonAPI("GET", `${SERVER_URL}/api/complaints/details/${id}`, "", header);
};

export const updateComplaintStatusAPI = async (id, data, header) => {
    return await commonAPI("PUT", `${SERVER_URL}/api/complaints/status/${id}`, data, header);
};

export const getAdminStatsAPI = async (header) => {
    return await commonAPI("GET", `${SERVER_URL}/api/admin/stats`, "", header);
};


// settings-admin
export const getSystemSettingsAPI = async (header) => {
    return await commonAPI("GET", `${SERVER_URL}/api/admin/settings`, "", header);
};

export const updateSystemSettingsAPI = async (data, header) => {
    return await commonAPI("PUT", `${SERVER_URL}/api/admin/settings`, data, header);
};

// profile-update
export const updateProfileAPI = async (reqBody, reqHeader) => {
    return await commonAPI("PUT", `${SERVER_URL}/user/edit`, reqBody, reqHeader);
}


// notifications
export const getOfficerNotificationsAPI = async (header) => {
    return await commonAPI("GET", `${SERVER_URL}/api/officer/notifications`, "", header);
};

export const markNotificationReadAPI = async (id, header) => {
    return await commonAPI("PUT", `${SERVER_URL}/api/officer/notifications/${id}/read`, {}, header);
};

// payment
export const createStripeSessionAPI = async (header) => {
    return await commonAPI("POST", `${SERVER_URL}/api/payments/create-checkout-session`, {}, header);
};

// confirm paymment
export const verifyPaymentAPI = async (data, header) => {
    return await commonAPI("POST", `${SERVER_URL}/api/payments/verify-payment`, data, header);
};

export const googleLoginAPI = async (data) => {
    return await commonAPI("POST", `${SERVER_URL}/api/auth/google-login`, data, "");
};