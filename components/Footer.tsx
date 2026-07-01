export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-green-800 text-white py-20"
    >
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-3 gap-12">

        {/* Restaurant */}

        <div>

          <h2 className="text-3xl font-bold mb-5">
            Nature Bowl
          </h2>

          <p className="text-green-100 leading-8">
            Healthy homemade meals prepared fresh every day.
          </p>

          <div className="mt-8">

            <a
              href="https://wa.me/60123456789"
              target="_blank"
              className="bg-white text-green-700 px-6 py-3 rounded-xl font-semibold inline-block hover:bg-green-100"
            >
              WhatsApp Order
            </a>

          </div>

        </div>

        {/* Business Hours */}

        <div>

          <h3 className="text-2xl font-bold mb-5">
            Business Hours
          </h3>

          <ul className="space-y-3 text-green-100">

            <li>Monday - Friday</li>

            <li>10:00 AM - 7:00 PM</li>

            <li>Saturday</li>

            <li>10:00 AM - 4:00 PM</li>

            <li>Sunday Closed</li>

          </ul>

        </div>

        {/* Contact */}

        <div>

          <h3 className="text-2xl font-bold mb-5">
            Contact
          </h3>

          <div className="space-y-3 text-green-100">

            <p>📍 Nature Bowl, Miri</p>

            <p>📞 +60 12-345 6789</p>

            <p>📧 hello@naturebowl.com</p>

            <p>🚚 Delivery Available</p>

          </div>

        </div>

      </div>

      <div className="border-t border-green-700 mt-16 pt-8 text-center text-green-200">

        © 2026 Nature Bowl.
        All Rights Reserved.

      </div>

    </footer>
  );
}