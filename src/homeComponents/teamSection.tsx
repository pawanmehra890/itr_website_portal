const TeamSection = () => {
  const reviews = [
    {
      id: 1,
      name: "James Frey",
      position: "CEO of Pixis",
      quote:
        "Upfount completely changed our hiring game. We were drowning in resumes—now we just get top-ranked, interview-ready candidates with real soft skill insights. Saved us hours every week.",
      image: "https://randomuser.me/api/portraits/men/38.jpg",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      position: "HR of Pixis",
      quote:
        "Upfount completely changed our hiring game. We were drowning in resumes—now we just get top-ranked, interview-ready candidates with real soft skill insights. Saved us hours every week.",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 3,
      name: "Michael Chen",
      position: "Founder of Pixis",
      quote:
        "Upfount completely changed our hiring game. We were drowning in resumes—now we just get top-ranked, interview-ready candidates with real soft skill insights. Saved us hours every week.",
      image: "https://randomuser.me/api/portraits/men/22.jpg",
    },
    {
      id: 4,
      name: "Emily Rodriguez",
      position: "Director of Pixis",
      quote:
        "Upfount completely changed our hiring game. We were drowning in resumes—now we just get top-ranked, interview-ready candidates with real soft skill insights. Saved us hours every week.",
      image: "https://randomuser.me/api/portraits/women/63.jpg",
    },
  ];

  // Duplicate reviews for seamless looping
  const duplicatedReviews = [...reviews, ...reviews, ...reviews];

  return (
    <div>
      <div className="max-w-[98vw] mx-auto py-10">
        <div className="flex justify-center items-center flex-col">
          <div className="rounded-full text-center border-2 w-[190px] p-[8px]">
            Customer Reviews
          </div>
          <h2 className="text-[48px] font-semibold my-[12px] text-[#27272A]text-center">
            Trusted by Teams
          </h2>
          <p className="text-center text-[#52525B]">
            See how our platforms has helped companies <br /> hired right
            candidates.
          </p>
        </div>

        {/* Reviews section with blurred edges */}
        <div className="relative mt-[60px] bg-[#F6F9FF] py-[54px] overflow-hidden">
          {/* Left blur gradient */}
          <div className="absolute left-0 top-0 h-full w-24 z-10 bg-gradient-to-r from-[#F6F9FF] to-transparent pointer-events-none" />

          {/* Right blur gradient */}
          <div className="absolute right-0 top-0 h-full w-24 z-10 bg-gradient-to-l from-[#F6F9FF] to-transparent pointer-events-none" />

          <div className="animate-infinite-scroll flex space-x-[37px] w-max">
            {duplicatedReviews.map((review, i) => (
              <div key={`${review.id}-${i}`} className="flex-shrink-0">
                <div className="bg-white p-[24px] w-[300px] h-[280px] rounded-md shadow-md flex flex-col">
                  <div className="flex-grow">
                    <p className="text-[#52525B] font-[14px]">"{review.quote}"</p>
                  </div>
                  <div className="flex items-center">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="aspect-square h-[44px] mr-[18px] rounded-full object-cover"
                    />
                    <div>
                      <div className="text-[14px] font-semibold">
                        {review.name}
                      </div>
                      <div className="text-[14px]">{review.position}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style >{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / ${reviews.length}));
          }
        }
        .animate-infinite-scroll {
          animation: scroll ${20 * reviews.length}s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default TeamSection;