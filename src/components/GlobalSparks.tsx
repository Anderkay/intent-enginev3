import { useEffect, useRef } from "react";

const GlobalSparks = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let width = window.innerWidth;
        let height = window.innerHeight;

        interface Spark {
            x: number;
            y: number;
            size: number;
            speedY: number;
            opacity: number;
            fadeSpeed: number;
        }

        let sparks: Spark[] = [];
        const sparkCount = 40; // Subtle amount

        const initSparks = () => {
            sparks = [];
            for (let i = 0; i < sparkCount; i++) {
                sparks.push(createSpark(true));
            }
        };

        const createSpark = (randomY = false): Spark => {
            return {
                x: Math.random() * width,
                y: randomY ? Math.random() * height : height + 10,
                size: Math.random() * 1.5 + 0.5,
                speedY: Math.random() * 0.5 + 0.2, // Slow drift up
                opacity: Math.random() * 0.5 + 0.2, // Random starting opacity
                fadeSpeed: Math.random() * 0.005 + 0.002,
            };
        };

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            initSparks();
        };

        const draw = () => {
            ctx.clearRect(0, 0, width, height);

            sparks.forEach((spark, index) => {
                spark.y -= spark.speedY; // Move up
                spark.opacity -= spark.fadeSpeed; // Fade out slowly

                // Slight horizontal drift
                spark.x += Math.sin(Date.now() * 0.001 + index) * 0.2;

                if (spark.opacity <= 0 || spark.y < -10) {
                    sparks[index] = createSpark(); // Respawn at bottom
                } else {
                    ctx.beginPath();
                    ctx.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);

                    // Warm/Golden spark color or Primary color based on theme
                    // Let's use a mix of primary and a warm white/gold for "sparks"
                    const isGold = Math.random() > 0.7;
                    const color = isGold ? "255, 200, 100" : "var(--primary-rgb)";

                    // If using CSS variable in JS safely, we might just stick to one color or hardcode based on theme.
                    // Since we want "sparks", a subtle gold/white mix is nice, or just primary.
                    // Let's stick to the primary theme for consistency but maybe slightly brighter/whiter.
                    ctx.fillStyle = `rgba(var(--primary-rgb), ${spark.opacity})`;
                    ctx.shadowBlur = 5;
                    ctx.shadowColor = `rgba(var(--primary-rgb), ${spark.opacity * 0.5})`;
                    ctx.fill();
                }
            });

            animationFrameId = requestAnimationFrame(draw);
        };

        resize();
        window.addEventListener("resize", resize);
        draw();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-50 pointer-events-none"
            style={{ mixBlendMode: 'screen' }}
        />
    );
};

export default GlobalSparks;
