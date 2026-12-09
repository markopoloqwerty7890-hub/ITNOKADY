import { useState } from "react";
import { submitApplication } from "../api/applications";
const INITIAL_STATE = { name: "", phone: "", course: "" };
export function useContactForm() {
    const [values, setValues] = useState(INITIAL_STATE);
    const [status, setStatus] = useState("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const updateField = (field, value) => {
        setValues((prev) => ({ ...prev, [field]: value }));
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!values.name.trim() || !values.phone.trim())
            return;
        setErrorMessage("");
        setStatus("submitting");
        try {
            await submitApplication(values);
            setStatus("success");
            setValues(INITIAL_STATE);
        }
        catch (error) {
            setStatus("error");
            setErrorMessage(error instanceof Error ? error.message : "Не удалось отправить заявку. Попробуйте еще раз.");
        }
    };
    return { values, updateField, handleSubmit, status, errorMessage };
}
