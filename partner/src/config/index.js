const env = import.meta.env.VITE_APP_ENVIRONMENT || "development";

let cache;

const config = () => {
    if (!cache) {
        cache = Object.freeze({
            env,
            secrets: {
                isDev: import.meta.env.VITE_APP_ENVIRONMENT === "development",
                apiHost:
                    import.meta.env.VITE_APP_ENVIRONMENT === "development"
                        ? "https://core-staging.smartdeals.com.ng"
                        : "https://core.smartdeals.com.ng",
                socketUrl:
                    import.meta.env.VITE_APP_ENVIRONMENT === "development"
                        ? "wss://core-staging.smartdeals.com.ng:9390"
                        : "wss://core.smartdeals.com.ng:9290",
                encryptionPassword:
                    import.meta.env.VITE_APP_ENVIRONMENT === "development"
                        ? import.meta.env.VITE_APP_ENCRYPTION_PASSWORD_DEV
                        : import.meta.env.VITE_APP_ENCRYPTION_PASSWORD,
                encryptionSecretKey:
                    import.meta.env.VITE_APP_ENVIRONMENT === "development"
                        ? import.meta.env.VITE_APP_ENCRYPTION_SECRETKEY_DEV
                        : import.meta.env.VITE_APP_ENCRYPTION_SECRETKEY,
                chatSocketUrl:
                    import.meta.env.VITE_APP_ENVIRONMENT === "development"
                        ? "https://core-staging.smartdeals.com.ng:9490"
                        : "https://core.smartdeals.com.ng:9490",
                docsClient:
                    import.meta.env.VITE_APP_ENVIRONMENT === "development"
                        ? "https://docs-staging.smartdeals.com.ng"
                        : "https://docs.smartdeals.com.ng",
                hoempageUrl:
                    import.meta.env.VITE_APP_ENVIRONMENT === "development"
                        ? "https://app-staging.smartdeals.com.ng"
                        : "https://app.smartdeals.com.ng",
                wssHost:
                    import.meta.env.VITE_APP_ENVIRONMENT === "development"
                        ? "https://socket-staging.smartdeals.com.ng"
                        : "https://socket.smartdeals.com.ng",
            },
        });
    }
    return cache;
};

export default config;
