export default function AuthHero() {
  return (
    <section
      className="
        relative
        hidden
        min-h-full
        overflow-hidden
        bg-brand-green
        p-10
        lg:flex
        lg:flex-col
        lg:justify-between
      "
    >
      {/* Decorative shapes */}
      <div
        className="
          absolute
          -right-32
          -top-32
          h-80
          w-80
          rounded-full
          bg-brand-white/10
        "
      />

      <div
        className="
          absolute
          -bottom-40
          -left-32
          h-96
          w-96
          rounded-full
          bg-brand-white/5
        "
      />

      <div className="relative">
     
      </div>

      <div className="relative max-w-md">
        <p className="text-[15px] text-brand-beige">
          Welcome to
        </p>

        <h2
          className="
            mt-4
            text-[42px]
            font-bold
            leading-[1.15]
            text-brand-white
          "
        >
          Your packaging,
          <br />
          all in one place.
        </h2>

        <p
          className="
            mt-5
            max-w-sm
            text-[16px]
            leading-relaxed
            text-brand-white/70
          "
        >
          Access your account to manage orders, save products, request quotes
          and keep track of your packaging needs.
        </p>
      </div>
    </section>
  );
}