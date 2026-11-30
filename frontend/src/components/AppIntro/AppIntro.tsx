const AppIntro = () => {
  return (
    <section className="flex flex-col justify-between gap-8 py-11 sm:flex-row sm:items-end sm:py-[62px]">
      <div>
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[1.8px] text-[#cf697b]">Twój osobisty planer</p>
        <h1 className="mb-5 text-[clamp(42px,5vw,64px)] font-medium leading-[0.99] tracking-[-3px]">
          Jedz świadomie.
          <br />
          <em className="font-serif font-medium italic tracking-[-2px] text-[#cf697b]">Żyj lekko.</em>
        </h1>
        <p className="max-w-[405px] text-sm leading-[1.65] text-[#817e86]">
          Uzupełnij podstawowe informacje, aby otrzymać orientacyjne
          zapotrzebowanie i przykładowy plan dopasowany do Twojego budżetu.
        </p>
      </div>
      <div className="grid grid-cols-[28px_90px_28px] items-center gap-2.5 pb-2" aria-label="Etap 1 z 2">
        <span className="text-[11px] font-bold text-[#cf697b]">01</span>
        <span className="h-px bg-[#dfddd8]" />
        <span className="text-[11px] font-bold text-[#b7b3b0]">02</span>
        <small className="col-span-full text-center text-[10px] text-[#9b9895]">Twój profil&nbsp;&nbsp;&nbsp;&nbsp; Jadłospis</small>
      </div>
    </section>
  );
};

export default AppIntro;
