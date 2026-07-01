import { categories } from "../data/categories";

export default function Categories() {
  return (
    <section className="bg-white py-8 shadow-sm">
      <div className="max-w-6xl mx-auto px-6">

        <div className="flex justify-center gap-4 flex-wrap">

          {categories.map((item) => (
            <a
              key={item.id}
              href={item.link}
              className="
                px-6
                py-3
                rounded-full
                bg-green-100
                text-green-700
                font-semibold
                hover:bg-green-600
                hover:text-white
                transition
              "
            >
              {item.name}
            </a>
          ))}

        </div>

      </div>
    </section>
  );
}