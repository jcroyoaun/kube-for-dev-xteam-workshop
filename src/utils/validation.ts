export const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validateUserData = (name: string, email: string): string | null => {
    if (!name || !email) {
        return 'Name and email are required';
    }

    if (!validateEmail(email)) {
        return 'Please provide a valid email address';
    }

    return null;
};