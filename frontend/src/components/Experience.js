import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { fadeIn } from "../variants";

const experiences = [
  {
    company: "Krimatix",
    period: "Mar 2026 – Present",
    points: [
      <>
        Build web and mobile apps for an <b>oil and gas inspection platform</b>{" "}
        that tracks assets across refineries and ships, on a <b>multi-tenant</b>,{" "}
        <b>RBAC</b>, metadata-driven architecture delivered through the{" "}
        <b>AI-DLC</b> process.
      </>,
      <>
        Built offline-first mobile in <b>React Native</b> with{" "}
        <b>WatermelonDB</b>: inspectors work with no internet, then sync with
        conflict resolution once back online.
      </>,
      <>
        Optimized a <b>3D ship viewer</b> for mobile devices, that pinpoints
        where each inspection item sits on board.
      </>,
      <>
        Built a <b>project wall chart</b> that lets clients track the tasks done
        on each inspection item.
      </>,
      <>
        Delivered dynamic inspection forms, change history and{" "}
        <b>AI-powered form localization</b>.
      </>,
    ],
  },
  {
    company: "Aktrix Technologies",
    period: "Jul 2024 – Mar 2026",
    points: [
      <>
        Helped build the web version of a <b>farmer-to-consumer</b> mobile app on
        the <b>MERN stack</b>, with separate farmer and consumer panels.
      </>,
      <>
        Cut page load times by about <b>32%</b> by optimizing frontend rendering
        and API calls and adding pagination.
      </>,
      <>
        Secured login and transactions with <b>JWT authentication</b> and{" "}
        <b>bcrypt</b> password hashing.
      </>,
      <>Shipped features and technical support across several company projects.</>,
    ],
  },
];

const Experience = () => {
  const [ref] = useInView({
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

            <div className="space-y-6">
              {experiences.map(({ company, period, points }) => (
                <div
                  key={company}
                  className="bg-teal-900/30 p-5 sm:p-6 md:p-8 rounded-2xl border border-teal-700 shadow-lg hover:shadow-teal-700/40 transition duration-500"
                >
                  <h3 className="text-xl sm:text-2xl md:text-2xl font-semibold font-fifth text-white mb-1">
                    Software Developer{" "}
                    <span className="text-teal-400 font-fifth">| {company}</span>
                  </h3>
                  <p className="text-sm sm:text-base md:text-sm font-fifth text-gray-400 mb-4">
                    {period}
                  </p>

                  <ul className="list-disc pl-5 space-y-3 text-sm sm:text-base md:text-[17px] text-gray-200 font-fifth marker:text-teal-400">
                    {points.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-x-8 mt-8 sm:mt-10">
              <div>
                <div className="text-3xl sm:text-4xl md:text-[40px] text-gradient font-extrabold mb-1 sm:mb-2">
                  2.5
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
