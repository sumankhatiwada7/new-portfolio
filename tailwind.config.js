var config = {
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                midnight: "#0d3b66",
                panel: "#154b7a",
                regal: "#0d3b66",
                cornsilk: "#faf0ca",
                gold: "#f4d35e",
                sandy: "#ee964b",
                tomato: "#f95738",
                cyan: {
                    300: "#f4d35e",
                    400: "#ee964b",
                    500: "#f95738",
                },
                violet: {
                    400: "#f4d35e",
                    500: "#ee964b",
                },
            },
            fontFamily: {
                sans: ['"Space Grotesk"', "sans-serif"],
                display: ['"Orbitron"', "sans-serif"],
            },
            boxShadow: {
                neon: "0 8px 22px rgba(13, 59, 102, 0.2)",
                soft: "0 16px 42px rgba(13, 59, 102, 0.22)",
                violet: "0 12px 28px rgba(249, 87, 56, 0.18)",
            },
            animation: {
                float: "float 7s ease-in-out infinite",
                pulseSlow: "pulseSlow 8s ease-in-out infinite",
                drift: "drift 18s ease-in-out infinite",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-14px)" },
                },
                pulseSlow: {
                    "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
                    "50%": { opacity: "0.7", transform: "scale(1.08)" },
                },
                drift: {
                    "0%, 100%": { transform: "translate3d(0, 0, 0)" },
                    "50%": { transform: "translate3d(20px, -24px, 0)" },
                },
            },
        },
    },
    plugins: [],
};
export default config;
