import { FeatureItem } from "./FeatureItem";
import { features } from "./data";

export function Features() {
  return (
    <section id="features" className="mx-auto grid max-w-[1360px] gap-12 px-6 py-24 md:grid-cols-3 md:px-10">
      {features.map((feature) => (
        <FeatureItem key={feature.title} {...feature} />
      ))}
    </section>
  );
}