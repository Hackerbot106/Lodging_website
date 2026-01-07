import { Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export const MobileCTABar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-3 z-40 lg:hidden shadow-lg">
      <div className="flex gap-3">
        <Button variant="cta" size="lg" className="flex-1" asChild>
          <a href="#accommodations" className="flex items-center justify-center gap-2">
            <Calendar className="w-4 h-4" />
            Book Now
          </a>
        </Button>
        <Button variant="amber" size="lg" className="flex-1" asChild>
          <a href="tel:+15551234567" className="flex items-center justify-center gap-2">
            <Phone className="w-4 h-4" />
            Call
          </a>
        </Button>
      </div>
    </div>
  );
};
