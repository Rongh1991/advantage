export default function RocketSVG({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            viewBox="0 0 200 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Body */}
            <path
                d="M100 20 C70 20 50 60 48 120 L48 280 C48 290 52 295 60 298 L140 298 C148 295 152 290 152 280 L152 120 C150 60 130 20 100 20Z"
                fill="url(#bodyGradient)"
            />
            {/* Nose cone */}
            <path
                d="M100 5 C85 5 65 30 60 60 L140 60 C135 30 115 5 100 5Z"
                fill="url(#noseGradient)"
            />
            {/* Window */}
            <circle cx="100" cy="140" r="22" fill="url(#windowOuter)" />
            <circle cx="100" cy="140" r="16" fill="url(#windowInner)" />
            <circle cx="93" cy="133" r="5" fill="rgba(255,255,255,0.4)" />
            {/* Left fin */}
            <path
                d="M48 240 L20 310 L48 295 Z"
                fill="url(#finGradient)"
            />
            {/* Right fin */}
            <path
                d="M152 240 L180 310 L152 295 Z"
                fill="url(#finGradient)"
            />
            {/* Body stripes */}
            <rect x="48" y="180" width="104" height="6" rx="2" fill="rgba(255,255,255,0.15)" />
            <rect x="48" y="220" width="104" height="6" rx="2" fill="rgba(255,255,255,0.15)" />
            {/* Nozzle */}
            <path
                d="M70 298 L65 320 L135 320 L130 298 Z"
                fill="url(#nozzleGradient)"
            />
            {/* Nozzle opening */}
            <ellipse cx="100" cy="320" rx="35" ry="8" fill="#1a1a2e" />

            {/* Flame outer */}
            <path
                className="flame-outer"
                d="M75 320 C72 340 65 355 60 375 C70 365 80 370 85 380 C88 360 92 345 100 335 C108 345 112 360 115 380 C120 370 130 365 140 375 C135 355 128 340 125 320 Z"
                fill="url(#flameOuter)"
                opacity="0.9"
            />
            {/* Flame inner */}
            <path
                className="flame-inner"
                d="M82 320 C80 335 76 350 74 365 C81 358 88 362 90 370 C93 355 97 342 100 336 C103 342 107 355 110 370 C112 362 119 358 126 365 C124 350 120 335 118 320 Z"
                fill="url(#flameInner)"
                opacity="0.95"
            />
            {/* Flame core */}
            <path
                className="flame-core"
                d="M90 320 C89 332 87 344 86 354 C91 349 96 352 98 358 C100 348 100 338 100 333 C100 338 100 348 102 358 C104 352 109 349 114 354 C113 344 111 332 110 320 Z"
                fill="url(#flameCore)"
            />

            <defs>
                <linearGradient id="bodyGradient" x1="48" y1="0" x2="152" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#c0c8e0" />
                    <stop offset="30%" stopColor="#f0f4ff" />
                    <stop offset="70%" stopColor="#e0e8f8" />
                    <stop offset="100%" stopColor="#a0a8c0" />
                </linearGradient>
                <linearGradient id="noseGradient" x1="60" y1="0" x2="140" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#e05050" />
                    <stop offset="30%" stopColor="#ff6060" />
                    <stop offset="70%" stopColor="#f04040" />
                    <stop offset="100%" stopColor="#c03030" />
                </linearGradient>
                <radialGradient id="windowOuter" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#4080ff" />
                    <stop offset="100%" stopColor="#1a3080" />
                </radialGradient>
                <radialGradient id="windowInner" cx="40%" cy="40%" r="60%">
                    <stop offset="0%" stopColor="#80c0ff" />
                    <stop offset="60%" stopColor="#2060e0" />
                    <stop offset="100%" stopColor="#102040" />
                </radialGradient>
                <linearGradient id="finGradient" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
                    <stop offset="0%" stopColor="#8090b0" />
                    <stop offset="100%" stopColor="#c0cce0" />
                </linearGradient>
                <linearGradient id="nozzleGradient" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                    <stop offset="0%" stopColor="#505060" />
                    <stop offset="100%" stopColor="#303040" />
                </linearGradient>
                <linearGradient id="flameOuter" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                    <stop offset="0%" stopColor="#ff8800" />
                    <stop offset="50%" stopColor="#ff4400" />
                    <stop offset="100%" stopColor="#ff220080" />
                </linearGradient>
                <linearGradient id="flameInner" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                    <stop offset="0%" stopColor="#ffcc00" />
                    <stop offset="50%" stopColor="#ff8800" />
                    <stop offset="100%" stopColor="#ff440060" />
                </linearGradient>
                <linearGradient id="flameCore" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="40%" stopColor="#ffffaa" />
                    <stop offset="100%" stopColor="#ffcc0000" />
                </linearGradient>
            </defs>
        </svg>
    );
}
