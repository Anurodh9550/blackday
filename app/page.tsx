"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Home() {

  const lines = [
    "14th February 2019...",
    "Many wrote about love,",
    "many tried to understand love,",
    "but what true love really means...",
    "was shown by the martyrs of Pulwama."
  ];

  const [index, setIndex] = useState(0);

 
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % lines.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-black overflow-hidden text-white">

      <motion.video
  autoPlay
muted
  loop
  playsInline
  animate={{ scale: [1, 1.05, 1] }}
  transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
  className="absolute inset-0 w-full h-full object-cover"
>
  <source src="/black.mp4" type="video/mp4" />
</motion.video>


  
      <div className="absolute inset-0 bg-black/50"></div> 
  
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,200,0,0.18),black_100%)]"></div>
     
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">

<div className="absolute inset-0 flex justify-between px-6 md:px-20 overflow-hidden pointer-events-none">

  {/* Left Side */}
  {/* 🇮🇳 Side Tribute Moving Lines */}
<div className="absolute inset-0 flex justify-between px-6 md:px-20 overflow-hidden pointer-events-none">

  {/* 🇮🇳 Side Tribute Moving Lines */}
<div className="absolute inset-0 flex justify-between px-6 md:px-20 overflow-hidden pointer-events-none">

  {/* Left Side */}
  <motion.div
    initial={{ y: "-120%" }}
    animate={{
      y: "120%",
      color: ["#facc15", "#ffffff", "#facc15"]
    }}
    transition={{
      y: {
        repeat: Infinity,
        duration: 15,   
        ease: "linear"
      },
      color: {
        repeat: Infinity,
        duration: 5,
        ease: "easeInOut"
      }
    }}
    className="text-lg md:text-2xl font-semibold tracking-wide space-y-4"
    style={{ textShadow: "0px 0px 10px rgba(255,215,0,0.8)" }}
  >
    <p>They Gave Their Today</p>
    <p>For Our Tomorrow 🇮🇳</p>
    <p>Salute to Our Brave Hearts</p>
  </motion.div>

  {/* Right Side */}
  <motion.div
    initial={{ y: "-120%" }}
    animate={{
      y: "120%",
      color: ["#facc15", "#ffffff", "#facc15"]
    }}
    transition={{
      y: {
        repeat: Infinity,
        duration: 15,   // same speed
        ease: "linear"
      },
      color: {
        repeat: Infinity,
        duration: 5,
        ease: "easeInOut"
      }
    }}
    className="text-lg md:text-2xl font-semibold tracking-wide space-y-4 text-right"
    style={{ textShadow: "0px 0px 10px rgba(255,215,0,0.8)" }}
  >
    <p>Shaheed Amar Rahe 💛</p>
    <p>We Stand With Our Soldiers</p>
    <p>Forever in Our Hearts 🇮🇳</p>
  </motion.div>

</div>


</div>


</div>

        
       {/* 📝 Cinematic Sliding Text */}
<div className="h-32 flex items-center justify-center">

  <AnimatePresence mode="wait">
    <motion.h2
      key={index}
      initial={{ y: 150, opacity: 0, scale: 0.95 }}
      animate={{
        y: 0,
        opacity: 1,
        scale: 1,
        textShadow: [
          "0px 0px 5px rgba(255,215,0,0.2)",
          "0px 0px 25px rgba(255,215,0,1)",
          "0px 0px 10px rgba(255,215,0,0.6)"
        ]
      }}
      exit={{ y: -150, opacity: 0, scale: 0.95 }}
      transition={{
        duration: 2,
        ease: "easeInOut"
      }}
      className="text-3xl md:text-5xl font-extrabold italic tracking-widest text-yellow-400"
    >
      {lines[index]}
    </motion.h2>
  </AnimatePresence>

</div>


        {/* 🕯 Candle */}
       <motion.div
  className="relative mt-70 -mb-8"
  animate={{ scale: [1, 1.03, 1] }}
  transition={{ repeat: Infinity, duration: 3 }}
>

  {/* Soft Glow */}
  <div className="absolute inset-0 bg-yellow-400 blur-2xl opacity-15"></div>

  {/* ✨ Floating Sparks */}
  {[...Array(10)].map((_, i) => (
    <motion.span
      key={i}
      initial={{ y: 0, opacity: 0 }}
      animate={{ y: -150, opacity: [0, 1, 0] }}
      transition={{
        duration: 4 + i,
        repeat: Infinity,
        delay: i * 0.4,
        ease: "easeOut"
      }}
      className="absolute w-1 h-1 bg-yellow-400 rounded-full"
      style={{ left: `${Math.random() * 100}%` }}
    />
  ))}

  {/* Candle Image */}
  <img
    src="/345.png"
    alt="Candle"
    className="w-48 md:w-64 relative z-10 drop-shadow-xl brightness-75"
  />

</motion.div>



        {/* 🇮🇳 Bottom Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="-mb-6"
        >
          <h1 className="text-3xl md:text-5xl font-bold text-yellow-400 tracking-wider">
            BLACK DAY FOR INDIA 🇮🇳
          </h1>
          <div className="relative w-full overflow-hidden mt-1 h-8 flex items-center">
  <motion.div
    animate={{ x: ["-100%", "100%"] }}
    transition={{
      repeat: Infinity,
      duration: 5,   // speed control (kam = fast)
      ease: "linear"
    }}
    className="whitespace-nowrap text-white-400 text-lg font-semibold tracking-wide"
  >
    Pulwama Attack (14 February, 2019)
  </motion.div>
</div>

        </motion.div>

      </div>
      

      {/* ✨ Signature */}
      <div className="fixed bottom-6 right-6 z-20">
        <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-lg">
          <p className="text-sm text-yellow-400 tracking-wide">
            Made by Anurodh Bahrupiya
          </p>
        </div>
      </div>

    </div>
  );
}
