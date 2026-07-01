import Image from "next/image";

interface MenuCardProps {
  item: {
    day: string;
    chinese: string;
    food: string;
    chineseFood: string;
    image: string;
    price: number;
    sides: string[];
  };
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <div className="bg-green-50 rounded-2xl shadow-md overflow-hidden">

      <Image
        src={item.image}
        alt={item.food}
        width={500}
        height={300}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <h2 className="text-2xl font-bold text-green-700">
          {item.day}
        </h2>

        <p className="text-gray-500">
          {item.chinese}
        </p>

        <h3 className="mt-3 text-xl font-bold">
          {item.food}
        </h3>

        <p className="text-gray-600">
          {item.chineseFood}
        </p>

        <ul className="mt-3 space-y-1">
          {item.sides.map((side, index) => (
            <li key={index}>
              • {side}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex justify-between items-center">
          <span className="text-3xl font-bold text-green-700">
            RM{item.price}
          </span>

          <button className="bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700">
            Order
          </button>
        </div>

      </div>
    </div>
  );
}