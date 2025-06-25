export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-border">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Shop
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Leading online store with a diverse range of high-quality
              products.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-base font-medium text-gray-900 dark:text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a
                  href="/about"
                  className="hover:text-primary-600 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-primary-600 transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  className="hover:text-primary-600 transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-base font-medium text-gray-900 dark:text-white">
              Categories
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a
                  href="/products?category=phones"
                  className="hover:text-primary-600 transition-colors"
                >
                  Phones
                </a>
              </li>
              <li>
                <a
                  href="/products?category=laptops"
                  className="hover:text-primary-600 transition-colors"
                >
                  Laptops
                </a>
              </li>
              <li>
                <a
                  href="/products?category=accessories"
                  className="hover:text-primary-600 transition-colors"
                >
                  Accessories
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-base font-medium text-gray-900 dark:text-white">
              Contact Information
            </h4>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p>📧 support@shop.com</p>
              <p>📞 +84 123 456 789</p>
              <p>📍 Hanoi, Vietnam</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            © 2024 Shop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
