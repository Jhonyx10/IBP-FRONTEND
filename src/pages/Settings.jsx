import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
    IoMoonOutline,
    IoSunnyOutline,
    IoLogOutOutline,
} from "react-icons/io5";
import Avatar from "../assets/img/Avatar.jpg";
import useAppState from "../store/useAppState";

const CARD =
    "rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900";

const Row = ({ title, text, children }) => (
    <div className="flex items-center justify-between gap-4 py-3">
        <div className="min-w-0">
            <p className="text-sm font-medium text-gray-900 dark:text-white">
                {title}
            </p>
            {text && (
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                    {text}
                </p>
            )}
        </div>
        {children}
    </div>
);

const Settings = () => {
    const navigate = useNavigate();
    const { user, darkMode, toggleDarkMode, setLogin, setToken } =
        useAppState();

    // If you already have a logout function (e.g. one that calls the API),
    // use it here instead.
    const handleLogout = async () => {
        await setToken(null);
        setLogin(false);
        navigate("/login");
    };

    return (
        <div className="mx-auto max-w-2xl p-4 sm:p-6">
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-5"
            >
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                        Settings
                    </h1>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Manage your account and how the dashboard looks.
                    </p>
                </div>

                {/* Account */}
                <section className={CARD} aria-labelledby="account-heading">
                    <h2
                        id="account-heading"
                        className="mb-3 font-semibold text-gray-900 dark:text-white"
                    >
                        Account
                    </h2>
                    <div className="flex items-center gap-4">
                        <img
                            src={Avatar}
                            alt=""
                            className="size-16 rounded-full border-2 border-gray-300 object-cover dark:border-gray-700"
                        />
                        <div className="min-w-0">
                            <p className="truncate text-lg font-semibold text-gray-900 dark:text-white">
                                {user?.name}
                            </p>
                            <p className="text-sm capitalize text-gray-500 dark:text-gray-400">
                                {user?.role}
                            </p>
                            {user?.email && (
                                <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                                    {user.email}
                                </p>
                            )}
                        </div>
                    </div>
                </section>

                {/* Appearance */}
                <section className={CARD} aria-labelledby="appearance-heading">
                    <h2
                        id="appearance-heading"
                        className="font-semibold text-gray-900 dark:text-white"
                    >
                        Appearance
                    </h2>
                    <Row
                        title="Dark mode"
                        text="Use a darker theme across the dashboard."
                    >
                        <button
                            type="button"
                            role="switch"
                            aria-checked={Boolean(darkMode)}
                            aria-label="Dark mode"
                            onClick={toggleDarkMode}
                            className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400 ${
                                darkMode
                                    ? "bg-green-600"
                                    : "bg-gray-300 dark:bg-gray-700"
                            }`}
                        >
                            <span
                                className={`flex size-5 items-center justify-center rounded-full bg-white text-gray-700 shadow transition-transform ${
                                    darkMode ? "translate-x-6" : "translate-x-1"
                                }`}
                            >
                                {darkMode ? (
                                    <IoMoonOutline
                                        size={12}
                                        aria-hidden="true"
                                    />
                                ) : (
                                    <IoSunnyOutline
                                        size={12}
                                        aria-hidden="true"
                                    />
                                )}
                            </span>
                        </button>
                    </Row>
                </section>

                {/* Session */}
                <section className={CARD} aria-labelledby="session-heading">
                    <h2
                        id="session-heading"
                        className="font-semibold text-gray-900 dark:text-white"
                    >
                        Session
                    </h2>
                    <Row
                        title="Log out"
                        text="Sign out of the admin dashboard on this device."
                    >
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
                        >
                            <IoLogOutOutline size={18} aria-hidden="true" />
                            Log out
                        </button>
                    </Row>
                </section>
            </motion.div>
        </div>
    );
};

export default Settings;
