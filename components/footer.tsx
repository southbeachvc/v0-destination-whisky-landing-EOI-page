import { Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="text-primary-foreground py-16 bg-foreground">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-4">Destination Whisky</h3>
            <p className="opacity-90 leading-relaxed">
              Discover exceptional whisky distilleries, bars, events and festivals, and products in Asia Pacific. 
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3 opacity-90">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4" />
                <span>whiskylistguy@gmail.com</span>
              </div>
              
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                <span>Sydney / Tokyo </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow the Whisky Journey</h4>
            <p className="opacity-90 leading-relaxed">
              Stay connected for updates on new arrivals, tasting notes, and exclusive events for our community.
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center opacity-75">
          <p>© 2025 Destination Whisky. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
