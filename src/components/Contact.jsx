import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import { EarthCanvas } from "./canvas";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [flash, setFlash] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setFlash(true);
    setTimeout(() => setFlash(false), 350);

    const templateParams = {
      Sophie: form.email,
      message: form.message,
    };

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          alert("✔ TRANSMISSION SUCCESS");
          setForm({ name: "", email: "", message: "" });
        },
        (err) => {
          setLoading(false);
          console.error(err);
          alert("✖ TRANSMISSION FAILED");
        }
      );
  };

  const [matrixLinesTop, setMatrixLinesTop] = useState([]);
  const [matrixLinesBottom, setMatrixLinesBottom] = useState([]);

  useEffect(() => {
    const generate = () => {
      setMatrixLinesTop(
        Array.from({ length: 8 }, () =>
          Math.random().toString(2).slice(2, 14)
        )
      );
      setMatrixLinesBottom(
        Array.from({ length: 8 }, () =>
          Math.random().toString(2).slice(2, 14)
        )
      );
    };

    generate();
    const interval = setInterval(generate, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex flex-col xl:flex-row gap-6 overflow-hidden mt-4">
      {/* FLASH EFFECT (RED ONLY) */}
      {flash && (
        <div className="fixed inset-0 bg-red-500/20 mix-blend-screen animate-ping pointer-events-none"></div>
      )}

      {/* LEFT PANEL */}
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="
          w-full xl:w-[45%]
          bg-black border border-red-500
          rounded-xl shadow-[0_0_15px_#ff0000]
          p-6 flex flex-col gap-4 relative
          font-mono text-red-400
          overflow-hidden
        "
      >
        {/* HEADER */}
        <div className="flex justify-between items-center mb-2">
          <span className="text-white">CONTACT_TERMINAL.EXE</span>
          <span className="text-xs text-red-500 opacity-70">ONLINE</span>
        </div>

        {/* MATRIX TOP */}
        <div className="flex justify-between mb-3 text-xs text-red-500">
          {matrixLinesTop.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        {/* FORM */}
        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">

          <div className="flex flex-col">
            <label className="text-white text-xs mb-1 tracking-widest">USER:</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="enter_id..."
              className="
                bg-black border border-red-500
                rounded-md px-3 py-2 text-red-400
                focus:outline-none focus:ring-2 focus:ring-red-600
              "
            />
          </div>

          <div className="flex flex-col">
            <label className="text-white text-xs mb-1 tracking-widest">EMAIL:</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="contact@domain..."
              className="
                bg-black border border-red-500
                rounded-md px-3 py-2 text-red-400
                focus:outline-none focus:ring-2 focus:ring-red-600
              "
            />
          </div>

          <div className="flex flex-col">
            <label className="text-white text-xs mb-1 tracking-widest">MESSAGE:</label>
            <textarea
              rows={6}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="type_packet_here..."
              className="
                bg-black border border-red-500
                rounded-md px-3 py-2 text-red-400
                resize-none
                focus:outline-none focus:ring-2 focus:ring-red-600
              "
            />
          </div>

          {/* MATRIX BOTTOM */}
          <div className="flex justify-between text-xs text-red-500">
            {matrixLinesBottom.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="
              w-full bg-black border border-red-500
              text-red-400 font-mono tracking-widest
              py-2 rounded-md
              hover:bg-red-950 hover:shadow-[0_0_20px_red]
              transition-all
            "
          >
            {loading ? "SENDING_PACKET..." : "SEND_PACKET()"}
          </button>
        </form>
      </motion.div>

      {/* RIGHT PANEL */}
      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="
          w-full xl:w-[55%]
          flex-1 flex justify-center items-center
          min-h-[400px] md:min-h-[500px] xl:min-h-[600px]
        "
      >
        <div className="w-full h-full">
          <EarthCanvas />
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");