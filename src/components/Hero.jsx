import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="py-20 bg-linear-to-b from-background to-muted/30">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-block px-4 py-2 bg-[#11C1D4]/10 rounded-full">
              <span className="text-[#11C1D4] font-semibold text-sm">
                Welcome to BlogA
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Stories That
              <span className="block bg-linear-to-r from-[#11C1D4] to-[#119ad4] bg-clip-text text-transparent">
                Inspire & Inform
              </span>
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed">
              Discover insightful articles on technology, design, and
              productivity. Join our community of curious minds and stay ahead
              of the curve.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-[#11C1D4] hover:bg-[#119ad4] group flex rounded-xl p-2 px-3 items-center cursur-pointer text-white font-semibold">
                Start Reading
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                size="lg"
                variant="outline"
                className="border-[#119ad4] text-[#119ad4] hover:bg-primary/10 cursor-pointer font-semibold"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-liner-to-tr from-[#119ad4]/20 to-acc[#119ad4]ent/20 rounded-3xl blur-3xl"></div>
            <img
              src="https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
              alt="Person writing on laptop in bright workspace"
              className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
