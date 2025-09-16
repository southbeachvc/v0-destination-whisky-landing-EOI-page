import { Card, CardContent } from "@/components/ui/card"

export function DiscoverySection() {
  const discoveries = [
    {
      title: "Whisky Distilleries",
      description:
        "Explore innovative distilleries across Japan, Australia, Taiwan, India, Korea, and China, each crafting unique expressions that reflect their local terroir and traditions.",
      image: "/asian-whisky-distillery-with-traditional-architecture.jpg",
    },
    {
      title: "Whisky Bars",
      description:
        "Discover Asia's most innovative whisky bars, where expert bartenders craft exceptional experiences and showcase rare bottles from across the continent.",
      image: "/modern-asian-whisky-bar-with-extensive-collection.jpg",
    },
    {
      title: "Whisky Events",
      description:
        "Join exclusive whisky festivals, intimate tastings, distillery tours, and product launches that celebrate both traditional craftsmanship and modern innovation.",
      image: "/chichibu-whisky-festival-crowd-tasting-japanese-whisky.jpg",
    },
  ]

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold mb-6 text-balance">
            Discover Your Whisky Adventure
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            From the innovative distilleries of Asia, explore whiskies that capture the essence of their origins.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {discoveries.map((item, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
              <div className="aspect-[4/3] overflow-hidden rounded-t-lg">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-semibold text-xl mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
