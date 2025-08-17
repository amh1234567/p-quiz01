"use client";

import { useEffect, useState } from "react";
import { resultTypes } from "@/lib/questions";
import AnimatedImage from "@/components/AnimatedImage";
import { motion } from "framer-motion";

interface ResultInfo {
  title: string;
  desc: string;
  img: string;
  bg: string;
}

const resultMap: Record<string, ResultInfo> = {
  type1: { title: "冒険家タイプ", desc: "新しいことや刺激が大好き！", img: "/images/type1.png", bg: "bg-yellow-200" },
  type2: { title: "安定志向タイプ", desc: "安心感やルールを大事にする人", img: "/images/type2.png", bg: "bg-green-200" },
  type3: { title: "社交家タイプ", desc: "みんなと一緒にいるのが楽しい", img: "/images/type3.png", bg: "bg-pink-200" },
  type4: { title: "研究者タイプ", desc: "考えるのが好きで分析力が高い", img: "/images/type4.png", bg: "bg-blue-200" },
  type5: { title: "クリエイタータイプ", desc: "自分のアイデアや表現を重視する", img: "/images/type5.png", bg: "bg-purple-200" }
};

export default function ResultPage() {
  const [type, setType] = useState<string | null>(null);

  useEffect(() => {
    const answers: string[] = JSON.parse(localStorage.getItem("answers") || "[]");
    const scores = [0, 0, 0, 0, 0];

    answers.forEach((choice, i) => {
      const mapping = JSON.parse(localStorage.getItem("mapping") || "[]")[i] || [];
      mapping.forEach((t: number) => scores[t]++);
    });

    const maxIndex = scores.indexOf(Math.max(...scores));
    setType(resultTypes[maxIndex]);
  }, []);

  if (!type) return <p>集計中...</p>;

  const result = resultMap[type];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`min-h-screen flex flex-col items-center justify-center p-10 ${result.bg} transition-colors duration-700`}
    >
      <h1 className="text-4xl font-bold mb-6">{result.title}</h1>
      <p className="text-lg mb-8">{result.desc}</p>

      <AnimatedImage src={result.img} alt={result.title} />

      <motion.a
        href="/question/1"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-10 inline-block px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition"
      >
        もう一度診断する
      </motion.a>
    </motion.div>
  );
}
