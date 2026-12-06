
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

function HeroSection() {
    return (
        <section className="relative overflow-hidden border-b-[3px] border-ink">
            <div
                className="absolute inset-0 bg-grid opacity-[0.06]"
                aria-hidden
            />

            <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 md:px-8 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:py-20">
                <div>
                    <h1 className="display text-[clamp(3.2rem,9vw,8.5rem)] font-bold">
                        Your next
                        <br />
                        <span className="inline-block -rotate-2 border-[3px] border-ink bg-yellow px-3 shadow-hard">
                            job
                        </span>{" "}
                        is
                        <br />
                        out <span className="text-cobalt">there.</span>
                    </h1>

                    <p className="mt-6 max-w-lg text-lg font-semibold">
                        Real roles with real salaries, from companies that actually reply. No ghost jobs, no
                        recruiter spam.
                    </p>

                    <Link
                        href="/jobs"
                        className="mt-8 inline-flex items-center gap-2 border-[3px] border-ink bg-cobalt px-6 py-3 font-bold text-white shadow-hard transition-transform hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                    >
                        Browse jobs
                        <ArrowRight strokeWidth={3} />
                    </Link>
                </div>

                <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
                    <div
                        className="absolute -left-6 top-10 h-24 w-24 rounded-full border-[3px] border-ink bg-cobalt"
                        aria-hidden
                    />

                    <div
                        className="absolute -right-3 -top-3 h-20 w-20 border-[3px] border-ink bg-orange [clip-path:polygon(0_0,100%_0,100%_100%)]"
                        aria-hidden
                    />

                    <Image
                        src="/assets/hero-candidate.jpg"
                        alt="Candidate holding a laptop"
                        width={1024}
                        height={1280}
                        priority
                        className="relative ml-6 aspect-[4/5] w-full border-[3px] border-ink bg-yellow object-cover shadow-hard-xl"
                    />
                </div>
            </div>
        </section>
    );
}

export default HeroSection;
