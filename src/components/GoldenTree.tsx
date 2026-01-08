'use client';

import { motion } from 'framer-motion';

const DetailedTree = () => {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <motion.svg
        width="800"
        height="1000"
        viewBox="0 0 800 1000"
        className="absolute right-0 top-0 h-full w-auto"
        style={{ transform: 'translateX(30%)' }} // Crop 30% on the right
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        {/* Tree Shadow */}
        <ellipse
          cx="400"
          cy="950"
          rx="120"
          ry="25"
          fill="rgba(45, 52, 54, 0.1)"
          className="animate-gentle-sway"
        />

        {/* Main Trunk */}
        <motion.path
          d="M380 950 Q385 900 390 850 Q395 800 400 750 Q405 700 410 650 Q415 600 420 550 Q425 500 430 450"
          stroke="#6B5537"
          strokeWidth="45"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.3 }}
        />

        {/* Trunk Texture Lines */}
        <motion.path
          d="M365 920 Q370 900 375 880 M395 940 Q400 920 405 900 M355 850 Q360 830 365 810 M415 870 Q420 850 425 830"
          stroke="#8B6F47"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1, delay: 1.5 }}
        />

        {/* Major Branches */}
        <motion.path
          d="M430 450 Q450 430 480 420 Q520 410 560 420 Q600 430 630 450"
          stroke="#6B5537"
          strokeWidth="25"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 1.0 }}
        />

        <motion.path
          d="M425 500 Q400 480 370 470 Q340 460 310 470 Q280 480 250 500"
          stroke="#6B5537"
          strokeWidth="22"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
        />

        <motion.path
          d="M435 550 Q460 530 490 520 Q520 510 550 520 Q580 530 610 550"
          stroke="#6B5537"
          strokeWidth="20"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 1.4 }}
        />

        {/* Secondary Branches */}
        <motion.path
          d="M630 450 Q650 430 670 420 Q690 415 710 425 Q730 435 750 455"
          stroke="#8B6F47"
          strokeWidth="15"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 1.8 }}
        />

        <motion.path
          d="M250 500 Q230 480 210 470 Q190 465 170 475 Q150 485 130 505"
          stroke="#8B6F47"
          strokeWidth="15"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 2.0 }}
        />

        {/* Leaf Clusters - Dense and Layered */}
        
        {/* Top Crown */}
        <motion.ellipse
          cx="430"
          cy="380"
          rx="80"
          ry="60"
          fill="#4A6741"
          opacity="0.9"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.9 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="animate-gentle-sway"
        />
        
        <motion.ellipse
          cx="450"
          cy="360"
          rx="60"
          ry="45"
          fill="#7A9471"
          opacity="0.8"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.8 }}
          transition={{ duration: 1, delay: 2.7 }}
          className="animate-gentle-sway"
        />

        {/* Right Side Foliage */}
        <motion.ellipse
          cx="580"
          cy="420"
          rx="90"
          ry="70"
          fill="#4A6741"
          opacity="0.85"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.85 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="animate-gentle-sway"
        />

        <motion.ellipse
          cx="620"
          cy="400"
          rx="70"
          ry="55"
          fill="#7A9471"
          opacity="0.75"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.75 }}
          transition={{ duration: 1, delay: 2.4 }}
          className="animate-gentle-sway"
        />

        <motion.ellipse
          cx="650"
          cy="440"
          rx="60"
          ry="45"
          fill="#4A6741"
          opacity="0.8"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.8 }}
          transition={{ duration: 1, delay: 2.6 }}
          className="animate-gentle-sway"
        />

        {/* Left Side Foliage */}
        <motion.ellipse
          cx="320"
          cy="470"
          rx="85"
          ry="65"
          fill="#4A6741"
          opacity="0.9"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.9 }}
          transition={{ duration: 1, delay: 2.3 }}
          className="animate-gentle-sway"
        />

        <motion.ellipse
          cx="280"
          cy="450"
          rx="65"
          ry="50"
          fill="#7A9471"
          opacity="0.7"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.7 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="animate-gentle-sway"
        />

        {/* Middle Layer Foliage */}
        <motion.ellipse
          cx="520"
          cy="480"
          rx="75"
          ry="60"
          fill="#4A6741"
          opacity="0.85"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.85 }}
          transition={{ duration: 1, delay: 2.1 }}
          className="animate-gentle-sway"
        />

        <motion.ellipse
          cx="380"
          cy="520"
          rx="70"
          ry="55"
          fill="#7A9471"
          opacity="0.8"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.8 }}
          transition={{ duration: 1, delay: 2.4 }}
          className="animate-gentle-sway"
        />

        {/* Additional Dense Foliage Layers */}
        <motion.ellipse
          cx="480"
          cy="350"
          rx="45"
          ry="35"
          fill="#7A9471"
          opacity="0.9"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.9 }}
          transition={{ duration: 1, delay: 2.8 }}
          className="animate-gentle-sway"
        />

        <motion.ellipse
          cx="360"
          cy="390"
          rx="50"
          ry="40"
          fill="#4A6741"
          opacity="0.85"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.85 }}
          transition={{ duration: 1, delay: 2.9 }}
          className="animate-gentle-sway"
        />

        <motion.ellipse
          cx="600"
          cy="360"
          rx="55"
          ry="42"
          fill="#7A9471"
          opacity="0.8"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.8 }}
          transition={{ duration: 1, delay: 3.0 }}
          className="animate-gentle-sway"
        />

        {/* Subtle Highlights on Leaves */}
        <motion.ellipse
          cx="440"
          cy="370"
          rx="30"
          ry="25"
          fill="rgba(122, 148, 113, 0.6)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1, delay: 3.2 }}
          className="animate-gentle-sway"
        />

        <motion.ellipse
          cx="590"
          cy="410"
          rx="35"
          ry="28"
          fill="rgba(122, 148, 113, 0.5)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1, delay: 3.3 }}
          className="animate-gentle-sway"
        />

        <motion.ellipse
          cx="330"
          cy="460"
          rx="32"
          ry="26"
          fill="rgba(122, 148, 113, 0.55)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          transition={{ duration: 1, delay: 3.4 }}
          className="animate-gentle-sway"
        />

        {/* Bark Texture Details */}
        <motion.path
          d="M375 800 Q380 780 385 760 M405 820 Q410 800 415 780 M370 750 Q375 730 380 710 M420 770 Q425 750 430 730"
          stroke="#8B6F47"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity="0.4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 1, delay: 3.5 }}
        />

        <motion.path
          d="M385 700 Q390 680 395 660 M415 720 Q420 700 425 680 M380 650 Q385 630 390 610 M430 670 Q435 650 440 630"
          stroke="#6B5537"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 1, delay: 3.6 }}
        />

        {/* Small Branch Details */}
        <motion.path
          d="M750 455 Q770 445 785 450 Q800 455 815 465"
          stroke="#8B6F47"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 3.0 }}
        />

        <motion.path
          d="M130 505 Q110 495 95 500 Q80 505 65 515"
          stroke="#8B6F47"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 3.1 }}
        />

        {/* Final Leaf Details */}
        <motion.ellipse
          cx="780"
          cy="440"
          rx="40"
          ry="32"
          fill="#4A6741"
          opacity="0.8"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.8 }}
          transition={{ duration: 0.8, delay: 3.5 }}
          className="animate-gentle-sway"
        />

        <motion.ellipse
          cx="100"
          cy="490"
          rx="38"
          ry="30"
          fill="#7A9471"
          opacity="0.75"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.75 }}
          transition={{ duration: 0.8, delay: 3.6 }}
          className="animate-gentle-sway"
        />
      </motion.svg>
    </div>
  );
};

export default DetailedTree;