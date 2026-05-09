declare const config: {
    content: string[];
    theme: {
        extend: {
            colors: {
                midnight: string;
                panel: string;
                regal: string;
                cornsilk: string;
                gold: string;
                sandy: string;
                tomato: string;
                cyan: {
                    300: string;
                    400: string;
                    500: string;
                };
                violet: {
                    400: string;
                    500: string;
                };
            };
            fontFamily: {
                sans: [string, string];
                display: [string, string];
            };
            boxShadow: {
                neon: string;
                soft: string;
                violet: string;
            };
            animation: {
                float: string;
                pulseSlow: string;
                drift: string;
            };
            keyframes: {
                float: {
                    "0%, 100%": {
                        transform: string;
                    };
                    "50%": {
                        transform: string;
                    };
                };
                pulseSlow: {
                    "0%, 100%": {
                        opacity: string;
                        transform: string;
                    };
                    "50%": {
                        opacity: string;
                        transform: string;
                    };
                };
                drift: {
                    "0%, 100%": {
                        transform: string;
                    };
                    "50%": {
                        transform: string;
                    };
                };
            };
        };
    };
    plugins: any[];
};
export default config;
