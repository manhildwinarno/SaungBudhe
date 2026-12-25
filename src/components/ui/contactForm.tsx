"use client";

import { sendContactForm } from "@/lib/api";
import { Button } from "@base-ui/react";
import { useTranslations } from "next-intl";
import React, { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const t = useTranslations("form");

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-orange-100 dark:bg-orange-600 flex flex-col w-full max-w-xl mx-auto p-6 my-10 gap-2 rounded-xl shadow-2xl"
    >
      <h2 className="text-2xl font-bold mb-4">{t("title")}</h2>
      <input
        className="p-2 rounded-lg bg-orange-200 dark:bg-amber-600 shadow-lg font-medium border focus:outline-none focus:border-2 focus:border-red-950 border-transparent transition-colors duration-300 hover:border-red-950 hover:bg-orange-300/80 dark:hover:bg-amber-700"
        type="text"
        placeholder="Mak'e"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="email"
        className="p-2 rounded-lg bg-orange-200 dark:bg-amber-600 shadow-lg border-2 border-transparent font-medium focus:outline-none focus:border-2 focus:border-red-950 transition-colors duration-300 hover:border-red-950 hover:bg-orange-300/80 dark:hover:bg-amber-700"
        placeholder="emak@gmail.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <textarea
        name="message"
        className="p-2 rounded-lg bg-orange-200 dark:bg-amber-600 shadow-lg border-2 border-transparent font-medium focus:outline-none focus:border-2 focus:border-red-950 transition-colors duration-300 hover:border-red-950 hover:bg-orange-300/80 dark:hover:bg-amber-700"
        placeholder={t("textarea")}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      ></textarea>

      {status === "loading" ? (
        <Button
          className="bg-red-950 text-white min-w-35 mx-auto rounded-lg p-2 font-semibold mt-6 transition-colors duration-300 hover:bg-red-900"
          type="submit"
          disabled
        >
          {t("sending_message")}
        </Button>
      ) : (
        <Button
          className="bg-red-950 text-white min-w-35 mx-auto rounded-lg p-2 font-semibold mt-6 transition-colors duration-300 hover:bg-red-900"
          type="submit"
        >
          {t("send_message")}
        </Button>
      )}
      {status === "success" && (
        <p className="text-center font-semibold text-shadow-black">
          {t("success")}
        </p>
      )}
      {status === "error" && (
        <p className="text-center font-semibold text-red-950">
          {errorMessage || t("error")}
        </p>
      )}
    </form>
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      await sendContactForm({ name, email, message });
      setErrorMessage("");
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      if (err instanceof Error) {
        setErrorMessage(err.message);
      }
    }
  }
}
