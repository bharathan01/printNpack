export default function GoogleLoginButton() {
  const handleGoogleLogin = () => {
    // Google authentication logic
    console.log("Continue with Google");
  };

  return (
    <button
      type="button"
      onClick={handleGoogleLogin}
      className="
        flex
        h-12
        w-full
        items-center
        justify-center
        gap-3
        rounded-xl
        border
        border-brand-border
        bg-brand-white
        text-[14px]
        font-semibold
        text-brand-green-dark
        transition
        hover:bg-brand-beige
      "
    >
      <span className="flex h-6 w-6 items-center justify-center text-[17px]">
        G
      </span>

      Continue with Google
    </button>
  );
}