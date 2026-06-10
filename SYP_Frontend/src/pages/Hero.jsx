import { Link } from "react-router-dom";
import { FloatingPaths } from "../components/ui/BackgroundPaths";

export const Hero = () => {
  return (
    <section
      id="hero"
      className="relative bg-gray-100 min-h-[calc(100vh-64px)] flex items-center scroll-mt-16 overflow-hidden"
    >
      {/* Animated stroke background */}
      <div className="absolute inset-0 pointer-events-none">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      {/* Existing hero content — unchanged */}
      <div className="relative z-10 max-w-7xl mx-auto text-center px-4 w-full">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
          Begin your academic <br /> journey with us
        </h1>

        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
          Register today and take the first step toward your future.
          Learn, grow, and succeed with a community that supports you.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Login to Dashboard
          </Link>

          <Link
            to="/register"
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Create Account
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;