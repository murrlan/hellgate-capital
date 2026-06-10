type TeamCardProps = {
  name: string;
  title: string;
};

export default function TeamCard({ name, title }: TeamCardProps) {
  return (
    <div className="border border-black/10 bg-white p-6">
      <p className="mb-1 text-lg font-medium text-black">{name}</p>
      <p className="text-sm text-crimson">{title}</p>
    </div>
  );
}
