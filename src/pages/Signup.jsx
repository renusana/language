import { useTranslation } from "react-i18next";
import { useState } from "react";

export default function Signup() {
    const { t } = useTranslation();
    const [validated, setValidated] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.currentTarget;

        if (!form.checkValidity()) {
            e.stopPropagation();
            setValidated(true);
            setSuccess(false);
            return;
        }

        // form is valid
        setValidated(true);
        setSuccess(true);
        form.reset();
    };

    return (
        <div className="py-5" style={{ background: "linear-gradient(135deg, #43cea2, #185a9d)" }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-4">

                        <div className="card shadow-lg p-4">
                            <h2 className="mb-4 text-center">{t("signup")}</h2>

                            {/* ✅ Success Alert */}
                            {success && (
                                <div className="alert alert-success alert-dismissible fade show" role="alert">
                                    <i className="bi bi-check-circle me-2"></i>
                                    {t("signup_success", "Account created successfully!")}
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setSuccess(false)}
                                    ></button>
                                </div>
                            )}

                            <form
                                noValidate
                                className={`needs-validation ${validated ? "was-validated" : ""}`}
                                onSubmit={handleSubmit}
                            >
                                {/* Name */}
                                <div className="mb-3">
                                    <label className="form-label">{t("name")}</label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="bi bi-person"></i>
                                        </span>
                                        <input type="text" className="form-control" required />
                                        <div className="invalid-feedback">
                                            {t("name_error", "Please enter your name")}
                                        </div>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="mb-3">
                                    <label className="form-label">{t("email")}</label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="bi bi-envelope"></i>
                                        </span>
                                        <input type="email" className="form-control" required />
                                        <div className="invalid-feedback">
                                            {t("email_error", "Please enter a valid email")}
                                        </div>
                                    </div>
                                </div>

                                {/* Password */}
                                <div className="mb-4">
                                    <label className="form-label">{t("password")}</label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="bi bi-lock"></i>
                                        </span>
                                        <input type="password" className="form-control" minLength={6} required />
                                        <div className="invalid-feedback">
                                            {t("password_error", "Password must be at least 6 characters")}
                                        </div>
                                    </div>
                                </div>

                                <button type="submit" className="btn btn-success w-100">
                                    <i className="bi bi-person-plus me-2"></i>
                                    {t("signup")}
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
