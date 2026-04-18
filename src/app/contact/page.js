"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import InputField from "@/components/InputField";
import { Send, MapPin, Phone, Mail } from "lucide-react";
import toast from "react-hot-toast";

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok) {
        toast.success("Message sent successfully!");
        reset();
      } else {
        toast.error(result.message || "Failed to send message.");
      }
    } catch (error) {
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 w-full flex flex-col gap-16 py-10">

      {/* Header */}
      <section className="bg-gradient-to-r from-emerald-500 via-teal-500 to-green-600 text-white rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl min-h-[300px] flex flex-col justify-center">

        {/* subtle pattern */}
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "repeating-linear-gradient(45deg, #fff 0, #fff 2px, transparent 2px, transparent 15px)" }}></div>

        {/* glow */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/20 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Let’s Talk 👋
          </h1>
          <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Have questions about our courses, pricing, or partnerships? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 md:gap-12 mb-20 mt-4 px-2 md:px-4 relative z-20">

        {/* Contact Info Cards & Map */}
        <div className="col-span-1 flex flex-col gap-6">

          {/* Card */}
          <div className="bg-white/70 backdrop-blur-lg p-8 md:p-10 rounded-[2rem] shadow-lg border border-white/40 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <div className="bg-emerald-100 text-emerald-600 p-5 rounded-2xl mb-6">
              <MapPin size={34} />
            </div>
            <h3 className="font-extrabold text-xl text-slate-800 mb-2">Our Office</h3>
            <p className="text-slate-500 font-medium">Mumbai<br />Maharashtra, India</p>
          </div>

          <div className="bg-white/70 backdrop-blur-lg p-8 md:p-10 rounded-[2rem] shadow-lg border border-white/40 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <div className="bg-emerald-100 text-emerald-600 p-5 rounded-2xl mb-6">
              <Phone size={34} />
            </div>
            <h3 className="font-extrabold text-xl text-slate-800 mb-2">Call Us</h3>
            <p className="text-slate-500 font-medium">+91 9521587624<br />Mon-Fri, 9am - 8pm IST</p>
          </div>

          <div className="bg-white/70 backdrop-blur-lg p-8 md:p-10 rounded-[2rem] shadow-lg border border-white/40 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
            <div className="bg-orange-100 text-orange-500 p-5 rounded-2xl mb-6">
              <Mail size={34} />
            </div>
            <h3 className="font-extrabold text-xl text-slate-800 mb-2">Email Us</h3>
            <p className="text-slate-500 font-medium">support@academix.hub<br />sales@academix.hub</p>
          </div>

          {/* Google Map Embed */}
          <div className="w-full h-64 rounded-[2rem] overflow-hidden shadow-lg border border-white/40 mt-2">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995!3d19.08219785!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Contact Form */}
        <div className="col-span-1 lg:col-span-2 bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white/40 p-8 md:p-14 transition-all">

          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-10">
            Send us a message
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              <InputField
                label="First Name"
                type="text"
                placeholder="First Name"
                {...register("firstName", { required: "First name is required" })}
                error={errors.firstName?.message}
              />
              <InputField
                label="Last Name"
                type="text"
                placeholder="Last Name"
                {...register("lastName", { required: "Last name is required" })}
                error={errors.lastName?.message}
              />
            </div>

            <InputField
              label="Email Address"
              type="email"
              placeholder="Email Address"
              {...register("email", { required: "Email is required" })}
              error={errors.email?.message}
            />

            <InputField
              label="Subject"
              type="text"
              placeholder="Subject"
              {...register("subject", { required: "Subject is required" })}
              error={errors.subject?.message}
            />

            {/* Message Area with Floating Label */}
            <div className="relative w-full mb-4 mt-2">
              <textarea
                id="message"
                className={`peer w-full bg-white/70 border ${errors.message
                    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                    : "border-slate-200 focus:border-orange-400 focus:ring-orange-200"
                  } rounded-2xl px-5 pt-8 pb-4 text-base text-black placeholder-transparent focus:outline-none focus:ring-4 transition-all min-h-[180px]`}
                placeholder="Message"
                {...register("message", { required: "Message is required" })}
              ></textarea>
              <label
                htmlFor="message"
                className={`absolute left-5 top-3 text-xs font-semibold ${
                  errors.message ? "text-red-500" : "text-slate-500 peer-focus:text-orange-500"
                } transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-5 peer-focus:top-3 peer-focus:text-xs pointer-events-none`}
              >
                Message
              </label>

              {errors.message && (
                <p className="text-sm font-semibold text-red-500 mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-6 bg-gradient-to-r from-orange-500 to-pink-500 hover:scale-[1.02] active:scale-[0.98] text-white px-10 py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all w-full md:w-auto min-w-[200px]"
            >
              {loading ? (
                 <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                 <><Send size={20} /> Send Message</>
              )}
            </button>

          </form>
        </div>

      </section>
    </div>
  );
}