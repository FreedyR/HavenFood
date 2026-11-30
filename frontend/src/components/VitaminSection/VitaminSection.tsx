import vitaminSummary from "../../context/data/vitamin";
import VitaminCard from "../VitaminCard/VitaminCard";

const VitaminSection = () => {
  return (
    <section className="mt-12 border-t border-[#dfddd8] pt-[30px]" aria-labelledby="vitamin-heading">
      <div className="mb-5 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[1.8px] text-[#cf697b]">Analiza składników</p>
          <h2 className="mb-1 text-[25px] font-medium tracking-[-0.8px]" id="vitamin-heading">Witaminy w Twoim planie</h2>
        </div>
        <span className="text-[10px] text-[#9b9895]">
          Na podstawie składników jadłospisu
        </span>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {vitaminSummary.map((vitamin) => (
          <VitaminCard key={vitamin.name} vitamin={vitamin} />
        ))}
      </div>
      <div className="mt-3 flex gap-2.5 bg-[#f3f0f8] p-3.5 text-[#817e86]">
        <span className="inline-flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full border border-[#aaa2c1] text-[10px] text-[#7d719d]" aria-hidden="true">i</span>
        <p className="m-0 min-w-0 break-words text-[10px] leading-[1.5]">
          <strong>Ważne:</strong> „brakuje” oznacza różnicę do orientacyjnego
          poziomu referencyjnego dla osoby dorosłej i ilość do uzupełnienia w
          jadłospisie, nie dawkę suplementu. Wartości są orientacyjne, policzone
          na podstawie przykładowych porcji i tabel składu produktów, a nie są
          wynikiem badania poziomu witamin. Przy diecie eliminacyjnej, chorobie
          lub podejrzeniu niedoboru skonsultuj wybór produktów z dietetykiem lub
          lekarzem.
        </p>
      </div>
    </section>
  );
};

export default VitaminSection;
