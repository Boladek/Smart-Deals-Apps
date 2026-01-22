export const configKeys = {
    apiHost:
        import.meta.env.VITE_APP_ENVIRONMENT === "development"
            ? "https://core-staging.smartdeals.com.ng"
            : "https://core.smartdeals.com.ng",
    encryptionPassword:
        import.meta.env.VITE_APP_ENVIRONMENT === "development"
            ? import.meta.env.VITE_APP_ENCRYPTION_PASSWORD_DEV
            : import.meta.env.VITE_APP_ENCRYPTION_PASSWORD,
    encryptionSecretKey:
        import.meta.env.VITE_APP_ENVIRONMENT === "development"
            ? import.meta.env.VITE_APP_ENCRYPTION_SECRETKEY_DEV
            : import.meta.env.VITE_APP_ENCRYPTION_SECRETKEY,
};
