// Navbar.jsx
import { Link, useLocation } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";
import brandlogo from "../assets/images/brandlogo.jpg";

export default function Navbar() {
    const { t } = useTranslation();
    const location = useLocation(); // To detect active link

    const navLinks = [
        { path: "/", label: t("home") },
        { path: "/about", label: t("about") },
        { path: "/service", label: t("service") },
        { path: "/faq", label: t("faq") },
        { path: "/support", label: t("support") },
        { path: "/login", label: t("login") },
        { path: "/signup", label: t("signup") },
    ];

    return (
        <nav
            className="navbar navbar-expand-lg px-4"
            style={{
                background: "linear-gradient(90deg, #5a2275, #9577dd)", // Custom gradient
            }}
        >
            {/* Logo */}
            <Link className="navbar-brand d-flex align-items-center fst-italic text-white" to="/">
                <img
                    src={brandlogo}
                    alt="Logo"
                    style={{ height: "40px", marginRight: "10px", borderRadius: "50%" }}
                />
                {t("Multilanguage")}
            </Link>

            {/* Toggler for mobile */}
            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            {/* Nav Links */}
            <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
                <ul className="navbar-nav mb-2 mb-lg-0">
                    {navLinks.map((link) => (
                        <li className="nav-item mx-2" key={link.path}>
                            <Link
                                to={link.path}
                                className={`nav-link text-white ${location.pathname === link.path ? "active-link" : ""}`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Language Switcher */}
            <div className="ms-auto">
                <LanguageSwitcher />
            </div>

            {/* Custom CSS */}
            <style jsx="true">{`
                .nav-link {
                    position: relative;
                    color: #fff;
                    transition: color 0.3s;
                }
                .nav-link:hover {
                    color: #FFD700; /* Golden hover color */
                }
                .active-link {
                    color: #FFD700; /* Active link color */
                    font-size: 18px;
                }
                .active-link::after {
                    content: "";
                    position: absolute;
                    width: 100%;
                    height: 2px;
                    background-color: #FFD700; /* Underline color */
                    bottom: 0;
                    left: 0;
                }
            `}</style>
        </nav>
    );
}
