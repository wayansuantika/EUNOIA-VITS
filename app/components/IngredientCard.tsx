type IngredientCardProps = {
  title: string;
  items: string[];
};

export default function IngredientCard({ title, items }: IngredientCardProps) {
  return (
    <div className="card-surface rounded-2xl p-6">
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
