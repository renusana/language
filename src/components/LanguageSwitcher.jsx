// Language Switcher page

import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
    const { i18n } = useTranslation();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
    };

    return (
        <select
            className="form-select w-auto bg-warning"
            value={i18n.language}
            onChange={(e) => changeLanguage(e.target.value)}
        >
            <option value="en">English</option>
            <option value="ar">عربي</option>
        </select>
    );
}
