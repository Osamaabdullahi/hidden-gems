"use client";
import useFetch from "./hooks/UseFetchData";
import HeroSection from "../components/HeroSection";
import CoolPlaces from "../components/Places";
import Safari from "../components/features/Safari";
import Restaurants from "../components/features/Restaurants";
import Curated from "../components/features/Curated";

export default function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const { data, error, loading } = useFetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/destinations/?category=safari`,
  );

  const {
    data: history,
    error: err,
    loading: load,
  } = useFetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/destinations/?category=Historical%20Sites`,
  );

  if (loading || error || load || err) return <HomeSkeleton />;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 ">
      <HeroSection />
      <CoolPlaces />
      <Safari
        title=" Curated Safari Experiences"
        tours={data}
        fadeInUp={fadeInUp}
        category={"Safari Destinations"}
      />
      <Safari
        title=" Historical Sites & Monuments"
        tours={history}
        fadeInUp={fadeInUp}
        category={"Historical Sites"}
      />
      <Restaurants />
      <Curated />
    </div>
  );
}

const Shimmer = ({ className = "" }) => (
  <div className={`shimmer-block rounded-lg ${className}`} />
);

const HomeSkeleton = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <style jsx global>{`
        .shimmer-block {
          position: relative;
          overflow: hidden;
          background-color: #e5e7eb;
        }
        .shimmer-block::after {
          content: "";
          position: absolute;
          inset: 0;
          transform: translateX(-100%);
          background-image: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.55) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          animation: shimmer-sweep 1.6s infinite;
        }
        .shimmer-block-dark {
          background-color: rgba(255, 255, 255, 0.1);
        }
        .shimmer-block-dark::after {
          background-image: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.18) 50%,
            rgba(255, 255, 255, 0) 100%
          );
        }
        @keyframes shimmer-sweep {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>

      {/* Hero skeleton */}
      <div className="relative h-screen flex items-center justify-center bg-gray-900">
        <div className="flex flex-col items-center gap-6 px-4">
          <Shimmer className="shimmer-block-dark h-10 md:h-14 w-72 md:w-[36rem]" />
          <Shimmer className="shimmer-block-dark h-5 w-64 md:w-96" />
          <div className="flex gap-4 mt-4">
            <Shimmer className="shimmer-block-dark h-12 w-36 !rounded-full" />
            <Shimmer className="shimmer-block-dark h-12 w-36 !rounded-full" />
          </div>
        </div>
      </div>

      {/* Cool Places grid skeleton */}
      <div className="py-24 px-6 md:px-24">
        <div className="max-w-7xl mx-auto">
          <Shimmer className="h-10 w-72 mx-auto mb-16" />

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {Array.from({ length: 6 }).map((_, i) => (
              <Shimmer key={i} className="h-11 w-32 !rounded-full" />
            ))}
          </div>

          <div className="grid gap-12 md:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i}>
                <Shimmer className="aspect-[4/3]" />
                <div className="mt-6 space-y-3">
                  <Shimmer className="h-6 w-3/4" />
                  <Shimmer className="h-4 w-full" />
                  <Shimmer className="h-4 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Safari section skeleton */}
      <div className="py-24 px-6 md:px-24 bg-white">
        <div className="max-w-6xl mx-auto">
          <Shimmer className="h-10 w-96 mx-auto mb-16" />
          <div className="grid gap-12 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i}>
                <Shimmer className="aspect-[4/5]" />
                <div className="mt-8 space-y-3">
                  <Shimmer className="h-6 w-2/3" />
                  <Shimmer className="h-4 w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
