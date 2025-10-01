import { useContext,useState } from "react";
import { GlobalContext } from "../context/Context";

export const Pagination = ({ pageNumbers}: { pageNumbers: number, }) => {
  const setContext = useContext(GlobalContext);
  if (!setContext) {
    return null;
  }
  const {setCurrentPage} = setContext

  const [activeIndex, setActiveIndex] = useState<number | null>(0);
   

  const pages: Array<number> = [];

  let i: number;
  for (i = 0; i <pageNumbers; i++) {
    pages.push(i);
  }

  return (
    <div>
      {pages.map((page, index) => (
        <button
          key={index}
          onClick={() => {setActiveIndex(index), setCurrentPage(page)}}
          className={`bg-green-400 p-2 m-3 text-white ${
            activeIndex == index ? "bg-black" : null
          }`}
        >
          {page+1}
        </button>
      ))}
    </div>
  );
};
