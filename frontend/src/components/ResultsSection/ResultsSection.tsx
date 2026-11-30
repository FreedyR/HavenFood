type ResultsSectionProps = {
  bmi: number | null;
  bmiLabel: string;
  calories: number;
  macroTargets: {
    protein: number;
    fat: number;
    carbs: number;
  };
};

const ResultsSection = ({
  bmi,
  bmiLabel,
  calories,
  macroTargets,
}: ResultsSectionProps) => {
  const bmiPosition = `${Math.min(
    Math.max((((bmi ?? 21) - 15) / 25) * 100, 4),
    96,
  )}%`;

  return (
    <section className="mt-[18px] grid grid-cols-1 gap-4 sm:grid-cols-2" aria-live="polite">
      <article className="border border-[#dfddd8] bg-white p-6 sm:p-[27px_30px_24px]">
        <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.3px] text-[#817e86]">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#f9dfe4] text-[15px] text-[#cf697b]">◌</span>
          <span>Twoje BMI</span>
          <span
            className="ml-auto inline-flex h-[15px] w-[15px] items-center justify-center rounded-full border border-[#c5c1c1] text-[10px] text-[#a4a0a0]"
            title="BMI jest wskaźnikiem orientacyjnym"
          >
            i
          </span>
        </div>
        <div className="my-[22px] flex items-baseline gap-2">
          <strong className="text-[34px] font-medium tracking-[-1px]">{bmi === null ? "—" : bmi.toFixed(1)}</strong>
          <span className="text-xs text-[#817e86]">{bmiLabel}</span>
        </div>
        <div className="relative mb-3.5 h-1.5 bg-[linear-gradient(90deg,#88b8cc_0_30%,#9fca9b_30%_52%,#eac57d_52%_72%,#d88989_72%)]">
          <i className="absolute top-[-4px] h-3.5 w-0.5 bg-[#242328]" style={{ left: bmiPosition }} />
        </div>
        <p className="m-0 text-[10px] leading-[1.45] text-[#9b9895]">
          Wynik orientacyjny. BMI nie uwzględnia m.in. składu ciała.
        </p>
      </article>
      <article className="border border-[#e1ddec] bg-[#f3f0f8] p-6 sm:p-[27px_30px_24px]">
        <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.3px] text-[#817e86]">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#f9edc9] text-[15px] text-[#ba8c19]">✦</span>
          <span>Dzienne zapotrzebowanie</span>
        </div>
        <div className="my-[22px] flex items-baseline gap-2">
          <strong className="text-[34px] font-medium tracking-[-1px]">{calories.toLocaleString("pl-PL")}</strong>
          <span className="text-xs text-[#817e86]">kcal / dzień</span>
        </div>
        <div className="mb-[18px] flex flex-wrap gap-4 text-[10px] text-[#817e86]">
          <span><i className="mr-1 inline-block h-[5px] w-[5px] rounded-full bg-[#739cbe]" />Białko <b className="mt-1 block text-xs font-medium text-[#242328]">{macroTargets.protein} g</b>
          </span>
          <span><i className="mr-1 inline-block h-[5px] w-[5px] rounded-full bg-[#d7a35f]" />Tłuszcze <b className="mt-1 block text-xs font-medium text-[#242328]">{macroTargets.fat} g</b>
          </span>
          <span><i className="mr-1 inline-block h-[5px] w-[5px] rounded-full bg-[#82a778]" />Węglowodany <b className="mt-1 block text-xs font-medium text-[#242328]">{macroTargets.carbs} g</b>
          </span>
        </div>
        <p className="m-0 text-[10px] leading-[1.45] text-[#9b9895]">
          Wartości są szacunkowe i zależą od Twojego celu oraz aktywności.
        </p>
      </article>
    </section>
  );
};

export default ResultsSection;
