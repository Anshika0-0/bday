
import React from "react";
import { motion } from "framer-motion";

const Welcome = ({ nextStep }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-5 py-10 bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200">

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-6xl font-bold text-pink-600"
      >
        Happy Birthday!
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="text-3xl font-bold text-purple-600 mt-4 mb-6"
      >
        Leen ❤️
      </motion.h2>

      <motion.img
        src="/images/photos/1.jpeg"
        alt="Birthday Girl"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="w-64 h-80 object-cover rounded-3xl border-4 border-white shadow-2xl"
      />

      <motion.img
        src="/images/cake.png"
        alt="Birthday Cake"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-32 h-32 object-contain mt-5"
      />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-purple-800 text-lg max-w-md leading-relaxed mt-5"
      >
        Today is your special day! 💗

        I spent some time creating this little surprise just for you.

        I hope it brings a smile to your face and makes your birthday
        a little more magical. ✨

        You deserve all the happiness, love and beautiful moments
        in the world.
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={nextStep}
        className="mt-8 bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
      >
        Open Your Birthday Surprise 🎁
      </motion.button>

      <div className="text-3xl mt-8">
        🎈 💕 🦋 🎈
      </div>

    </div>
  );
};

export default Welcome;
