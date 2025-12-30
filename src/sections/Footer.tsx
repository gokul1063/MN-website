import React from "react";

const Footer: React.FC = () => {
  return (
    <footer
      className="pt-24 pb-12"
      style={{ backgroundColor: "#F5F3F0" }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">

          {/* COLUMN 1 */}
          <div>
            <h4 className="text-sm font-semibold text-[#2C2C2C]">
              Company
            </h4>
            <ul className="mt-6 space-y-3 text-sm text-[#5A5A5A]">
              <li>About us</li>
              <li>Leadership</li>
              <li>Careers</li>
              <li>News & Media</li>
              <li>Sustainability</li>
            </ul>
          </div>

          {/* COLUMN 2 */}
          <div>
            <h4 className="text-sm font-semibold text-[#2C2C2C]">
              Solutions
            </h4>
            <ul className="mt-6 space-y-3 text-sm text-[#5A5A5A]">
              <li>Power Electronics</li>
              <li>Industrial Automation</li>
              <li>Embedded Systems</li>
              <li>Energy Management</li>
              <li>Digital Services</li>
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div>
            <h4 className="text-sm font-semibold text-[#2C2C2C]">
              Industries
            </h4>
            <ul className="mt-6 space-y-3 text-sm text-[#5A5A5A]">
              <li>Medical</li>
              <li>Energy & Utilities</li>
              <li>Aerospace & Defense</li>
              <li>Transportation</li>
              <li>Manufacturing</li>
            </ul>
          </div>

          {/* COLUMN 4 */}
          <div>
            <h4 className="text-sm font-semibold text-[#2C2C2C]">
              Resources
            </h4>
            <ul className="mt-6 space-y-3 text-sm text-[#5A5A5A]">
              <li>Documentation</li>
              <li>White papers</li>
              <li>Case studies</li>
              <li>Certifications</li>
              <li>Support</li>
            </ul>
          </div>

          {/* COLUMN 5 */}
          <div>
            <h4 className="text-sm font-semibold text-[#2C2C2C]">
              Legal
            </h4>
            <ul className="mt-6 space-y-3 text-sm text-[#5A5A5A]">
              <li>Privacy policy</li>
              <li>Terms of use</li>
              <li>Cookie settings</li>
              <li>Compliance</li>
              <li>Accessibility</li>
            </ul>
          </div>
        </div>

        {/* DIVIDER */}
        <div
          className="my-12 h-px w-full"
          style={{ backgroundColor: "#E8E5E0" }}
        />

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-sm text-[#6B6260]">

          <p>
            © {new Date().getFullYear()} Your Company Name. All rights reserved.
          </p>

          <p className="max-w-3xl">
            All product names, trademarks, and registered trademarks are
            property of their respective owners. Information on this website
            is provided for general informational purposes only and is subject
            to change without notice.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;

