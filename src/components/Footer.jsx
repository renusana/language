// Footer.jsx
import { useTranslation } from "react-i18next";
import brandlogo from "../assets/images/brandlogo.jpg";
import { Link } from "react-router-dom";

export default function Footer() {
    const { t } = useTranslation();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-dark text-white pt-5 pb-3">
            <div className="container">
                {/* Top Section: Logo and Columns */}
                <div className="row align-items-start">
                    {/* Logo & Brand */}
                    <div className="col-md-4 mb-4 text-center text-md-start">
                        <img
                            src={brandlogo}
                            alt="Brand Logo"
                            style={{ height: "50px", borderRadius: "50%" }}
                        />
                        <h5 className="mt-2">{t("Multilanguage")}</h5>
                        <p className="small">{t("footer_desc", "Building a multi-language website example with React")}</p>
                    </div>

                    {/* Column 1 */}
                    <div className="col-md-4 mb-4">
                        <h5>{t("quick_links", "Quick Links")}</h5>
                        <ul className="list-unstyled">
                            <li><Link className="text-white text-decoration-none" to="/about">{t("about")}</Link></li>
                            <li><Link className="text-white text-decoration-none" to="/service">{t("service")}</Link></li>
                            <li><Link className="text-white text-decoration-none" to="/faq">{t("faq")}</Link></li>
                        </ul>
                    </div>

                    {/* Column 2 */}
                    <div className="col-md-4 mb-4">
                        <h5>{t("support_links", "Support")}</h5>
                        <ul className="list-unstyled">
                            <li><Link className="text-white text-decoration-none" to="/support">{t("support")}</Link></li>
                            <li><Link className="text-white text-decoration-none" to="/login">{t("login")}</Link></li>
                            <li><Link className="text-white text-decoration-none" to="/signup">{t("signup")}</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section: Copyright */}
                <div className="text-center pt-3 border-top border-secondary mt-3">
                    <small>© {currentYear} {t("Multilanguage")}. {t("all_rights_reserved", "All rights reserved.")}</small>
                </div>
            </div>
        </footer>
    );
}
