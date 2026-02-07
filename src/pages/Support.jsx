// support page

import { useTranslation } from "react-i18next";
import supportimg from "../assets/images/supportimg.jpeg";
import { useState } from "react";

export default function Support() {
    const { t } = useTranslation();

    const [validated, setValidated] = useState(false);

    const handleSubmit = (e) => {
        const form = e.currentTarget;
        if (!form.checkValidity()) {
            e.preventDefault();
            e.stopPropagation();
        }
        setValidated(true);
    };

    return (
        <div className="container py-5">
            <h2 className="mb-4 text-center">{t("support")}</h2>
            <p className="text-center mb-5">
                {t("support_text", "If you have any issues, please contact our support team.")}
            </p>

            <div className="row align-items-center rounded-4 shadow-sm">

                {/* ===== Left Image ===== */}
                <div className="col-md-6 mb-4 mb-md-0 text-center">
                    <img
                        src={supportimg}
                        alt="Support"
                        className="img-fluid rounded"
                        style={{ maxHeight: "400px" }}
                    />
                </div>

                {/* ===== Right Form ===== */}
                <div className="col-md-6">
                    <form
                        noValidate
                        className={`needs-validation ${validated ? "was-validated" : ""}`}
                        onSubmit={handleSubmit}
                    >

                        {/* Name */}
                        <div className="mb-3">
                            <label className="form-label">{t("name", "Name")}</label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-person"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder={t("enter_name", "Enter your name")}
                                    required
                                />
                                <div className="invalid-feedback">
                                    {t("name_error", "Please enter your name")}
                                </div>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="mb-3">
                            <label className="form-label">{t("email", "Email")}</label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-envelope"></i>
                                </span>
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder={t("enter_email", "Enter your email")}
                                    required
                                />
                                <div className="invalid-feedback">
                                    {t("email_error", "Please enter a valid email")}
                                </div>
                            </div>
                        </div>

                        {/* Message */}
                        <div className="mb-3">
                            <label className="form-label">{t("message", "Message")}</label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-chat-dots"></i>
                                </span>
                                <textarea
                                    className="form-control"
                                    rows="4"
                                    placeholder={t("enter_message", "Enter your message")}
                                    required
                                ></textarea>
                                <div className="invalid-feedback">
                                    {t("message_error", "Please enter your message")}
                                </div>
                            </div>
                        </div>

                        {/* Submit */}
                        <button type="submit" className="btn btn-primary w-100">
                            <i className="bi bi-send me-2"></i>
                            {t("submit", "Submit")}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
