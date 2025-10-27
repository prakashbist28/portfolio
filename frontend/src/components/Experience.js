import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { fadeIn } from "../variants";

const Experience = () => {
  const [ref, inView] = useInView({
    threshold: 0.5,
  });

  return (
    <section className="section py-16 md:py-24 lg:py-32" id="experience" ref={ref}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-y-12 lg:gap-x-20 lg:items-start">
          {/* Experience Details */}
          <motion.div
            variants={fadeIn("left", 0.6)}
            initial="hidden"
            whileInView={"show"}
            className="flex-1"
          >
            <h2 className="h2 font-fifth text-3xl sm:text-4xl md:text-5xl font-bold text-teal-400 hover:text-gray-300 transition duration-500 mb-6">
              Work Experience
            </h2>

            <div className="bg-teal-900/30 p-5 sm:p-6 md:p-8 rounded-2xl border border-teal-700 shadow-lg hover:shadow-teal-700/40 transition duration-500">
              <h3 className="text-xl sm:text-2xl md:text-2xl font-semibold font-fifth text-white mb-1">
                Software Developer{" "}
                <span className="text-teal-400 font-fifth">| Aktrix Technologies</span>
              </h3>
              <p className="text-sm sm:text-base md:text-sm font-fifth text-gray-400 mb-4">
                July 2024 – Present
              </p>

              <ul className="list-disc pl-5 space-y-3 text-sm sm:text-base md:text-[17px] text-gray-200 font-fifth marker:text-teal-400">
                <li>
                  Built the web version of a <b>Farmer-to-Consumer</b> mobile app using
                  the <b>MERN stack</b>, delivering a responsive platform with separate
                  panels for farmers and consumers to streamline user experience.
                </li>
                <li>
                  Optimized frontend rendering, API calls, and implemented pagination,
                  achieving ~<b>32% faster load times</b> for smoother navigation.
                </li>
                <li>
                  Implemented secure authentication and data protection using
                  <b> JWT tokens</b> and <b>bcrypt hashing</b>, ensuring safe login and
                  transaction processes.
                </li>
                <li>
                  Provided technical support and feature enhancements across multiple
                  company projects, implementing <b>real-time updates</b> and maintainable,
                  scalable code.
                </li>
              </ul>
            </div>

            <div className="flex items-center gap-x-8 mt-8 sm:mt-10">
              <div>
                <div className="text-3xl sm:text-4xl md:text-[40px] text-gradient font-extrabold mb-1 sm:mb-2">
                  1
                  <span className="text-[20px] sm:text-[24px] md:text-[30px] pl-1 sm:pl-2">+</span>
                </div>
                <div className="font-primary text-xs sm:text-sm md:text-sm tracking-[1px] sm:tracking-[1.5px] text-gray-400">
                  Year(s) <br />
                  Experience
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
