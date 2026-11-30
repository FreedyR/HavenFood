import type { VitaminSummaryItem } from "../../types/vitamin";

type VitaminCardProps = {
  vitamin: VitaminSummaryItem;
};

const VitaminCard = ({ vitamin }: VitaminCardProps) => {
  return (
    <article className="border border-[#dfddd8] bg-white p-[18px_20px]">
      <div className="flex items-center justify-between gap-3">
        <h3 className="m-0 text-sm font-semibold text-[#242328]">{vitamin.name}</h3>
        <span className={`px-2 py-1 text-[9px] font-bold ${vitamin.statusClass === "covered" ? "bg-[#e8f2e7] text-[#5b8859]" : vitamin.statusClass === "gap" ? "bg-[#f9dfe4] text-[#a44f60]" : "bg-[#fff3d9] text-[#9a751d]"}`}>
          {vitamin.status}
        </span>
      </div>
      <div className="my-3.5 flex items-baseline gap-2">
        <strong className="text-xl font-medium tracking-[-0.5px] text-[#242328]">{vitamin.quantity}</strong>
        <span className="text-[9px] text-[#aaa5a2]">szacunkowo w planie / dzień</span>
      </div>
      <div className="my-2 flex items-center justify-between gap-2 bg-[#fff7f1] p-2 text-[9px] text-[#9b9895]">
        <span className="min-w-0 break-words">Do poziomu referencyjnego ({vitamin.reference})</span>
        <strong className="whitespace-nowrap text-[10px] font-semibold text-[#a44f60]">brakuje {vitamin.missing}</strong>
      </div>
      <p className="mb-[17px] min-h-8 text-[11px] leading-[1.45] text-[#817e86]">{vitamin.amount}</p>
      <div className="border-t border-[#eeece9] pt-3">
        <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.8px] text-[#cf697b]">Alternatywne źródła</span>
        <strong className="text-[11px] font-medium leading-[1.4] text-[#4e4b51]">{vitamin.sources}</strong>
      </div>
    </article>
  );
};

export default VitaminCard;
