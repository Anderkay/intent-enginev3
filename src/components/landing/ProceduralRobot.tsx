import { motion, useSpring, useTransform, MotionValue } from "framer-motion";

interface ProceduralRobotProps {
    mouseX: MotionValue<number>;
    mouseY: MotionValue<number>;
}

const ProceduralRobot = ({ mouseX, mouseY }: ProceduralRobotProps) => {
    const springConfig = { damping: 30, stiffness: 150 };

    // Normalized mouse values (-1 to 1)
    const normX = useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1920], [-1, 1]);
    const normY = useTransform(mouseY, [0, typeof window !== 'undefined' ? window.innerHeight : 1080], [-1, 1]);

    // Transitions for different body parts
    const headRotateX = useSpring(useTransform(normY, [-1, 1], [15, -25]), springConfig);
    const headRotateY = useSpring(useTransform(normX, [-1, 1], [-30, 30]), springConfig);

    const eyeX = useSpring(useTransform(normX, [-1, 1], [-8, 8]), springConfig);
    const eyeY = useSpring(useTransform(normY, [-1, 1], [-4, 4]), springConfig);

    const torsoRotateX = useSpring(useTransform(normY, [-1, 1], [5, -10]), springConfig);
    const torsoRotateY = useSpring(useTransform(normX, [-1, 1], [-10, 10]), springConfig);

    return (
        <div className="relative w-full h-full flex items-center justify-center perspective-1000 select-none pointer-events-none">
            <div className="relative w-80 h-[500px]">

                {/* HEAVY METAL TORSO */}
                <motion.div
                    style={{ rotateX: torsoRotateX, rotateY: torsoRotateY }}
                    className="absolute top-40 left-1/2 -translate-x-1/2 w-48 h-64 z-10"
                >
                    <svg viewBox="0 0 200 250" className="w-full h-full drop-shadow-[0_0_40px_rgba(0,0,0,0.8)]">
                        <defs>
                            <linearGradient id="torsoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#1a1a1e" />
                                <stop offset="50%" stopColor="#2a2a30" />
                                <stop offset="100%" stopColor="#0d0d0f" />
                            </linearGradient>
                        </defs>
                        {/* Main Body Shell */}
                        <path
                            d="M30 20 L170 20 L160 220 L40 220 Z"
                            fill="url(#torsoGrad)"
                            stroke="rgba(255,255,255,0.05)"
                            strokeWidth="2"
                        />
                        {/* 胸 Core Light */}
                        <motion.rect
                            x="85" y="70" width="30" height="60" rx="4"
                            fill="rgba(0, 255, 128, 0.8)"
                            animate={{ opacity: [0.4, 0.8, 0.4] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="blur-[2px]"
                        />
                    </svg>
                </motion.div>

                {/* HEAD WITH INDEPENDENT MOVEMENT */}
                <motion.div
                    style={{
                        rotateX: headRotateX,
                        rotateY: headRotateY,
                        y: useTransform(normY, [-1, 1], [-10, 10]),
                        x: useTransform(normX, [-1, 1], [-15, 15])
                    }}
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-44 z-20"
                >
                    <svg viewBox="0 0 120 160" className="w-full h-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)]">
                        <defs>
                            <linearGradient id="headGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#2c2c34" />
                                <stop offset="100%" stopColor="#0a0a0c" />
                            </linearGradient>
                        </defs>
                        {/* Face Shield */}
                        <path
                            d="M10 40 Q10 10 60 10 Q110 10 110 40 L105 130 Q105 150 60 150 Q15 150 15 130 Z"
                            fill="url(#headGrad)"
                            stroke="rgba(255,255,255,0.1)"
                            strokeWidth="1"
                        />

                        {/* THE EYES (Interactive Inner Slits) */}
                        <motion.g style={{ x: eyeX, y: eyeY }}>
                            {/* Left Eye Slit */}
                            <rect x="30" y="65" width="20" height="4" rx="2" fill="#00ff80" className="blur-[1px]" />
                            <rect x="30" y="65" width="20" height="4" rx="2" fill="white" opacity="0.4" />

                            {/* Right Eye Slit */}
                            <rect x="70" y="65" width="20" height="4" rx="2" fill="#00ff80" className="blur-[1px]" />
                            <rect x="70" y="65" width="20" height="4" rx="2" fill="white" opacity="0.4" />

                            {/* Eye Glow Emitter */}
                            <circle cx="40" cy="67" r="8" fill="rgba(0,255,128,0.2)" className="blur-[6px]" />
                            <circle cx="80" cy="67" r="8" fill="rgba(0,255,128,0.2)" className="blur-[6px]" />
                        </motion.g>

                        {/* Micro Details */}
                        <rect x="58" y="15" width="4" height="15" rx="2" fill="rgba(255,255,255,0.05)" />
                    </svg>
                </motion.div>

                {/* ARMS (Subtle breathing/sway) */}
                <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-48 left-[-40px] w-24 h-64 z-5"
                >
                    <svg viewBox="0 0 100 250" className="w-full h-full blur-[0.5px]">
                        <path d="M70 10 L40 30 L30 150 L50 240" stroke="#1a1a1e" strokeWidth="25" strokeLinecap="round" fill="none" />
                        <path d="M70 10 L40 30 L30 150 L50 240" stroke="#25252b" strokeWidth="20" strokeLinecap="round" fill="none" />
                    </svg>
                </motion.div>

                <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="absolute top-48 right-[-40px] w-24 h-64 z-5 scale-x-[-1]"
                >
                    <svg viewBox="0 0 100 250" className="w-full h-full blur-[0.5px]">
                        <path d="M70 10 L40 30 L30 150 L50 240" stroke="#1a1a1e" strokeWidth="25" strokeLinecap="round" fill="none" />
                        <path d="M70 10 L40 30 L30 150 L50 240" stroke="#25252b" strokeWidth="20" strokeLinecap="round" fill="none" />
                    </svg>
                </motion.div>

                {/* BOTTOM VIGNETTE */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[150%] h-40 bg-gradient-to-t from-[#08080c] to-transparent z-30" />
            </div>
        </div>
    );
};

export default ProceduralRobot;
