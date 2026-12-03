import { useState, useRef, useEffect } from "react"
import { Link } from "react-router-dom"

const PRODUCTS = [
  { label: "SaaS billing visibility", to: "/products/saas-billing-visibility" },
]

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 6l4 4 4-4" />
    </svg>
  )
}

function useMinWidth(px: number) {
  const query = `(min-width: ${px}px)`
  const [matches, setMatches] = useState(() =>
    typeof window === "undefined" ? true : window.matchMedia(query).matches,
  )

  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [query])

  return matches
}

function ContactMenu({
  open,
  align,
  onToggle,
}: {
  open: boolean
  align: "left" | "right"
  onToggle: () => void
}) {
  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="contact-menu"
        onClick={onToggle}
        className="text-sm text-foreground-muted transition-colors hover:text-foreground"
      >
        Contact
      </button>
      {open && (
        <div
          id="contact-menu"
          aria-label="Contact"
          className={`absolute top-full z-50 mt-2 w-72 rounded-lg border border-border bg-background p-4 shadow-lg ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          <p className="text-xs font-medium uppercase tracking-widest text-foreground-muted">
            Contact
          </p>
          <p className="mt-3 text-sm font-medium text-foreground">
            {CONTACT.name}
          </p>
          <a
            href={CONTACT.mapHref}
            target="_blank"
            rel="noreferrer"
            className="mt-2 block text-sm leading-relaxed text-foreground-muted transition-colors hover:text-foreground"
          >
            {CONTACT.street}
            <br />
            {CONTACT.city}
          </a>
          <a
            href={CONTACT.phoneHref}
            className="mt-2 block text-sm text-foreground-muted transition-colors hover:text-foreground"
          >
            {CONTACT.phone}
          </a>
          <a
            href={CONTACT.emailHref}
            className="mt-1 block text-sm text-foreground-muted transition-colors hover:text-foreground"
          >
            {CONTACT.email}
          </a>
        </div>
      )}
    </div>
  )
}

const CONTACT = {
  name: "Haderach LLC",
  street: "1401 21st St, Ste R",
  city: "Sacramento, CA 95811",
  phone: "(707) 600-6238",
  phoneHref: "tel:+17076006238",
  email: "hello@haderach.ai",
  emailHref: "mailto:hello@haderach.ai",
  mapHref:
    "https://maps.google.com/?q=1401+21st+St,+Ste+R,+Sacramento,+CA+95811",
}

export function MarketingNav({
  onSignIn,
  showInvestors = false,
}: {
  onSignIn?: () => void
  showInvestors?: boolean
}) {
  const [productsOpen, setProductsOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const desktopNav = useMinWidth(640)
  const menuRef = useRef<HTMLElement>(null)

  useEffect(() => {
    function closeMenus() {
      setProductsOpen(false)
      setContactOpen(false)
    }
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        closeMenus()
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeMenus()
    }
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKey)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKey)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center px-8"
        ref={menuRef}
      >
        <Link to="/" className="shrink-0">
          <img
            className="h-10 w-auto"
            src="/assets/landing/logo_lockup.svg"
            alt="Haderach"
          />
        </Link>

        <div className="hidden flex-1 items-center justify-center gap-6 sm:flex">
          <div className="relative">
            <button
              type="button"
              aria-expanded={productsOpen}
              aria-haspopup="true"
              onClick={() => {
                setProductsOpen(!productsOpen)
                setContactOpen(false)
              }}
              className="inline-flex items-center gap-1 text-sm text-foreground-muted transition-colors hover:text-foreground"
            >
              Products
              <ChevronDown
                className={`transition-transform ${productsOpen ? "rotate-180" : ""}`}
              />
            </button>
            {productsOpen && (
              <div className="absolute left-0 top-full mt-2 w-56 rounded-lg border border-border bg-background p-2 shadow-lg">
                <p className="px-3 py-1.5 text-xs font-medium uppercase tracking-widest text-foreground-muted">
                  Products
                </p>
                {PRODUCTS.map((product) => (
                  <Link
                    key={product.label}
                    to={product.to}
                    onClick={() => setProductsOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent"
                  >
                    {product.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/team"
            className="text-sm text-foreground-muted transition-colors hover:text-foreground"
          >
            Team
          </Link>
          <Link
            to="/blog"
            className="text-sm text-foreground-muted transition-colors hover:text-foreground"
          >
            Blog
          </Link>
          <Link
            to="/careers"
            className="text-sm text-foreground-muted transition-colors hover:text-foreground"
          >
            Careers
          </Link>
          {desktopNav && (
            <ContactMenu
              open={contactOpen}
              align="left"
              onToggle={() => {
                setContactOpen(!contactOpen)
                setProductsOpen(false)
              }}
            />
          )}
        </div>

        <div className="ml-auto flex items-center gap-4 sm:ml-0">
          {!desktopNav && (
            <ContactMenu
              open={contactOpen}
              align="right"
              onToggle={() => {
                setContactOpen(!contactOpen)
                setProductsOpen(false)
              }}
            />
          )}
          {showInvestors && (
            <Link
              to="/investors"
              className="text-sm text-foreground-muted transition-colors hover:text-foreground"
            >
              Investors
            </Link>
          )}
          {onSignIn ? (
            <button
              onClick={onSignIn}
              className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
            >
              Sign in
            </button>
          ) : (
            <span className="text-sm text-foreground-muted">Signed in</span>
          )}
        </div>
      </nav>
    </header>
  )
}
