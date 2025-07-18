export const setStorageValue = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) { }
};

export const getStorageValue = (key) => {
    try {
        let data = localStorage.getItem(key);

        return JSON.parse(data);
    } catch (error) {
        return null;
    }
};
export const removeStorageValue = (key) => {
    try {
        let data = localStorage.removeItem(key);
        return data;
    } catch (error) {
        return null;
    }
};

// Authentication utility functions
export const isAuthenticated = () => {
    const token = getStorageValue('accessToken');
    return !!token;
};

export const handleAuthenticatedNavigation = (navigate, targetPath) => {
    if (isAuthenticated()) {
        navigate('/TaxFileDashboard');
    } else {
        navigate(targetPath);
    }
};

export const handleAuthRequiredAction = (navigate, action) => {
    if (isAuthenticated()) {
        // User is authenticated, perform the action
        if (action) action();
    } else {
        // User is not authenticated, redirect to login
        navigate('/SignIn');
    }
};