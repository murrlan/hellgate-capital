type FeatureBlockProps = {
  title: string;
  description: string;
};

export default function FeatureBlock({ title, description }: FeatureBlockProps) {
  return (
    <div className="border-t border-gold/40 pt-8 md:border-t-0 md:border-l md:pl-8 md:first:border-l-0 md:first:pl-0">
      <h3 className="mb-3 text-lg font-semibold text-crimson">{title}</h3>
      <p className="text-black/80">{description}</p>
    </div>
  );
}
