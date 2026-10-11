import Image from "next/image";

const trustedBrands = [
  // Row 1
  { id: 1, name: "Havells", logo: "/images/brands/havells.png" },
  { id: 2, name: "Schneider Electric", logo: "/images/brands/schneider.png" },
  { id: 3, name: "Legrand", logo: "/images/brands/legrand.png" },
  { id: 4, name: "Siemens", logo: "/images/brands/siemens.png" },
  { id: 5, name: "Polycab", logo: "/images/brands/polycab.png" },
  { id: 6, name: "Anchor", logo: "/images/brands/anchor.png" },
  { id: 7, name: "Finolex", logo: "/images/brands/finolex.png" },
  // Row 2
  { id: 8, name: "ABB", logo: "/images/brands/abb.png" },
  { id: 9, name: "Crompton", logo: "/images/brands/crompton.png" },
  { id: 10, name: "Philips", logo: "/images/brands/philips.png" },
  { id: 11, name: "Orient", logo: "/images/brands/orient.png" },
  { id: 12, name: "KEI", logo: "/images/brands/kei.png" },
  { id: 13, name: "L&T", logo: "/images/brands/lnt.png" },
  { id: 14, name: "RR Kabel", logo: "/images/brands/rrkabel.png" },
];
const row1 = trustedBrands.slice(0, 7);
const row2 = trustedBrands.slice(7);

const BrandCard = ({ brand }: { brand: (typeof trustedBrands)[number] }) => (
  <div
    className="
      flex
      h-[72px]
      shrink-0
      items-center
      justify-center
      rounded-xl
      bg-brand-white
      px-8
      shadow-sm
      sm:h-[80px]
      sm:rounded-2xl
      sm:px-10
      lg:h-[88px]
    "
  >
    {/* 
      Replace the span below with an <Image /> tag once you add
      actual logo files to /public/images/brands/
      
      Example:
      <Image
        src={brand.logo}
        alt={brand.name}
        width={120}
        height={40}
        className="h-8 w-auto object-contain sm:h-10"
      />
    */}
    <span
      className="
        select-none
        whitespace-nowrap
        text-center
        text-[13px]
        font-bold
        tracking-tight
        text-brand-green-dark
        sm:text-[14px]
        lg:text-[15px]
      "
    >
      {brand.name}
    </span>
  </div>
);

export default function TrustedBySection() {
  return (
    <section className="bg-brand-green py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2
            className="
              text-[36px]
              font-semibold
              leading-[1.08]
              text-brand-white
              sm:text-[46px]
              lg:text-[56px]
            "
          >
             Most Trusted Manufacturers
          </h2>

          <p
            className="
              mt-5
              body-xl
              text-brand-white/60
              lg:mt-6
            "
          >
            Quality begins with choosing the right manufacturer. We proudly
            partner with internationally recognized brands known for engineering
            excellence, product innovation, and consistent quality. By sourcing
            products from leading global manufacturers
          </p>
        </div>

        {/* Scrolling Brand Rows */}
        <div className="mt-12 space-y-4 sm:mt-14 sm:space-y-5">
          {/* Row 1 — scrolls left to right */}
          <div className="overflow-hidden">
            <div className="animate-marquee-reverse flex shrink-0 gap-4 sm:gap-5">
              {[...row1, ...row1].map((brand, i) => (
                <BrandCard key={`r1-${brand.id}-${i}`} brand={brand} />
              ))}
            </div>
          </div>

          {/* Row 2 — scrolls right to left */}
          <div className="overflow-hidden">
            <div className="animate-marquee flex shrink-0 gap-4 sm:gap-5">
              {[...row2, ...row2].map((brand, i) => (
                <BrandCard key={`r2-${brand.id}-${i}`} brand={brand} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
