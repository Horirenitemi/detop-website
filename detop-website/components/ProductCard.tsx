interface ProductCardProps {
  name: string;
  description: string;
  imageUrl: string;
}

export default function ProductCard({ name, description, imageUrl }: ProductCardProps) {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition p-4 bg-white">
      <img
        src={imageUrl}
        alt={name}
        className="w-full h-40 object-cover rounded"
      />
      <h3 className="mt-4 text-xl font-semibold">{name}</h3>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  );
}
