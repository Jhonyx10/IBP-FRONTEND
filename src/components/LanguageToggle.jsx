import useLanguage from "../store/useLanguage";

const LanguageToggle = ({ className = "" }) => {
    const { lang, setLang } = useLanguage();
    return (
        <div
            role="group"
            aria-label="Language"
            className={`inline-flex rounded-full border border-[#A9C46C] overflow-hidden text-xs font-medium ${className}`}
        >
            {[
                ["en", "EN"],
                ["tl", "TL"],
            ].map(([code, label]) => (
                <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={`px-3 py-1 transition-colors ${
                        lang === code
                            ? "bg-[#5D8736] text-white"
                            : "text-[#5D8736] hover:bg-[#A9C46C]/20"
                    }`}
                >
                    {label}
                </button>
            ))}
        </div>
    );
};

export default LanguageToggle;
