import { BiSearch } from "react-icons/bi";
import { SearchProps } from "../../types/types";

function Search({ onSearch }: SearchProps) {
  return (
    <div className="flex w-64 items-center gap-2 border border-slate-200 mt-10">
      <input
        type="search"
        placeholder="Nome"
        className="outline-none bg-slate-200 w-[100%]"
        onChange={(e) => {
          onSearch(e.target.value);
        }}
      />
      <BiSearch size={"30px"} />
    </div>
  );
}

export default Search