// service page

// Service.jsx
import { useTranslation } from "react-i18next";
import servicebanner from "../assets/images/servicebanner.avif";

export default function Service() {
    const { t } = useTranslation();

    const services = [
        {
            icon: <i className="bi bi-laptop" style={{ fontSize: "2.5rem", color: "#0d6efd" }}></i>,
            title: t("service1", "Web Development"),
            desc: t("service1_desc", "We build responsive and modern websites for your business."),
        },
        {
            icon: <i className="bi bi-phone" style={{ fontSize: "2.5rem", color: "#0d6efd" }}></i>,
            title: t("service2", "Mobile App Development"),
            desc: t("service2_desc", "Native and cross-platform mobile apps tailored to your needs."),
        },
        {
            icon: <i className="bi bi-pencil-square" style={{ fontSize: "2.5rem", color: "#0d6efd" }}></i>,
            title: t("service3", "UI/UX Design"),
            desc: t("service3_desc", "Intuitive and beautiful interfaces for better user experience."),
        },
    ];

    const features = [
        { title: t("feature1", "Fast Delivery"), desc: t("feature1_desc", "We ensure timely delivery for all projects."), icon: <i className="bi bi-speedometer2" style={{ fontSize: "2rem", color: "#ffc107" }}></i> },
        { title: t("feature2", "24/7 Support"), desc: t("feature2_desc", "Our support team is always available."), icon: <i className="bi bi-headset" style={{ fontSize: "2rem", color: "#ffc107" }}></i> },
        { title: t("feature3", "High Quality"), desc: t("feature3_desc", "We maintain top quality standards for all services."), icon: <i className="bi bi-award" style={{ fontSize: "2rem", color: "#ffc107" }}></i> },
    ];

    return (
        <div>

            {/* ===== Banner Section ===== */}
            <section
                className="d-flex align-items-center justify-content-center text-white text-center"
                style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${servicebanner})`,
                    height: "60vh",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div>
                    <h1 className="display-4 fw-bold">{t("service")}</h1>
                    <p className="lead fw-semibold">{t("service_banner_desc", "Explore our professional services to boost your business.")}</p>
                </div>
            </section>

            {/* ===== Services Section ===== */}
            <section className="container py-5">
                <h2 className="text-center mb-4">{t("our_services", "Our Services")}</h2>
                <div className="row">
                    {services.map((service, index) => (
                        <div className="col-md-4 mb-4" key={index}>
                            <div className="card h-100 text-center p-3 shadow-sm">
                                <div className="mb-3">{service.icon}</div>
                                <h5 className="card-title">{service.title}</h5>
                                <p className="card-text">{service.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ===== Features Section ===== */}
            <section className="bg-light py-5">
                <div className="container">
                    <h2 className="text-center mb-4">{t("service_features", "Service Features")}</h2>
                    <div className="row text-center">
                        {features.map((feature, index) => (
                            <div className="col-md-4 mb-3" key={index}>
                                <div className="card h-100 p-3 shadow-sm">
                                    <div className="mb-2">{feature.icon}</div>
                                    <h5 className="mt-3">{feature.title}</h5>
                                    <p>{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CTA Section ===== */}
            <section className="text-center py-5 bg-primary text-white rounded">
                <h4>{t("service_cta_title", "Ready to Work With Us?")}</h4>
                <p>{t("service_cta_text", "Contact us today and get a free consultation.")}</p>
                <button className="btn btn-light btn-lg">{t("contact_us", "Contact Us")}</button>
            </section>

        </div>
    );
}

