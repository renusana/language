// about page

import { useTranslation } from "react-i18next";
import aboutimg from "../assets/images/aboutimg.webp";
import user1 from "../assets/images/user1.jpg";
import user3 from "../assets/images/user3.jpg";
import user2 from "../assets/images/user2.jpg";

export default function About() {
    const { t } = useTranslation();

    return (
        <div className="container py-5">
            {/* ===== About Intro ===== */}
            <h2 className="mb-4 text-center">{t("about")}</h2>
            <div className="row align-items-center mb-5">
                <div className="col-md-6">
                    <p>{t("about_text1", "We are a company committed to delivering the best services to our clients. Our mission is to provide quality solutions and exceed expectations.")}</p>
                    <p>{t("about_text2", "Founded in 2026, we have consistently focused on innovation, customer satisfaction, and building lasting relationships with our clients worldwide.")}</p>
                    <p>{t("about_text3", "Our team combines expertise, creativity, and dedication to ensure every project achieves its maximum potential.")}</p>
                </div>
                <div className="col-md-6 text-center">
                    <img
                        src={aboutimg}
                        alt="About Us"
                        className="img-fluid rounded shadow-sm"
                    />
                </div>
            </div>

            {/* ===== Vision / Mission / Values ===== */}
            <section className="py-5 bg-light">
                <h3 className="text-center mb-4">{t("our_mission_vision", "Our Mission & Vision")}</h3>
                <div className="row text-center">
                    <div className="col-md-4 mb-3">
                        <div className="card h-100 p-3 shadow-sm bg-info-subtle">
                            <h5>{t("mission", "Mission")}</h5>
                            <p>{t("mission_text", "To deliver high-quality solutions that empower businesses and individuals.")}</p>
                        </div>
                    </div>
                    <div className="col-md-4 mb-3">
                        <div className="card h-100 p-3 shadow-sm bg-info-subtle">
                            <h5>{t("vision", "Vision")}</h5>
                            <p>{t("vision_text", "To be a global leader in providing innovative multi-language web solutions.")}</p>
                        </div>
                    </div>
                    <div className="col-md-4 mb-3">
                        <div className="card h-100 p-3 shadow-sm bg-info-subtle">
                            <h5>{t("values", "Values")}</h5>
                            <p>{t("values_text", "Integrity, Innovation, Collaboration, and Customer Satisfaction are our core values.")}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== Team Section ===== */}
            <section className="py-5">
                <h3 className="text-center mb-4">{t("our_team", "Meet Our Team")}</h3>
                <div className="row text-center">
                    <div className="col-md-4 mb-3">
                        <img src={user1} alt="Team Member" className="rounded-circle mb-2" style={{ height: "150px" }} />
                        <h5>{t("team1_name", "John Doe")}</h5>
                        <p className="text-muted">{t("team1_role", "CEO")}</p>
                    </div>
                    <div className="col-md-4 mb-3">
                        <img src={user3} alt="Team Member" className="rounded-circle mb-2" style={{ height: "150px" }} />
                        <h5>{t("team2_name", "Jane Smith")}</h5>
                        <p className="text-muted">{t("team2_role", "CTO")}</p>
                    </div>
                    <div className="col-md-4 mb-3">
                        <img src={user2} alt="Team Member" className="rounded-circle mb-2" style={{ height: "150px" }} />
                        <h5>{t("team3_name", "Michael Lee")}</h5>
                        <p className="text-muted">{t("team3_role", "Lead Designer")}</p>
                    </div>
                </div>
            </section>

            {/* ===== CTA Section ===== */}
            <section className="text-center py-5 bg-primary text-white rounded">
                <h4>{t("about_cta_title", "Join Us Today!")}</h4>
                <p>{t("about_cta_text", "Become part of our journey and experience our exceptional services.")}</p>
                <button className="btn btn-light btn-lg">{t("signup", "Sign Up")}</button>
            </section>
        </div>
    );
}
