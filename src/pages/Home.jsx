// Home page

// Home.jsx
import { useTranslation } from "react-i18next";
import homebanner from "../assets/images/homebanner.jpg"; 

export default function Home() {
    const { t } = useTranslation();
    const today = new Intl.DateTimeFormat(undefined, { dateStyle: "full" }).format(new Date());

    const features = [
        {
            title: t("feature1_title", "Multi-language Support"),
            desc: t("feature1_desc", "Easily switch languages including RTL languages like Arabic."),
            icon: "🌐",
        },
        {
            title: t("feature2_title", "Responsive Design"),
            desc: t("feature2_desc", "Works beautifully on all devices with Bootstrap."),
            icon: "📱",
        },
        {
            title: t("feature3_title", "Easy Integration"),
            desc: t("feature3_desc", "Simple to integrate i18n and React components."),
            icon: "⚡",
        },
    ];

    return (
        <div>

            {/* ===== Banner Section ===== */}
            <section
                className="d-flex align-items-center justify-content-center text-white text-center"
                style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${homebanner})`,
                    height: "65vh",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div>
                    <h1 className="display-4 fw-bold text-warning">{t("welcome")}</h1>
                    <p className="lead">{t("description")}</p>
                    <button className="btn btn-primary btn-lg">{t("get_started", "Get Started")}</button>
                </div>
            </section>

            {/* ===== Features Section ===== */}
            <section className="container py-5">
                <h2 className="text-center mb-4">{t("our_features", "Our Features")}</h2>
                <div className="row">
                    {features.map((feature, index) => (
                        <div className="col-md-4 mb-3" key={index}>
                            <div className="card h-100 text-center p-3 shadow-sm">
                                <div className="display-4">{feature.icon}</div>
                                <h5 className="card-title mt-3">{feature.title}</h5>
                                <p className="card-text">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ===== About / Info Section ===== */}
            <section className="bg-light py-5">
                <div className="container text-center">
                    <h2>{t("about_us", "About Us")}</h2>
                    <p className="lead">{t("about_text", "We provide an example of a multi-language React website with full RTL support.")}</p>
                    <p>{t("date_today", { date: today })}</p>
                </div>
            </section>

            {/* ===== CTA Section ===== */}
            <section className="container py-5 text-center">
                <h3>{t("cta_title", "Ready to Start?")}</h3>
                <p>{t("cta_desc", "Join us today and experience seamless multi-language support.")}</p>
                <button className="btn btn-success btn-lg">{t("signup", "Sign Up")}</button>
            </section>

        </div>
    );
}
