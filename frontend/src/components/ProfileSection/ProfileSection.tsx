import type { SubmitEvent } from "react";

type Goal = "maintain" | "reduce" | "gain";

type ProfileSectionProps = {
  budget: string;
  mass: string;
  height: string;
  age: string;
  activity: string;
  goal: Goal;
  onBudgetChange: (value: string) => void;
  onMassChange: (value: string) => void;
  onHeightChange: (value: string) => void;
  onAgeChange: (value: string) => void;
  onActivityChange: (value: string) => void;
  onGoalChange: (value: Goal) => void;
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
};

const ProfileSection = ({
  budget,
  mass,
  height,
  age,
  activity,
  goal,
  onBudgetChange,
  onMassChange,
  onHeightChange,
  onAgeChange,
  onActivityChange,
  onGoalChange,
  onSubmit,
}: ProfileSectionProps) => {
  return (
    <form className="grid min-h-[440px] min-w-0 grid-cols-1 border border-[#dfddd8] bg-white lg:grid-cols-[41%_59%]" onSubmit={onSubmit}>
      <div className="bg-[#f3f0e9] p-7 sm:p-[34px_40px_30px]">
        <div className="flex items-start gap-[17px]">
          <span className="text-[11px] font-bold tracking-wider text-[#cf697b]">01</span>
          <div>
            <h2 className="mb-1 text-[25px] font-medium tracking-[-0.8px]">Twój profil</h2>
            <p className="text-xs text-[#817e86]">Powiedz nam coś o sobie</p>
          </div>
        </div>
        <div className="relative mt-[18px] flex h-[270px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#e1d7d1] to-[#d6c6c3]" aria-hidden="true">
          <div className="absolute h-[200px] w-[200px] rounded-full bg-[rgba(253,247,239,0.5)]" />
          <div className="absolute top-[39px] z-[1] h-[50px] w-[42px] rounded-[50%] bg-[#bf9b93]" />
          <div className="absolute top-[84px] h-[213px] w-[134px] rounded-[45%_45%_8%_8%] bg-[#a77c77] [clip-path:polygon(27%_0,73%_0,90%_25%,100%_100%,0_100%,10%_25%)]" />
          <span className="absolute bottom-3.5 right-4 text-right text-[10px] leading-[1.35] text-[rgba(66,47,45,0.65)]">
            Twoje dane
            <br />
            zostają u Ciebie
          </span>
        </div>
        <p className="mt-5 text-[11px] text-[#81736f]">
          <span className="mr-2 text-[#cf697b]">✦</span> Nie zapisujemy danych osobowych bez Twojej zgody.
        </p>
      </div>

      <div className="min-w-0 p-7 sm:p-[40px_52px]">
        <div className="grid gap-2">
          <div className="grid min-h-[52px] grid-cols-[minmax(0,1fr)_minmax(88px,154px)] items-center border-b border-[#eceae6]">
            <label className="text-sm font-medium" htmlFor="budget">
              Budżet dzienny <span className="ml-1 text-[10px] font-normal uppercase text-[#aaa5a2]">PLN</span>
            </label>
            <div className="flex items-center border-b border-[#bbb7b3]">
              <input
                className="w-full border-0 bg-transparent py-2 text-right text-base text-[#242328] outline-0"
                id="budget"
                type="number"
                min="1"
                value={budget}
                onChange={(event) => onBudgetChange(event.target.value)}
              />
              <span className="ml-2 text-[11px] text-[#aaa5a2]">zł</span>
            </div>
          </div>
          <div className="grid min-h-[52px] grid-cols-[minmax(0,1fr)_minmax(88px,154px)] items-center border-b border-[#eceae6]">
            <label className="text-sm font-medium" htmlFor="mass">
              Masa ciała <span className="ml-1 text-[10px] font-normal uppercase text-[#aaa5a2]">kg</span>
            </label>
            <div className="flex items-center border-b border-[#bbb7b3]">
              <input
                className="w-full border-0 bg-transparent py-2 text-right text-base text-[#242328] outline-0"
                id="mass"
                type="number"
                min="1"
                max="400"
                value={mass}
                onChange={(event) => onMassChange(event.target.value)}
              />
              <span className="ml-2 text-[11px] text-[#aaa5a2]">kg</span>
            </div>
          </div>
          <div className="grid min-h-[52px] grid-cols-[minmax(0,1fr)_minmax(88px,154px)] items-center border-b border-[#eceae6]">
            <label className="text-sm font-medium" htmlFor="height">
              Wzrost <span className="ml-1 text-[10px] font-normal uppercase text-[#aaa5a2]">cm</span>
            </label>
            <div className="flex items-center border-b border-[#bbb7b3]">
              <input
                className="w-full border-0 bg-transparent py-2 text-right text-base text-[#242328] outline-0"
                id="height"
                type="number"
                min="80"
                max="250"
                value={height}
                onChange={(event) => onHeightChange(event.target.value)}
              />
              <span className="ml-2 text-[11px] text-[#aaa5a2]">cm</span>
            </div>
          </div>
          <div className="grid min-h-[52px] grid-cols-[minmax(0,1fr)_minmax(88px,154px)] items-center border-b border-[#eceae6]">
            <label className="text-sm font-medium" htmlFor="age">
              Wiek <small className="block text-[10px] font-normal text-[#aaa5a2]">opcjonalnie</small>
            </label>
            <div className="flex items-center border-b border-[#bbb7b3]">
              <input
                className="w-full border-0 bg-transparent py-2 text-right text-base text-[#242328] outline-0"
                id="age"
                type="number"
                min="13"
                max="120"
                placeholder="—"
                value={age}
                onChange={(event) => onAgeChange(event.target.value)}
              />
              <span className="ml-2 text-[11px] text-[#aaa5a2]">lat</span>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-[minmax(0,1fr)_minmax(88px,154px)] items-center border-b border-[#eceae6] pb-[18px]">
          <label className="text-sm font-medium" htmlFor="activity">Aktywność fizyczna</label>
          <select
            className="border-0 bg-transparent py-2 text-right text-[15px] text-[#242328] outline-0"
            id="activity"
            value={activity}
            onChange={(event) => onActivityChange(event.target.value)}
          >
            <option value="low">Niska</option>
            <option value="medium">Umiarkowana</option>
            <option value="high">Wysoka</option>
          </select>
        </div>
        <fieldset className="mt-[23px] border-0 p-0">
          <legend className="mb-[13px] text-sm font-medium">Twój cel</legend>
          <div className="flex gap-2">
            <label className={`flex-1 border p-2.5 text-center text-[11px] text-[#817e86] ${goal === "reduce" ? "border-[#cf697b] bg-[#fff7f7] text-[#a34f60]" : "border-[#dfddd8]"}`}>
              <input
                type="radio"
                name="goal"
                value="reduce"
                checked={goal === "reduce"}
                onChange={() => onGoalChange("reduce")}
              />{" "}
              Redukcja
            </label>
            <label className={`flex-1 border p-2.5 text-center text-[11px] text-[#817e86] ${goal === "maintain" ? "border-[#cf697b] bg-[#fff7f7] text-[#a34f60]" : "border-[#dfddd8]"}`}>
              <input
                type="radio"
                name="goal"
                value="maintain"
                checked={goal === "maintain"}
                onChange={() => onGoalChange("maintain")}
              />{" "}
              Utrzymanie
            </label>
            <label className={`flex-1 border p-2.5 text-center text-[11px] text-[#817e86] ${goal === "gain" ? "border-[#cf697b] bg-[#fff7f7] text-[#a34f60]" : "border-[#dfddd8]"}`}>
              <input
                type="radio"
                name="goal"
                value="gain"
                checked={goal === "gain"}
                onChange={() => onGoalChange("gain")}
              />{" "}
              Masa
            </label>
          </div>
        </fieldset>
        <button className="mt-7 w-full border-0 bg-[#242328] px-5 py-[15px] text-left text-xs font-semibold tracking-[0.3px] text-white hover:bg-[#3e3943]" type="submit">
          Oblicz moje zapotrzebowanie <span className="float-right text-lg leading-[11px] text-[#ef9daa]">→</span>
        </button>
      </div>
    </form>
  );
};

export default ProfileSection;
