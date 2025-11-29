
import studentImage from "../../../assets/images/youth.png";

const YouthCard = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="relative bg-linear-to-br from-purple-50 via-white to-blue-50 rounded-3xl overflow-hidden flex flex-col-reverse md:flex-row-reverse hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 border border-purple-100/50">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-linear-to-br from-purple-200/20 to-transparent rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-linear-to-tr from-blue-200/20 to-transparent rounded-full blur-3xl -z-10"></div>

        {/* Left Side - Content */}
        <div
          className="md:w-1/2 p-12 flex flex-col justify-center relative z-10
                bg-white/60 dark:bg-white/5 backdrop-blur-xl rounded-3xl
                border border-white/30 dark:border-white/10 animate-fadeIn"
        >
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 mb-6 w-max px-3 py-1 
                  rounded-full bg-linear-to-r from-purple-600/15 to-blue-600/15 
                  border border-purple-600/20"
          >
            <span className="inline-block w-2 h-2 bg-purple-600 rounded-full"></span>
            <span className="text-sm font-semibold text-purple-700 tracking-widest uppercase">
              Featured Program
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight mb-6">
            <span className="bg-clip-text text-transparent bg-linear-to-r from-purple-600 to-pink-500">
              Empowering Youth
            </span>
            <span className="ml-3 bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-cyan-500">
              to Shape the Future
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed font-medium mb-5">
            Unlock potential, inspire creativity, and drive meaningful change in
            communities.
          </p>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
            Join our programs to equip young minds with skills, confidence, and
            leadership that transforms lives.
          </p>

          {/* Features */}
          <div className="flex gap-8 mb-10">
            {/* Feature Item */}
            <div className="flex items-start gap-3 group">
              <div
                className="mt-1 p-2 rounded-xl bg-purple-100 dark:bg-purple-900/40 
                      group-hover:scale-110 transition-transform"
              >
                <svg
                  className="w-5 h-5 text-purple-600 dark:text-purple-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Skill Development
              </span>
            </div>

            {/* Feature Item */}
            <div className="flex items-start gap-3 group">
              <div
                className="mt-1 p-2 rounded-xl bg-blue-100 dark:bg-blue-900/40 
                      group-hover:scale-110 transition-transform"
              >
                <svg
                  className="w-5 h-5 text-blue-600 dark:text-blue-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Leadership
              </span>
            </div>
          </div>

          {/* CTA Button */}
          <button
            className="group w-max px-9 py-3 rounded-xl font-semibold transition-all 
                     duration-300 shadow-lg hover:shadow-2xl hover:scale-105
                     bg-linear-to-r from-purple-600 to-blue-600 text-white 
                     flex items-center gap-2"
          >
            Explore Opportunities
            <svg
              className="w-5 h-5 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </button>
        </div>

        {/* Right Side - Image */}
        <div className="md:w-1/2 relative overflow-hidden">
          <div className="relative h-full min-h-96 md:min-h-full group">
            <img
              src={studentImage}
              alt="Student standing"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            {/* Sophisticated overlay gradient */}
            {/* <div className="absolute inset-0 bg-linear-to-r from-purple-900/30 via-transparent to-transparent group-hover:from-purple-900/10 transition-all duration-500"></div> */}
            {/* Corner accent */}
            {/* <div className="absolute top-6 right-6 w-32 h-32 border-2 border-white/30 rounded-3xl pointer-events-none"></div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default YouthCard;