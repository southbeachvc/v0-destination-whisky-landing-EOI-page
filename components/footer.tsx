import { Mail, MapPin } from "lucide-react"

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
            <h4 className="font-semibold mb-4">Follow the Whisky Destination Journey</h4>
            <p className="opacity-90 leading-relaxed">
              Stay connected for updates on our launch, industry notes, and exclusive events for our community - Follow{" "}
              <a
                href="https://www.instagram.com/whiskylistguy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 underline transition-colors"
              >
                @WhiskyListGuy
              </a>{" "}
              on Instagram and Subscribe to{" "}
              <a
                href="https://www.youtube.com/@WhiskyListGuy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                @WhiskyListGuy YouTube Channel
              </a>
              .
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
