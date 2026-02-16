import { useEffect, useRef } from "react";

const TechBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let width = window.innerWidth;
        let height = window.innerHeight;

        // Configuration
        const lineCount = 18;
        const segments = 60; // Smoothness of lines
        const primaryColor = "0, 255, 128"; // Neon Green RGB

        interface Strand {
            points: { x: number; y: number }[];
            seed: number;
            speed: number;
            amplitude: number;
            thickness: number;
            opacity: number;
        }

        let strands: Strand[] = [];

        const initStrands = () => {
            strands = [];
            for (let i = 0; i < lineCount; i++) {
                strands.push({
                    points: Array.from({ length: segments }, () => ({ x: 0, y: 0 })),
                    seed: Math.random() * 1000,
                    speed: 0.002 + Math.random() * 0.005,
                    amplitude: 80 + Math.random() * 150,
                    thickness: 0.5 + Math.random() * 1.5,
                    opacity: 0.1 + Math.random() * 0.4,
                });
            }
        };

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            initStrands();
        };

        const draw = () => {
            // Trail effect for motion blur
            ctx.fillStyle = "rgba(8, 8, 12, 0.15)";
            ctx.fillRect(0, 0, width, height);

            const time = Date.now() * 0.001;

            strands.forEach((strand, sIdx) => {
                ctx.beginPath();
                ctx.lineWidth = strand.thickness;

                // Gradient for each strand
                const grad = ctx.createLinearGradient(0, 0, width, 0);
                grad.addColorStop(0, "transparent");
                grad.addColorStop(0.5, `rgba(${primaryColor}, ${strand.opacity})`);
                grad.addColorStop(1, "transparent");
                ctx.strokeStyle = grad;

                for (let i = 0; i < segments; i++) {
                    const x = (i / (segments - 1)) * width;

                    // Complex wave based on strand seed and time
                    const noise = Math.sin(i * 0.05 + time * strand.speed * 10 + strand.seed);
                    const secondaryNoise = Math.cos(i * 0.1 - time * strand.speed * 5 + sIdx);

                    const y = height * 0.5 + noise * strand.amplitude + secondaryNoise * 30;

                    if (i === 0) ctx.moveTo(x, y);
                    else {
                        // Curved lines
                        const prevX = ((i - 1) / (segments - 1)) * width;
                        const cpX = (prevX + x) / 2;
                        ctx.quadraticCurveTo(prevX, strand.points[i - 1].y, cpX, (strand.points[i - 1].y + y) / 2);
                    }
                    strand.points[i].y = y;
                }
                ctx.stroke();

                // High-fidelity glowing particles occasionally along the strands
                if (Math.random() > 0.985) {
                    const pIdx = Math.floor(Math.random() * segments);
                    const p = strand.points[pIdx];
                    ctx.beginPath();
                    ctx.fillStyle = `rgba(${primaryColor}, ${strand.opacity * 2})`;
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = `rgb(${primaryColor})`;
                    ctx.arc((pIdx / segments) * width, p.y, 1.5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.shadowBlur = 0;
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
            className="absolute inset-0 z-0 pointer-events-none opacity-70"
            style={{ mixBlendMode: 'screen' }}
        />
    );
};

export default TechBackground;
