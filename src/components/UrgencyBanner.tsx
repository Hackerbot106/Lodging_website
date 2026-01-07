import { Flame } from "lucide-react";

export const UrgencyBanner = () => {
  return (
    <section className="py-4 bg-secondary/30 border-y border-border">
      <div className="container mx-auto">
        <div className="flex items-center justify-center gap-3 text-center">
          <Flame className="w-5 h-5 text-cta flex-shrink-0" />
          <p className="font-body text-body font-medium text-foreground">
            <span className="text-cta font-semibold">Peak season bookings filling fast</span> — Reserve your stay today
          </p>
        </div>
      </div>
    </section>
  );
};
