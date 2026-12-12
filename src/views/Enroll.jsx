"use client";
import { useState } from "react";
import robotImg from "../assets/Robot.png";
import { getAssetSrc } from "../lib/asset-src";
import { submitApplication } from "../api/applications";
import { formatTurkmenPhone, getTurkmenPhoneError } from "../lib/turkmen-phone";
import { useCourseCart } from "../hooks/useCourseCart";
import { buildEnrollPayload } from "../lib/courseEnrollment";
import CourseCartSummary from "../components/Courses/CourseCartSummary";
import TiltCard from "../components/TiltCard/TiltCard";

export default function Enroll({
  eyebrow = "ЗАПИСАТЬСЯ НА КУРС",
  title = "Оставить заявку",
  subtext = "Мы свяжемся с вами в ближайшее время!",
  buttonText = "Отправить заявку",
  robotImage = robotImg,
  showRobot = true,
  onSubmit, // необязательно: свой обработчик вместо стандартной отправки
}) {
  const { pricing, clear } = useCourseCart();
  const [error, setError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [formData, setFormData] = useState({ name: "", phone: "" });

  const resolvedRobotImage = getAssetSrc(robotImage);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      setFormData((prev) => {
        const nextPhone = formatTurkmenPhone(value, prev.phone);
        setPhoneError(getTurkmenPhoneError(nextPhone, false));
        return { ...prev, phone: nextPhone };
      });
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;
    const nextPhoneError = getTurkmenPhoneError(formData.phone);
    setPhoneError(nextPhoneError);
    if (pricing.count === 0) {
      setError("Сначала выберите хотя бы один курс.");
    }
    if (nextPhoneError || pricing.count === 0) return;
    setError("");

    // имя, телефон + направления, курсы, скидки, суммы (см. src/lib/courseEnrollment.js)
    const payload = buildEnrollPayload(pricing, {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
    });

    setStatus("submitting");
    try {
      // Используем уже существующую отправку заявок (src/api/applications.js)
      if (onSubmit) await onSubmit(payload);
      else await submitApplication(payload);
      setStatus("success");
      setFormData({ name: "", phone: "" });
      clear();
    } catch (submitError) {
      setStatus("error");
      setError(submitError instanceof Error ? submitError.message : "Не удалось отправить заявку. Попробуйте ещё раз.");
    }
  };

  return (
    <div className="w-full font-['Roboto'] min-h-[calc(100vh-140px)] flex flex-col justify-start py-16 sm:py-24 md:py-32">
      <div className="w-full px-6 sm:px-12 md:px-20 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          {eyebrow && (
            <span className="text-[#E31B23] text-sm font-bold uppercase tracking-wider block mb-2">
              {eyebrow}
            </span>
          )}
          {title && (
            <h1 className="text-4xl md:text-5xl font-extrabold text-black">
              {title}
            </h1>
          )}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-16 max-w-5xl mx-auto">
          {showRobot && resolvedRobotImage && (
            <div className="w-full md:w-1/2 flex justify-center">
              <img
                src={resolvedRobotImage}
                alt="Mascot"
                style={{ width: "241px", height: "268px" }}
                className="object-contain"
              />
            </div>
          )}

          <div className="w-full md:w-1/2 max-w-md">
            <TiltCard
              maxTilt={8}
              lift={-3}
              className="rounded-[24px] border border-[#D30B22]/25 bg-white/95 p-6 shadow-[0_15px_30px_rgba(0,0,0,0.08)]"
            >
              <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Ваше имя"
                  value={formData.name}
                  onChange={handleChange}
                  className="h-[65px] w-full rounded-[5px] border border-[rgba(117,117,117,0.4)] bg-white px-[10px] text-[20px] text-black placeholder-[rgba(0,0,0,0.6)] transition focus:border-[#D30B22] focus:outline-none"
                  required
                />
              </div>

              <div>
                <input
                  type="tel"
                  name="phone"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="Телефон"
                  value={formData.phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(phoneError)}
                  aria-describedby={phoneError ? "enroll-phone-error" : undefined}
                  maxLength={22}
                  className={`h-[65px] w-full rounded-[5px] border bg-white px-[10px] text-[20px] text-black placeholder-[rgba(0,0,0,0.6)] transition focus:border-[#D30B22] focus:outline-none ${
                    phoneError ? "border-[#D30B22]" : "border-[rgba(117,117,117,0.4)]"
                  }`}
                  required
                />
                {phoneError ? (
                  <p id="enroll-phone-error" className="mt-2 text-[16px] font-medium text-[#D30B22]" role="alert">
                    {phoneError}
                  </p>
                ) : null}
              </div>

              <div>
                <CourseCartSummary tilt={false} className="mb-2" />
                {error && status !== "error" && (
                  <p className="mt-2 text-sm text-red-600" role="alert">
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full disabled:cursor-wait disabled:opacity-60 bg-[#E31B23] text-white font-medium py-3.5 rounded-lg hover:bg-red-700 transition shadow-md mt-2 active:scale-[0.99]"
              >
                {status === "submitting" ? "Отправка..." : buttonText}
              </button>

              {status === "success" && (
                <p className="text-center text-sm font-medium text-green-700" role="status">
                  Заявка отправлена! Мы свяжемся с вами в ближайшее время.
                </p>
              )}
              {status === "error" && (
                <p className="text-center text-sm text-red-600" role="alert">
                  {error || "Не удалось отправить заявку. Попробуйте ещё раз."}
                </p>
              )}
              </form>
            </TiltCard>

            {subtext && (
              <p className="mt-[45px] text-center text-[18px] font-medium text-black">
                {subtext}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
