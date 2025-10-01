import { useState } from "react";
import Search from "./Search";
import { uSer } from "../../types/types";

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

  return (
    <div className="flex flex-col gap-10 items-center m-10">
     
     <h1 className="font-bold"> PERSONAL REGISTER</h1>
      <Search onSearch={setSearchTerm} />
      <div className="flex flex-wrap justify-center gap-5 items-center">
        {userSearch &&
          userSearch.map((item) => {
            return (
              <div
                key={item.id}
                className="flex flex-col flex-grow border border-lime-400 p-10 w-60 h-auto hover:scale-110 hover:cursor-pointer hover:bg-lime-400"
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

export default Title