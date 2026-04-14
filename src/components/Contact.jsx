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
          alert("✔ TRANSMISSION SUCCESS — Packet linked with Sophie_Flare.");
          setForm({ name: "", email: "", message: "" });
        },
        (err) => {
          setLoading(false);
          console.error("EmailJS Error:", err);
          alert("✖ FATAL ERROR — Packet Lost in the void.");
        }
      );
  };

  // Generate animated matrix lines
  const [matrixLinesTop, setMatrixLinesTop] = useState([]);
  const [matrixLinesBottom, setMatrixLinesBottom] = useState([]);

  useEffect(() => {
    setMatrixLinesTop(Array.from({ length: 8 }, () => Math.random().toString(2).slice(2, 14)));
    setMatrixLinesBottom(Array.from({ length: 8 }, () => Math.random().toString(2).slice(2, 14)));
    const interval = setInterval(() => {
      setMatrixLinesTop(Array.from({ length: 8 }, () => Math.random().toString(2).slice(2, 14)));
      setMatrixLinesBottom(Array.from({ length: 8 }, () => Math.random().toString(2).slice(2, 14)));
    }, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex flex-col xl:flex-row gap-6 overflow-hidden mt-4">
      {/* Flash Glitch Effect */}
      {flash && (
        <div className="fixed inset-0 bg-purple-400/20 mix-blend-screen animate-ping pointer-events-none"></div>
      )}

      {/* Terminal Form Panel */}
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="
          w-full xl:w-[45%]
          bg-[#0a0010] border border-[#915EFF55] rounded-xl
          shadow-[0_0_10px_#915EFF] p-6
          flex flex-col gap-4 relative
          font-mono text-[#bb86fc]
          overflow-hidden
        "
      >
        {/* Terminal Header */}
        <div className="flex justify-between items-center mb-2">
          <span className="text-[#ffffff]">SOPHIE_TERMINAL.EXE</span>
          <span className="text-xs text-[#915EFF] opacity-70">ONLINE</span>
        </div>

        {/* Matrix Top Strip */}
        <div className="flex justify-between mb-3 text-xs text-[#915EFF]">
          {matrixLinesTop.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        {/* Form Fields */}
        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* USERNAME */}
          <div className="flex flex-col">
            <label className="tracking-widest text-[#ffffff] text-xs mb-1">USER:</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="enter_id..."
              className="
                bg-[#190024] border border-[#915EFF33]
                rounded-md px-3 py-2 text-[#bb86fc]
                focus:outline-none focus:ring-2 focus:ring-[#915EFF]
              "
            />
          </div>

          {/* EMAIL */}
          <div className="flex flex-col">
            <label className="tracking-widest text-[#ffffff] text-xs mb-1">EMAIL:</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="upload_contact@domain..."
              className="
                bg-[#190024] border border-[#915EFF33]
                rounded-md px-3 py-2 text-[#bb86fc]
                focus:outline-none focus:ring-2 focus:ring-[#915EFF]
              "
            />
          </div>

          {/* MESSAGE */}
          <div className="flex flex-col">
            <label className="tracking-widest text-[#fefefe] text-xs mb-1">PAYLOAD:</label>
            <textarea
              rows={6}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="type_packet_here..."
              className="
                bg-[#190024] border border-[#915EFF33]
                rounded-md px-3 py-2 text-[#bb86fc]
                resize-none focus:outline-none focus:ring-2 focus:ring-[#915EFF]
              "
            />
          </div>

          {/* Matrix Bottom Strip */}
          <div className="flex justify-between text-xs text-[#915EFF]">
            {matrixLinesBottom.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="
              w-full bg-[#915EFF22] border border-[#915EFF]
              text-[#bb86fc] font-mono tracking-widest
              py-2 rounded-md hover:bg-[#915EFF33] hover:shadow-[0_0_15px_#BB86FC] transition-all
            "
          >
            {loading ? "SENDING_PACKET..." : "SEND_PACKET()"}
          </button>
        </form>
      </motion.div>

     {/* RIGHT PANEL - Earth Hologram */}
 <motion.div
  variants={slideIn("right", "tween", 0.2, 1)}
  className="
    w-full xl:w-[55%] 
    flex-1
    flex justify-center items-center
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
