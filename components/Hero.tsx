export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-green-50 via-green-100 to-white py-24">
      <div className="max-w-7xl mx-auto px-8">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left */}
          <div>

            {/* Logo */}
            <img
              src="/logo/logo.jpeg"
              alt="Nature Bowl Logo"
              className="w-40 rounded-2xl shadow-lg mb-8"
            />

            {/* Badge */}
            <div className="inline-flex items-center bg-green-100 text-green-700 px-5 py-2 rounded-full font-semibold mb-6">
              🌿 Healthy • Fresh • Homemade
            </div>

            <h1 className="text-6xl lg:text-7xl font-extrabold text-green-700 leading-tight">
              Nature Bowl
            </h1>

            <h2 className="text-4xl font-bold mt-5 leading-tight">
              Healthy Meals
              <br />
              Prepared Fresh Everyday
            </h2>

            <p className="mt-8 text-gray-600 text-lg leading-9">
              🥗 Fresh Ingredients
              <br />
              💚 Balanced Nutrition
              <br />
              🍱 Homemade Meals
              <br />
              🚚 Daily Delivery Available
            </p>

            <div className="mt-12 flex gap-5 flex-wrap">

              <a href="#weekly" className="bg-green-600 hover:bg-green-700 hover:scale-105 transition duration-300 text-white px-10 py-4 rounded-xl text-lg font-semibold shadow-lg">
                Order Now
              </a>

              <a
                href="#weekly"
                className="border-2 border-green-600 text-green-700 hover:bg-green-100 hover:scale-105 transition duration-300 px-10 py-4 rounded-xl text-lg font-semibold"
              >
                Weekly Menu
              </a>

            </div>

          </div>

          {/* Right */}

          <div className="flex justify-center">

            <img
              src="/images/foods/monday.jpg"
              alt="Nature Bowl"
              className="w-full max-w-2xl rounded-[40px] shadow-2xl hover:scale-105 transition duration-500"
            />

          </div>

        </div>

      </div>
    </section>
  );
}