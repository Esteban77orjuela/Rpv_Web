// Grilla de todos los ministerios desde data/ministries.ts
import { MinistryCard } from "@/components/ministries/MinistryCard";
import { ALL_MINISTRIES } from "@/data/ministries";

export function MinistriesGrid() {
  return (
    <section className="py-20 bg-muted/10 border-t border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ALL_MINISTRIES.map((ministry, index) => (
            <MinistryCard key={ministry.id} ministry={ministry} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
