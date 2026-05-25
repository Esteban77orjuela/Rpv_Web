// Siguientes pasos (/pasos): bautismo, grupos, servir, etc.
import { NextStepsFlow } from "@/components/next-steps/NextStepsFlow";

export function NextSteps() {
  return (
    <div className="w-full min-h-screen bg-background relative flex items-center justify-center pt-20">
      <div className="absolute top-1/2 left-1/2 w-full max-w-[800px] h-full min-h-[500px] md:h-[500px] bg-accent/5 rounded-full blur-[150px] -z-10 -translate-x-1/2 -translate-y-1/2" />
      <NextStepsFlow />
    </div>
  );
}
