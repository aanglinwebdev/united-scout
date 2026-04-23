import Hero from "../components/Hero";
import FeaturedComparisonCard from "../components/FeaturedComparisonCard";

export default function Home() {
  const featured = [
    {
      title: "Mainoo vs Wharton",
      description:
        "Compare press resistance, passing security, and creativity in a control-focused midfield pairing debate.",
    },
    {
      title: "Mainoo vs Anderson",
      description:
        "See which midfielder offers more defensive intensity and all-action output next to United's current options.",
    },
    {
      title: "Casemiro vs Ugarte",
      description:
        "Assess ball-winning profile, duel strength, and defensive security between two destroyer-type midfielders.",
    },
  ];

  return (
    <div className="space-y-12">
      <Hero />

      <section>
      
        <div className="mb-6">
          <h2 className="text-3xl font-bold">Featured Comparisons</h2>
          <p className="text-neutral-400 mt-2">
            Quick debate-ready matchups for your next thread or scouting post.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {featured.map((item) => (
            <FeaturedComparisonCard
              key={item.title}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </section>
    </div>
  );
}