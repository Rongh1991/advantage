import { useEffect, useRef } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type SharedData } from '@/types';
import RocketSVG from '@/components/rocket-svg';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
    {
        icon: '📈',
        title: 'Marketing Digital',
        desc: 'Estrategias personalizadas: redes sociales, campañas PPC y email marketing que convierten.',
    },
    {
        icon: '⚙️',
        title: 'Automatización',
        desc: 'Optimizamos tus campañas, segmentamos audiencias y mejoramos la conversión de leads.',
    },
    {
        icon: '🌐',
        title: 'Diseño & Desarrollo Web',
        desc: 'Sitios web a medida, optimizados para SEO, con mantenimiento y soporte continuo.',
    },
    {
        icon: '🔍',
        title: 'SEO',
        desc: 'Posicionamos tu marca en los primeros resultados para que te encuentren antes que a la competencia.',
    },
    {
        icon: '🎬',
        title: 'Video & Fotografía',
        desc: 'Contenido visual de alto impacto que comunica tu valor y genera conexión real con tu audiencia.',
    },
    {
        icon: '🧭',
        title: 'Consultoría Estratégica',
        desc: 'Desarrollamos estrategias que optimizan tus procesos de marketing y aseguran un crecimiento sostenible.',
    },
];

const STATS = [
    { value: '150+', label: 'Clientes escalados' },
    { value: '8x', label: 'ROI promedio' },
    { value: '5+', label: 'Años de experiencia' },
    { value: '12', label: 'Especialistas' },
];

