import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import classNames from "classnames";

const FeaturesSection = () => {
  const features = [
    {
      icon: "📊",
      title: "Analyze bottlenecks fast",
      description:
        "Pinpoint inefficiencies across your processes with AI-powered reporting and intelligent summaries.",
    },
    {
      icon: "🤖",
      title: "Automate everyday tasks",
      description:
        "Trigger workflows, send reminders, and assign tasks — all without writing a single line of code.",
    },
    {
      icon: "📈",
      title: "Scale without burnout",
      description:
        "Let your team focus on strategy while the system handles scaling operations and delivery.",
    },
  ];

  return (
    <motion.section
      variants={fadeIn("up", 0.2)}
      initial="hidden"
      whileInView="show"
      className="max-w-7xl mx-auto px-4 py-16"
    >
      <motion.div variants={fadeIn("up", 0.3)} className="text-center mb-12">
        <motion.h2
          variants={textVariant(0.2)}
          className="text-3xl font-bold mb-4"
        >
          How we supercharge your workflow
        </motion.h2>
        <motion.p variants={fadeIn("up", 0.4)} className="text-gray-600">
          We help fast-moving teams simplify operations, automate the boring
          stuff, and grow with clarity.
        </motion.p>
      </motion.div>

      <motion.div
        variants={fadeIn("up", 0.5)}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            variants={fadeIn("up", 0.3 * (index + 1))}
            className="flex flex-col items-center p-6"
          >
            <motion.div
              variants={fadeIn("down", 0.4 * (index + 1))}
              className={classNames(
                "w-24 h-24 rounded-full mb-6 flex items-center justify-center",
                {
                  "bg-[#E8F0FE]": index === 0,
                  "bg-[#E7FAF2]": index === 1,
                  "bg-[#FEF4EA]": index === 2,
                }
              )}
            >
              <motion.div
                variants={fadeIn("up", 0.5 * (index + 1))}
                className="text-3xl"
              >
                {feature.icon}
              </motion.div>
            </motion.div>
            <motion.h3
              variants={textVariant(0.3)}
              className="text-2xl font-medium mb-3 text-center"
            >
              {feature.title}
            </motion.h3>
            <motion.p
              variants={fadeIn("up", 0.6 * (index + 1))}
              className="text-gray-500 text-center"
            >
              {feature.description}
            </motion.p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={fadeIn("up", 0.7)} className="text-center mt-12">
        <motion.button
          variants={fadeIn("up", 0.8)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-green-600 text-white cursor-pointer px-8 py-3 rounded-full font-medium hover:bg-green-700 transition-colors relative"
        >
          Get Started Free
          <div className="absolute -z-10 w-full h-full rounded-full bg-green-600/30 blur-xl top-0 left-0"></div>
        </motion.button>
      </motion.div>
    </motion.section>
  );
};

export default FeaturesSection;
