"use client";

import { useRouter } from "next/navigation";
import { questions } from "@/lib/questions";
import AnimatedChoice from "@/components/AnimatedChoice";
import { motion } from "framer-motion";

export default function QuestionPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const qIndex = parseInt(params.id) - 1;
  const question = questions[qIndex];

  const handleAnswer = (choice: string) => {
    const stored = JSON.parse(localStorage.getItem("answers") || "[]");
    stored[qIndex] = choice;
    localStorage.setItem("answers", JSON.stringify(stored));

    // mapping保存して結果ページで使用
    const mappingStored = JSON.parse(localStorage.getItem("mapping") || "[]");
    mappingStored[qIndex] = question.mapping[choice as "はい" | "どちらかと言えばはい" | "いいえ"];
    localStorage.setItem("mapping", JSON.stringify(mappingStored));

    if (qIndex + 1 < questions.length) {
      router.push(`/question/${qIndex + 2}`);
    } else {
      router.push("/result");
    }
  };

  return (
    <motion.div
      key={qIndex}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen flex flex-col items-center justify-center p-10 bg-gradient-to-b from-blue-50 to-blue-100 transition-colors duration-500"
    >
      <h2 className="text-2xl font-bold mb-6 text-center">
        Q{qIndex + 1}. {question.text}
      </h2>
      <div className="space-y-4 w-full max-w-md">
        {question.choices.map((c, i) => (
          <AnimatedChoice
            key={c}
            label={c}
            iconSrc={`/icons/q${qIndex + 1}-${i + 1}.png`}
            onClick={() => handleAnswer(c)}
          />
        ))}
      </div>
    </motion.div>
  );
}