function Stars() {
    return (
        <div className="stars-container pointer-events-none absolute inset-0 overflow-hidden">
            {Array.from({ length: 120 }).map((_, i) => (
                <div
                    key={i}
                    className="star absolute rounded-full bg-white"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        width: `${Math.random() * 2.5 + 0.5}px`,
                        height: `${Math.random() * 2.5 + 0.5}px`,
                        opacity: Math.random() * 0.7 + 0.1,
                    }}
                />
            ))}
        </div>
    );
}

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    const mainRef = useRef<HTMLDivElement>(null);
    const rocketRef = useRef<HTMLDivElement>(null);
    const launchpadRef = useRef<HTMLDivElement>(null);
    const smokeRef = useRef<HTMLDivElement>(null);
    const heroTextRef = useRef<HTMLDivElement>(null);
    const starsRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const rocket = rocketRef.current;
            const launchpad = launchpadRef.current;
            const smoke = smokeRef.current;
            const heroText = heroTextRef.current;
            const bg = bgRef.current;

            if (!rocket || !launchpad || !smoke || !heroText || !bg) return;

            // --- Phase 0: initial flame flicker on load ---
            gsap.to('.flame-outer', {
                scaleY: 1.08,
                scaleX: 0.95,
                transformOrigin: 'top center',
                duration: 0.12,
                yoyo: true,
                repeat: -1,
                ease: 'none',
            });
            gsap.to('.flame-inner', {
                scaleY: 1.12,
                scaleX: 0.92,
                transformOrigin: 'top center',
                duration: 0.09,
                yoyo: true,
                repeat: -1,
                ease: 'none',
            });
            gsap.to('.flame-core', {
                scaleY: 1.15,
                transformOrigin: 'top center',
                duration: 0.07,
                yoyo: true,
                repeat: -1,
                ease: 'none',
            });

            // --- Main scroll timeline (pinned hero) ---
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: '#hero-pin',
                    start: 'top top',
                    end: '+=3000',
                    pin: true,
                    scrub: 1.2,
                    anticipatePin: 1,
                },
            });

            // Phase 1 (0–0.15): smoke builds up before liftoff
            tl.to(
                smoke,
                { opacity: 1, scale: 1.6, y: 30, duration: 0.15 },
                0,
            );

            // Phase 2 (0.15–0.5): rocket rises, hero text fades
            tl.to(
                rocket,
                {
                    y: '-40vh',
                    duration: 0.35,
                    ease: 'power2.in',
                },
                0.15,
            );
            tl.to(
                heroText,
                { opacity: 0, y: -40, duration: 0.2 },
                0.15,
            );
            tl.to(
                launchpad,
                { opacity: 0, y: 60, duration: 0.2 },
                0.2,
            );
            tl.to(
                smoke,
                { opacity: 0, scale: 3, duration: 0.25 },
                0.3,
            );

            // Phase 3 (0.5–0.8): background transitions to space
            tl.to(
                bg,
                {
                    background:
                        'radial-gradient(ellipse at center bottom, #0d0d1a 0%, #050510 60%, #000005 100%)',
                    duration: 0.3,
                },
                0.5,
            );
            tl.to(
                '.stars-container',
                { opacity: 1, duration: 0.3 },
                0.5,
            );

            // Phase 4 (0.5–1): rocket continues to top
            tl.to(
                rocket,
                {
                    y: '-100vh',
                    scale: 0.35,
                    opacity: 0,
                    duration: 0.5,
                    ease: 'power2.out',
                },
                0.5,
            );

            // --- Services section reveal ---
            gsap.utils.toArray<HTMLElement>('.service-card').forEach((card, i) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse',
                    },
                    y: 60,
                    opacity: 0,
                    duration: 0.7,
                    delay: i * 0.08,
                    ease: 'power3.out',
                });
            });

            // --- Stats counter ---
            gsap.utils.toArray<HTMLElement>('.stat-item').forEach((item) => {
                gsap.from(item, {
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 88%',
                        toggleActions: 'play none none reverse',
                    },
                    y: 40,
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.out',
                });
            });

            // --- Section headings reveal ---
            gsap.utils.toArray<HTMLElement>('.reveal-heading').forEach((el) => {
                gsap.from(el, {
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 88%',
                        toggleActions: 'play none none reverse',
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                });
            });

            // --- CTA section ---
            gsap.from('#cta-section', {
                scrollTrigger: {
                    trigger: '#cta-section',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse',
                },
                scale: 0.95,
                opacity: 0,
                duration: 0.8,
                ease: 'back.out(1.5)',
            });
        },
        { scope: mainRef },
    );

    return (
        <>
            <Head title="Scale — Agencia de Marketing Digital">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700|space-grotesk:400,500,600,700"
                    rel="stylesheet"
                />
            </Head>

            <div ref={mainRef} className="font-['Space_Grotesk',sans-serif] bg-[#050510] text-white overflow-x-hidden">

                {/* ── NAV ── */}
                <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5">
                    <div className="text-2xl font-bold tracking-tight">
                        <span className="text-white">Scale</span>
                        <span className="text-[#f04040]">.</span>
                    </div>
                    <div className="flex items-center gap-4">
                        {auth.user ? (
                            <Link
                                href={route('dashboard')}
                                className="rounded-full bg-white/10 border border-white/20 px-5 py-2 text-sm font-medium text-white hover:bg-white/20 transition-all"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="text-sm text-white/70 hover:text-white transition-colors"
                                >
                                    Ingresar
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="rounded-full bg-[#f04040] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d03030] transition-all"
                                >
                                    Empezar
                                </Link>
                            </>
                        )}
                    </div>
                </nav>

                {/* ── HERO (PINNED) ── */}
                <div id="hero-pin" className="relative h-screen overflow-hidden">

                    {/* Background gradient */}
                    <div
                        ref={bgRef}
                        className="absolute inset-0"
                        style={{
                            background:
                                'radial-gradient(ellipse at center bottom, #1a1050 0%, #0d0830 50%, #050510 100%)',
                        }}
                    />

                    {/* Stars (hidden initially, revealed during ascent) */}
                    <div ref={starsRef} className="absolute inset-0 opacity-0">
                        <Stars />
                    </div>

                    {/* Ground / horizon glow */}
                    <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#ff6600]/20 to-transparent pointer-events-none" />

                    {/* Hero text */}
                    <div
                        ref={heroTextRef}
                        className="absolute inset-0 flex flex-col items-center justify-start pt-32 px-4 text-center"
                    >
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs text-white/70 mb-6 backdrop-blur-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#f04040] animate-pulse" />
                            Agencia de Marketing Digital — Costa Rica
                        </div>
                        <h1 className="max-w-3xl text-5xl md:text-7xl font-bold leading-tight tracking-tight">
                            Escala tu marca{' '}
                            <span className="text-[#f04040]">hacia</span>{' '}
                            <br className="hidden md:block" />
                            nuevas alturas
                        </h1>
                        <p className="mt-6 max-w-xl text-lg text-white/60 leading-relaxed">
                            Tu aliado estratégico en marketing, SEO, video, diseño y web
                            para posicionar marcas líderes.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                            <a
                                href="#servicios"
                                className="rounded-full bg-[#f04040] px-8 py-3 text-sm font-semibold text-white hover:bg-[#d03030] transition-all shadow-lg shadow-red-500/25"
                            >
                                Ver servicios
                            </a>
                            <a
                                href="mailto:info@scalecr.com"
                                className="rounded-full border border-white/20 bg-white/5 px-8 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-all backdrop-blur-sm"
                            >
                                Contáctanos
                            </a>
                        </div>
                        <p className="mt-8 text-xs text-white/30 animate-bounce">
                            ↓ Scroll para despegar
                        </p>
                    </div>

                    {/* Launchpad */}
                    <div
                        ref={launchpadRef}
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center"
                    >
                        {/* Support arms */}
                        <div className="flex items-end gap-20 mb-0">
                            <div className="w-3 h-24 bg-gradient-to-t from-[#555] to-[#333] rounded-t-sm" />
                            <div className="w-3 h-24 bg-gradient-to-t from-[#555] to-[#333] rounded-t-sm" />
                        </div>
                        {/* Platform */}
                        <div className="w-48 h-5 bg-gradient-to-b from-[#666] to-[#444] rounded-sm shadow-lg" />
                        {/* Base */}
                        <div className="w-64 h-3 bg-gradient-to-b from-[#444] to-[#333]" />
                    </div>

                    {/* Smoke cloud */}
                    <div
                        ref={smokeRef}
                        className="absolute pointer-events-none opacity-0"
                        style={{ bottom: '60px', left: '50%', transform: 'translateX(-50%)' }}
                    >
                        {[0, 1, 2, 3, 4].map((i) => (
                            <div
                                key={i}
                                className="absolute rounded-full bg-white/10 blur-2xl"
                                style={{
                                    width: `${80 + i * 30}px`,
                                    height: `${60 + i * 20}px`,
                                    left: `${-40 + (i - 2) * 25}px`,
                                    top: `${i * 8}px`,
                                    opacity: 0.6 - i * 0.1,
                                }}
                            />
                        ))}
                    </div>

                    {/* Rocket */}
                    <div
                        ref={rocketRef}
                        className="absolute left-1/2 -translate-x-1/2"
                        style={{ bottom: '88px' }}
                    >
                        <RocketSVG className="w-24 md:w-32 drop-shadow-2xl" />
                    </div>
                </div>

                {/* ── STATS ── */}
                <section className="py-24 px-8">
                    <div className="mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-8">
                        {STATS.map((s) => (
                            <div key={s.label} className="stat-item text-center">
                                <div className="text-4xl md:text-5xl font-bold text-[#f04040]">{s.value}</div>
                                <div className="mt-2 text-sm text-white/50">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── SERVICES ── */}
                <section id="servicios" className="py-24 px-8">
                    <div className="mx-auto max-w-6xl">
                        <div className="reveal-heading text-center mb-16">
                            <p className="text-[#f04040] text-sm font-semibold uppercase tracking-widest mb-3">Lo que hacemos</p>
                            <h2 className="text-4xl md:text-5xl font-bold">Servicios que <span className="text-[#f04040]">impulsan</span> tu negocio</h2>
                            <p className="mt-4 text-white/50 max-w-xl mx-auto">
                                Estrategias integrales para escalar pymes y grandes empresas en el mercado digital.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {SERVICES.map((s) => (
                                <div
                                    key={s.title}
                                    className="service-card group rounded-2xl border border-white/10 bg-white/5 p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                                >
                                    <div className="text-3xl mb-4">{s.icon}</div>
                                    <h3 className="text-lg font-semibold mb-2 group-hover:text-[#f04040] transition-colors">{s.title}</h3>
                                    <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── WHY SCALE ── */}
                <section className="py-24 px-8">
                    <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <p className="reveal-heading text-[#f04040] text-sm font-semibold uppercase tracking-widest mb-3">Por qué Scale</p>
                            <h2 className="reveal-heading text-4xl md:text-5xl font-bold leading-tight">
                                No solo gestionamos,<br />
                                <span className="text-[#f04040]">escalamos</span>
                            </h2>
                            <p className="mt-6 text-white/50 leading-relaxed">
                                Somos tu aliado estratégico, no solo tu agencia. Nos integramos a tu equipo, entendemos tu negocio y diseñamos estrategias que generan resultados medibles y crecimiento sostenible.
                            </p>
                            <ul className="mt-8 space-y-3">
                                {[
                                    'Estrategias personalizadas para cada cliente',
                                    'Reportes de resultados transparentes',
                                    'Equipo especializado por área',
                                    'Enfoque en ROI, no solo en métricas vanidosas',
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-3 text-white/70 text-sm">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#f04040] flex-shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: 'Estrategia', color: '#f04040' },
                                { label: 'Ejecución', color: '#4080ff' },
                                { label: 'Análisis', color: '#40c080' },
                                { label: 'Escalamiento', color: '#ff8800' },
                            ].map((item) => (
                                <div
                                    key={item.label}
                                    className="reveal-heading rounded-2xl border border-white/10 bg-white/5 p-8 flex flex-col items-center justify-center text-center aspect-square"
                                    style={{ borderColor: `${item.color}30` }}
                                >
                                    <div
                                        className="h-12 w-12 rounded-full mb-3 flex items-center justify-center"
                                        style={{ background: `${item.color}20` }}
                                    >
                                        <div className="h-4 w-4 rounded-full" style={{ background: item.color }} />
                                    </div>
                                    <span className="text-sm font-semibold">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── CTA ── */}
                <section id="cta-section" className="py-24 px-8">
                    <div className="mx-auto max-w-3xl text-center rounded-3xl border border-white/10 bg-white/5 p-16 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#f04040]/10 to-transparent pointer-events-none" />
                        <p className="text-[#f04040] text-sm font-semibold uppercase tracking-widest mb-4">¿Listo para despegar?</p>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Posicionemos tu marca<br />como líder del mercado
                        </h2>
                        <p className="text-white/50 mb-8 max-w-md mx-auto">
                            Contáctanos hoy y recibe una consultoría estratégica gratuita para tu negocio.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <a
                                href="mailto:info@scalecr.com"
                                className="rounded-full bg-[#f04040] px-10 py-4 text-sm font-semibold text-white hover:bg-[#d03030] transition-all shadow-lg shadow-red-500/30"
                            >
                                Agendar consultoría gratuita
                            </a>
                            <a
                                href="tel:+50671000722"
                                className="rounded-full border border-white/20 bg-white/5 px-10 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-all"
                            >
                                506 7100-0722
                            </a>
                        </div>
                    </div>
                </section>

                {/* ── FOOTER ── */}
                <footer className="border-t border-white/10 px-8 py-12">
                    <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <div className="text-xl font-bold">
                                Scale<span className="text-[#f04040]">.</span>
                            </div>
                            <p className="text-white/30 text-xs mt-1">Agencia de Marketing Digital · Costa Rica</p>
                        </div>
                        <div className="flex gap-8 text-sm text-white/40">
                            <a href="#servicios" className="hover:text-white transition-colors">Servicios</a>
                            <a href="mailto:info@scalecr.com" className="hover:text-white transition-colors">Contacto</a>
                            <a href="https://instagram.com/scalecr" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
                        </div>
                        <p className="text-white/20 text-xs">© {new Date().getFullYear()} Scale Studio LLC</p>
                    </div>
                </footer>
            </div>
        </>
    );
}
