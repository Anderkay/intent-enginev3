import { motion } from "framer-motion";

const BackgroundGlow = () => {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            {/* Premium Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_20%,#020617_100%)] z-10 opacity-60" />

            {/* Mesh/Grid - Subtle */}
            <div className="absolute inset-0 bg-grid-white/[0.015] bg-[size:40px_40px] z-0" />

            {/* Waves / Particulars (Simulated with Gradient Layers) */}
            <div className="absolute inset-0 opacity-20 mix-blend-screen z-0">
                <div className="absolute top-1/2 left-0 w-full h-[300px] -translate-y-1/2 bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0%,rgba(6,182,212,0.1)_50%,transparent_100%)] blur-[60px] animate-pulse" />
            </div>

            {/* Signature Halo Rings (Behind Portrait Area) */}
            <div className="absolute right-[5%] top-[15%] lg:right-[15%] lg:top-[20%] w-[600px] h-[600px] z-0 opacity-40">
                <div className="absolute inset-0 border-[2px] border-cyan-500/30 rounded-full blur-[2px] scale-[1.2]" />
                <div className="absolute inset-0 border-[4px] border-cyan-400/20 rounded-full blur-[8px] scale-[1.1]" />
                <div className="absolute inset-0 bg-cyan-500/10 rounded-full blur-[100px]" />
                {/* Orbital Arc */}
                <div className="absolute -inset-10 border-r-[3px] border-cyan-300/40 rounded-full blur-[1px] rotate-[15deg] animate-spin-slow" />
            </div>

            {/* Global Ambient Glows */}
            <div className="absolute -left-[10%] top-[20%] h-[700px] w-[700px] rounded-full bg-blue-600/10 blur-[150px]" />
            <div className="absolute right-[10%] bottom-[10%] h-[500px] w-[500px] rounded-full bg-cyan-900/10 blur-[120px]" />
        </div>
    );
};

export default BackgroundGlow;
