import { useState } from "react";
import { submitApplication } from "../api/applications";
import { formatTurkmenPhone, getTurkmenPhoneError } from "../lib/turkmen-phone";
const INITIAL_STATE = { name: "", phone: "", course: "" };
export function useContactForm(initialValues = INITIAL_STATE) {
    const [values, setValues] = useState(() => ({ ...INITIAL_STATE, ...initialValues }));
    const [status, setStatus] = useState("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const [phoneError, setPhoneError] = useState("");
    const updateField = (field, value) => {
        if (field !== "phone") {
            setValues((prev) => ({ ...prev, [field]: value }));
            return;
        }
        setValues((prev) => {
            const nextPhone = formatTurkmenPhone(value, prev.phone);
            setPhoneError(getTurkmenPhoneError(nextPhone, false));
            return { ...prev, phone: nextPhone };
        });
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        const nextPhoneError = getTurkmenPhoneError(values.phone);
        if (!values.name.trim() || nextPhoneError) {
            setPhoneError(nextPhoneError);
            return;
        }
        setPhoneError("");
        setErrorMessage("");
        setStatus("submitting");
        try {
            await submitApplication(values);
            setStatus("success");
            setValues((prev) => Object.fromEntries(Object.keys(prev).map((field) => [field, ""])));
        }
        catch (error) {
            setStatus("error");
            setErrorMessage(error instanceof Error ? error.message : "Не удалось отправить заявку. Попробуйте еще раз.");
        }
    };
    return { values, updateField, handleSubmit, status, errorMessage, phoneError };
}
