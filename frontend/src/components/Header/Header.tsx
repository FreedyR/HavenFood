const Header = () => {
  return (
    <header className="flex h-[72px] items-center justify-between border-b border-[#dfddd8] sm:h-[92px]">
      <a className="font-serif text-[32px] italic tracking-[-1.5px] text-[#242328] no-underline" href="/" aria-label="HeavenFood - strona główna">
        Heaven<span className="text-[#cf697b]">Food</span>
      </a>
      <div className="flex items-center gap-3 text-xs text-[#817e86]">
        <span className="h-2 w-2 rounded-full bg-[#7fb48b]" aria-hidden="true" />
        <span className="hidden sm:inline">Profil zapisany lokalnie</span>
        <button className="ml-2 h-[34px] w-[34px] rounded-full border-0 bg-[#eeebf7] text-[11px] font-bold text-[#756d95]" type="button" aria-label="Menu profilu">
          AK
        </button>
      </div>
    </header>
  );
};

export default Header;
