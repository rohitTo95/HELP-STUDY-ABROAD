export const tryCatchWrapper = async <T>(fn: () => Promise<T>): Promise<T | null> => {
    try {
        return await fn();
    } catch (error) {
        console.error('Error caught in tryCatchWrapper:', error);
        return null;
    }
};