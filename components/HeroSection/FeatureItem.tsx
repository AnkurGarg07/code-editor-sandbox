export function FeatureItem({ title, text }: { title: string; text: string }) {
  return (
    <article className="border-t-2 border-current pt-6">
      <h2 className="mb-3 text-3xl font-bold tracking-tight">{title}</h2>
      <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">{text}</p>
    </article>
  );
}