import type { PlannedMeal } from "../../types/meal";

type MealItemProps = {
  meal: PlannedMeal;
  index: number;
};

const MealItem = ({ meal, index }: MealItemProps) => {
  return (
    <article className="grid min-w-0 grid-cols-[28px_42px_minmax(0,1fr)] items-start gap-2.5 border-b border-[#dfddd8] py-5 sm:grid-cols-[36px_62px_minmax(0,1fr)_minmax(210px,240px)] sm:items-center sm:gap-[15px]">
      <span className="text-[11px] font-bold text-[#cf697b]">0{index + 1}</span>
      <span className="text-[11px] text-[#9b9895]">{meal.time}</span>
      <div className="min-w-0">
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[1px] text-[#cf697b]">{meal.name}</p>
        <h3 className="mb-1 text-[15px] font-medium text-[#242328]">{meal.title}</h3>
        <span className="text-[11px] text-[#9b9895]">{meal.meta}</span>
      </div>
      <div className="col-start-3 min-w-0 text-left sm:col-auto sm:text-right">
        <strong className="mr-2 block text-xs font-medium text-[#242328] sm:mr-0">{meal.kcal} kcal</strong>
        <span className="text-[11px] text-[#cf697b]">{meal.price}</span>
        <div
          className="mt-2 flex flex-wrap justify-start gap-2 text-[9px] text-[#817e86] sm:justify-end"
          aria-label={`Makroskładniki: białko ${meal.macros.protein} gramów, tłuszcze ${meal.macros.fat} gramów, węglowodany ${meal.macros.carbs} gramów`}
        >
          <span>
            <b className="text-[#cf697b]">B</b> {meal.macros.protein} g
          </span>
          <span>
            <b className="text-[#cf697b]">T</b> {meal.macros.fat} g
          </span>
          <span>
            <b className="text-[#cf697b]">W</b> {meal.macros.carbs} g
          </span>
        </div>
        <details className="mt-3 max-w-full text-left">
          <summary className="cursor-pointer text-[9px] text-[#cf697b]">Gramatura składników</summary>
          <ul className="mt-2 w-full border-t border-[#eeece9] pt-2">
            {meal.ingredients.map(([name, grams]) => (
              <li className="flex justify-between gap-2 py-0.5 text-[9px] text-[#817e86]" key={name}>
                <span className="min-w-0 break-words">{name}</span>
                <strong className="whitespace-nowrap font-medium text-[#242328]">{grams} g</strong>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </article>
  );
};

export default MealItem;
