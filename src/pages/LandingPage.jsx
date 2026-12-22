import Barangay from "../assets/img/Barangay.png";
import Tanod from "../assets/img/bpat.png";
import OCC from "../assets/img/OCC.jpg";

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useT } from "../store/useLanguage";
import LanguageToggle from "../components/LanguageToggle";

const LOGIN_PATH = "/login"; // change to your login route
const APP_DOWNLOAD_URL = "/downloads/humingi-ng-tulong.apk"; // put the APK in public/downloads/ or use a hosted link

const LandingPage = () => {
    const t = useT();
    return (
        <div className="min-h-screen bg-[#FBFBFB] dark:bg-gray-900 font-poppins text-[#2f3a2a] dark:text-white">
            {/* Nav */}
            <header className="sticky top-0 z-30 bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b border-[#A9C46C]/40">
                <div className="max-w-6xl mx-auto flex items-center justify-between px-5 py-3">
                    <div className="flex items-center gap-3">
                        <img
                            src={Barangay}
                            alt="Barangay Igpit Logo"
                            className="w-10 h-auto"
                        />
                        <span className="font-semibold text-[#5D8736]">
                            Barangay Igpit
                        </span>
                    </div>
                    <nav className="hidden md:flex items-center gap-8 text-sm text-[#5B5B5B] dark:text-gray-300">
                        <a href="#features" className="hover:text-[#5D8736]">
                            {t.nav.features}
                        </a>
                        <a href="#how" className="hover:text-[#5D8736]">
                            {t.nav.how}
                        </a>
                    </nav>
                    <div className="flex items-center gap-3">
                        <LanguageToggle />
                        <Link
                            to={LOGIN_PATH}
                            className="px-5 py-2 rounded-full text-white text-sm font-medium shadow"
                            style={{
                                background:
                                    "linear-gradient(173deg, #A9C46C 11.66%, #5D8736 128.43%)",
                            }}
                        >
                            {t.nav.login}
                        </Link>
                    </div>
                </div>
            </header>

            {/* Hero */}
            <section className="relative overflow-hidden">
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(146deg, rgba(222,238,184,0) 36.62%, #A9C46C 95.26%)",
                    }}
                />
                <div
                    className="absolute w-[600px] h-[600px] rounded-full -left-[300px] -top-[320px]"
                    style={{
                        background:
                            "linear-gradient(140deg, #5D8736 39.17%, #A9C46C 73.03%)",
                    }}
                />
                <div className="relative max-w-6xl mx-auto px-5 py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ y: 24, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                            type: "spring",
                            stiffness: 120,
                            damping: 20,
                        }}
                    >
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#2f4a1c] dark:text-white">
                            {t.hero.title}
                        </h1>
                        <p className="mt-5 text-lg font-light text-[#5B5B5B] dark:text-gray-300 max-w-md">
                            {t.hero.text}
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                to={LOGIN_PATH}
                                className="inline-flex items-center gap-2 px-7 py-3 rounded-[22px] text-lg border border-[#5D8736] text-[#5D8736] hover:bg-[#5D8736]/10"
                            >
                                {t.hero.adminLogin}
                            </Link>
                            <a
                                href={APP_DOWNLOAD_URL}
                                download
                                className="inline-flex items-center gap-2 px-7 py-3 rounded-[22px] text-white text-lg shadow-lg hover:opacity-90 transition-opacity"
                                style={{
                                    background:
                                        "linear-gradient(173deg, #A9C46C 11.66%, #5D8736 128.43%)",
                                }}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-5 h-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M12 3v12" />
                                    <path d="M7 11l5 5 5-5" />
                                    <path d="M5 21h14" />
                                </svg>
                                {t.hero.downloadBtn}
                            </a>
                        </div>
                    </motion.div>

                    {/* Memorable moment: live response card over the tanod photo */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="relative"
                    >
                        <div className="relative overflow-hidden rounded-[54px]">
                            <img
                                src={Tanod}
                                alt={t.hero.photoAlt}
                                className="w-full h-[420px] md:h-[500px] object-cover"
                            />
                            <div
                                className="absolute inset-0"
                                style={{ background: "rgba(169,196,108,0.30)" }}
                            />
                        </div>
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                                delay: 1,
                                type: "spring",
                                stiffness: 150,
                                damping: 18,
                            }}
                            className="absolute -bottom-6 left-4 right-4 md:left-auto md:-left-10 md:right-auto md:w-72 bg-slate-900 text-white rounded-2xl p-4 shadow-2xl"
                        >
                            <div className="flex items-center gap-3">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A9C46C] opacity-75" />
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#A9C46C]" />
                                </span>
                                <p className="text-sm font-medium">
                                    {t.hero.cardTitle}
                                </p>
                            </div>
                            <p className="mt-2 text-xs text-gray-300">
                                {t.hero.cardText}
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="max-w-6xl mx-auto px-5 py-20">
                <h2 className="text-3xl md:text-4xl font-bold text-[#5D8736] max-w-xl">
                    {t.featuresTitle}
                </h2>
                <div className="mt-10 grid md:grid-cols-2 gap-x-12 gap-y-8">
                    {t.features.map(([title, text]) => (
                        <div
                            key={title}
                            className="border-l-4 border-[#A9C46C] pl-5"
                        >
                            <h3 className="text-xl font-semibold">{title}</h3>
                            <p className="mt-2 font-light text-[#5B5B5B] dark:text-gray-300">
                                {text}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* How it works */}
            <section id="how" className="bg-slate-900 text-white">
                <div className="max-w-6xl mx-auto px-5 py-20">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        {t.stepsTitle}
                    </h2>
                    <ol className="mt-10 grid md:grid-cols-3 gap-8">
                        {t.steps.map(([title, text], i) => (
                            <li key={title}>
                                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A9C46C] text-slate-900 font-bold">
                                    {i + 1}
                                </span>
                                <h3 className="mt-4 text-xl font-semibold">
                                    {title}
                                </h3>
                                <p className="mt-2 font-light text-gray-300">
                                    {text}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* CTA */}
            <section className="max-w-4xl mx-auto px-5 py-20 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-[#5D8736]">
                    {t.cta.title}
                </h2>
                <p className="mt-4 font-light text-[#5B5B5B] dark:text-gray-300">
                    {t.cta.text}
                </p>
            </section>

            {/* Footer */}
            <footer className="border-t border-[#A9C46C]/40 py-6">
                <div className="flex items-center justify-center">
                    <img
                        src={OCC}
                        alt="OCC Logo"
                        className="w-6 h-6 rounded-xl mr-1"
                    />
                    <p className="text-[12px] text-black/50 dark:text-white">
                        | ©OCC IT Students 2025
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
