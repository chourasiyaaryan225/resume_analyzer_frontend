
import { Target, Lightbulb, TrendingUp } from "lucide-react";

export default function PromotionSection() {
  return (
    <div className="flex flex-none flex-col items-center justify-center py-8 sm:py-10 lg:min-h-0 lg:flex-1 lg:py-0">
      <div className="w-full max-w-2xl text-center">
        <h1 className="animate-welcome-title text-2xl font-bold leading-tight tracking-tight text-text-primary sm:text-3xl lg:text-4xl">
          Stop Guessing.
          <span className="block text-primary">
            Start Applying with Confidence.
          </span>
        </h1>

        <p className="animate-welcome-subtitle mx-auto mt-3 max-w-xl text-sm leading-6 text-text-secondary sm:text-base">
          Discover your resume's true potential. Get your ATS score,
          identify missing skills, and uncover exactly what you need
          to improve before applying.
        </p>
      </div>

      {/* Key Benefits */}
      <div className="mt-6 grid w-full max-w-xl grid-cols-3 gap-3 sm:mt-8 sm:gap-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary sm:h-11 sm:w-11">
            <Target size={21} />
          </div>
          <span className="text-xs font-medium text-text-primary sm:text-sm">
            ATS Compatibility
          </span>
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-violet-soft text-accent-violet sm:h-11 sm:w-11">
            <Lightbulb size={21} />
          </div>
          <span className="text-xs font-medium text-text-primary sm:text-sm">
            Skill Gap Analysis
          </span>
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-gold-soft text-accent-gold sm:h-11 sm:w-11">
            <TrendingUp size={21} />
          </div>
          <span className="text-xs font-medium text-text-primary sm:text-sm">
            Actionable Insights
          </span>
        </div>
      </div>
    </div>
  );
}
