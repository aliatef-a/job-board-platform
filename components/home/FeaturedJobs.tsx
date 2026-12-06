import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { JobsData } from "@/data";

function FeaturedJobs() {
  const featuredJobs = JobsData.slice(0, 4);

  return (
    <section className="border-b-[3px] border-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
        <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between md:mb-10">
          <div>
            <p className="label-mono mb-3 inline-flex items-center gap-2">
              <span className="h-2 w-2 bg-orange" aria-hidden />
              Hand-picked opportunities
            </p>
            <h2 className="display text-4xl font-bold sm:text-5xl">
              Featured <span className="text-cobalt">jobs</span>
            </h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/jobs">
              View all jobs <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 md:gap-6">
          {featuredJobs.map((job) => (
          <Link
            href={`/jobs/${job.id}`}
            key={job.id}
            className="group border-[3px] border-ink bg-card p-5 shadow-hard-sm transition-[transform,box-shadow,background-color] hover:-translate-y-1 hover:bg-yellow hover:shadow-hard focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-cobalt sm:p-6"
          >
            <div className="flex min-h-28 items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="label-mono text-muted-foreground">
                  {job.company} <span aria-hidden>·</span> {job.posted}
                </p>
                <h3 className="display mt-3 text-2xl font-bold leading-tight sm:text-3xl">
                  {job.title}
                </h3>
              </div>
              <span className="shrink-0 border-2 border-ink bg-yellow px-2 py-1 font-mono text-[0.65rem] font-bold uppercase text-ink group-hover:bg-card">
                {job.type}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="hidden shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:block"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-ink/40 bg-background/70 px-2 py-1 font-mono text-[0.65rem] font-semibold uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink/30 pt-4 font-mono text-xs font-semibold uppercase sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-4" />
                {job.location}
              </span>
              <span className="font-bold">{job.salary}</span>
            </div>
          </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedJobs;