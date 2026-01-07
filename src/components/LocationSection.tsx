import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export const LocationSection = () => {
  return (
    <section id="location" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-section text-primary mb-4">
            Find Us
          </h2>
          <p className="font-body text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Just 15 minutes from Yellowstone's North Entrance in Gardiner, Montana.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="aspect-[4/3] rounded-lg overflow-hidden shadow-card"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d45559.76869582974!2d-110.73095565!3d45.0328776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x534fe44c4363eb73%3A0x4dd4e4b99be3fc63!2sGardiner%2C%20MT%2059030!5e0!3m2!1sen!2sus!4v1704556789012!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Yellowstone Rustic Lodge Location"
            />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/30 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-cta" />
                </div>
                <div>
                  <h4 className="font-heading text-lg text-primary mb-1">Address</h4>
                  <p className="font-body text-body text-muted-foreground">
                    123 Lodge Road<br />
                    Gardiner, MT 59030
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/30 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-cta" />
                </div>
                <div>
                  <h4 className="font-heading text-lg text-primary mb-1">Phone</h4>
                  <a href="tel:+15551234567" className="font-body text-body text-cta hover:underline">
                    (555) 123-4567
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/30 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-cta" />
                </div>
                <div>
                  <h4 className="font-heading text-lg text-primary mb-1">Email</h4>
                  <a href="mailto:stay@rusticlodge.com" className="font-body text-body text-cta hover:underline">
                    stay@rusticlodge.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/30 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-cta" />
                </div>
                <div>
                  <h4 className="font-heading text-lg text-primary mb-1">Grill Hours</h4>
                  <p className="font-body text-body text-muted-foreground">
                    Breakfast: 7am - 10am<br />
                    Dinner: 5pm - 10pm
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button variant="cta" size="lg" asChild>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                  Get Directions
                </a>
              </Button>
              <Button variant="amber" size="lg" asChild>
                <a href="tel:+15551234567">
                  Call Now
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
