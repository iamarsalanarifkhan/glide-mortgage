"use client";

import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { IconChevronDown } from "@tabler/icons-react";
import { goldButton } from "@/lib/button-styles";

export function NavbarDemo() {
  const navItems = [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about-us" },
    { name: "Mortgage Calculator", link: "/calculator" },
    {
      name: "Mortgage Products",
      link: "/products",
      children: [
        { name: "New Mortgage", link: "/products/new-mortgage" },
        {
          name: "Mortgage Buyout & Refinance",
          link: "/products/mortgage-buyout-refinance",
        },
        {
          name: "Non-Resident Mortgage",
          link: "/products/non-resident-mortgage",
        },
        {
          name: "Equity Release",
          link: "/products/equity-release",
        },
        {
          name: "Handover Finance",
          link: "/products/handover-finance",
        },
      ],
    },
    { name: "Blog", link: "/blog" },
    { name: "FAQs", link: "/faqs" },
    { name: "Contact Us", link: "/contact-us" },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const pathname = usePathname();
  const isBlogDetail = pathname.startsWith("/blog/");

  return (
    <header className="relative w-full">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody className={isBlogDetail ? "bg-brand-950" : ""}>
          <NavbarLogo />

          <NavItems items={navItems} />

          <NavbarButton
            as={Link}
            href="/contact-us"
            variant="primary"
            className={goldButton}
          >
            Talk to an Advisor
          </NavbarButton>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav className={isBlogDetail ? "bg-brand-950" : ""}>
          <MobileNavHeader>
            <NavbarLogo />

            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => (
              <div key={`mobile-link-${idx}`} className="w-full">
                <Link
                  href={item.link}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="relative inline-flex items-center gap-1 text-white/90 hover:text-gold"
                >
                  <span className="block">{item.name}</span>

                  {item.children && <IconChevronDown size={16} />}
                </Link>

                {item.children && (
                  <div className="mt-2 flex flex-col gap-2 border-l border-brand-700 pl-4">
                    {item.children.map((child) => (
                      <Link
                        key={child.link}
                        href={child.link}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-sm text-white/70 hover:text-gold"
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <NavbarButton
              as={Link}
              href="/contact-us"
              onClick={() => setIsMobileMenuOpen(false)}
              variant="primary"
              className={`${goldButton} w-full`}
            >
              Talk to an Advisor
            </NavbarButton>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </header>
  );
}
