import { BiSearch } from "react-icons/bi";
import { SearchProps, uSer } from "./types/types";
import { useState } from "react";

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

function Title() {
  const user=uSer
  const [searchTerm, setSearchTerm] = useState("");

  const userSearch=user.filter(i=>{
   return i.name
     .normalize("NFD") // Normaliza os caracteres
     .replace(/\p{Diacritic}/gu, "") // Remove acentos
     .toLowerCase() // converte para minúscula
     .includes(searchTerm.toLowerCase());
  })

  console.log(userSearch);

  return (
    <div className="flex flex-col gap-10 items-center">
      <Search onSearch={setSearchTerm} />
      <div className="flex flex-wrap justify-center gap-5 items-center">
        {userSearch &&
          userSearch.map((item) => {
            return (
              <div
                key={item.id}
                className="flex flex-col flex-grow border border-lime-400 p-10 w-60 h-48 hover:scale-110 hover:cursor-pointer hover:bg-lime-400"
              >
                <p>Name: {item.name}</p>
                <p>Gender:{item.gender}</p>
                <p>Age:{item.age}</p>
                <p>Birth:{item.birth.toLocaleDateString()}</p>
                <p className="font-semibold">
                  {item.gender == "Female"
                    ? "Is her employed?"
                    : "Is him employed?"}
                  :{item.isEmployed == true ? "Yes" : "No"}
                </p>
              </div>
            );
          })}
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="flex flex-col justify-center p-10">
      <h1 className=" font-bold text-center">Personal register</h1>

      <Title />
    </div>
  );
}

export default App;
