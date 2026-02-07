import { useTranslation } from "react-i18next";
import { useState } from "react";

export default function Login() {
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

        setValidated(true);
        setSuccess(true);
        form.reset();
    };

    return (
        <div className="py-5" style={{ background: "linear-gradient(135deg, #667eea, #764ba2)" }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-4">

                        <div className="card shadow-lg p-4">
                            <h2 className="mb-4 text-center">{t("login")}</h2>

                            {/* ✅ Success Alert */}
                            {success && (
                                <div className="alert alert-success alert-dismissible fade show" role="alert">
                                    <i className="bi bi-check-circle me-2"></i>
                                    {t("login_success", "Login successful!")}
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

                                <button type="submit" className="btn btn-primary w-100">
                                    <i className="bi bi-box-arrow-in-right me-2"></i>
                                    {t("login")}
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
