"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email"),
  message: z.string().min(10, "Message is too short"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [agree, setAgree] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  // ----------------

  const onSubmit = async (data: ContactFormData) => {
    if (!agree) {
      toast.error("Please accept the privacy policy to continue.");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result: { success?: boolean; error?: string } = await res.json();

      if (!res.ok) throw new Error(result?.error || "Failed to send");

      toast.success("Message sent successfully!");
      reset();
      setAgree(false);
    } catch (err) {
      console.error(err);
      toast.error(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again later."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="sr-only" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          type="text"
          className="max-w-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#e06100] w-full text-sm font-[590] text-[#5d5d5d] leading-[1.8] py-[.875rem] px-[1.25rem] border border-[#333] placeholder:text-inherit placeholder:opacity-60"
          placeholder="Name"
          {...register("name")}
        />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}
      </div>
      <div>
        <label className="sr-only" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="text"
          className="max-w-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#e06100] w-full text-sm font-[590] text-[#5d5d5d] leading-[1.8] py-[.875rem] px-[1.25rem] border border-[#333] placeholder:text-inherit placeholder:opacity-60"
          placeholder="Email"
          {...register("email")}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>
      <div className="flex flex-col">
        <label className="sr-only" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          className="max-w-full flex-1 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#e06100] resize-y w-full text-sm font-[590] text-[#5d5d5d] leading-[1.8] py-[.875rem] px-[1.25rem] border border-[#333] placeholder:text-inherit placeholder:opacity-60"
          placeholder="Message"
          rows={4}
          {...register("message")}
        />
        {errors.message && (
          <p className="text-red-500 text-sm">{errors.message.message}</p>
        )}
      </div>

      <label className="inline-block mb-5 text-gray-600">
        <input
          type="checkbox"
          className="accent-black"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
        />{" "}
        I agree to the privacy policy and agree that my data will be temporarily
        stored for the purpose of processing this request.
      </label>

      <div>
        <button
          disabled={isSubmitting}
          className="cursor-pointer relative inline-flex items-center text-sm font-[550] uppercase tracking-[1px] bg-transparent pb-[5px] transition-colors text-black border-b border-b-(--foreground)/30 hover:text-[#e06100] hover:border-[#E06100]"
        >
          {isSubmitting ? "Sending..." : "Submit"}
        </button>
      </div>
    </form>
  );
}
