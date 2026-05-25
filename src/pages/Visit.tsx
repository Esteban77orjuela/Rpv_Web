// Planifica tu visita (/visita)
import { VisitHeader } from "@/components/visit/VisitHeader";
import { ServiceTimes } from "@/components/visit/ServiceTimes";
import { WhatToExpect } from "@/components/visit/WhatToExpect";
import { KidsMinistry } from "@/components/visit/KidsMinistry";
import { VisitFAQ } from "@/components/visit/VisitFAQ";
import { VisitForm } from "@/components/visit/VisitForm";

export function Visit() {
  return (
    <div className="w-full min-h-screen bg-background">
      <VisitHeader />
      <ServiceTimes />
      <WhatToExpect />
      <KidsMinistry />
      <VisitFAQ />
      <VisitForm />
    </div>
  );
}
