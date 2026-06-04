// Planifica tu visita (/visita)
import { VisitHeader } from "@/components/visit/VisitHeader";
import { ServiceTimes } from "@/components/visit/ServiceTimes";
import { WhatToExpect } from "@/components/visit/WhatToExpect";
import { KidsMinistry } from "@/components/visit/KidsMinistry";
import { VisitFAQ } from "@/components/visit/VisitFAQ";
import { VisitForm } from "@/components/visit/VisitForm";
import { SEO } from "@/components/layout/SEO";

export function Visit() {
  return (
    <div className="w-full min-h-screen bg-background">
      <SEO
        title="Planifica tu Visita"
        description="Prepárate para tu primera visita a RPV. Horarios, qué esperar y cómo llegar. Domingos 10:00 AM — Trans. 72F Bis # 40-26 Sur."
      />
      <VisitHeader />
      <ServiceTimes />
      <WhatToExpect />
      <KidsMinistry />
      <VisitFAQ />
      <VisitForm />
    </div>
  );
}
