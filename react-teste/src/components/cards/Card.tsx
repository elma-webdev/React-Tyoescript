import { cards } from "../../types/types";
import burger from "../../types/burger.jpg";
import { Pagination } from "./Pagination";
import { useContext} from "react";
import { GlobalContext } from "../context/Context";

function Card() {
  const cardLength = cards.length;
  const itemPerPage = 5;
  const pageNumbers = Math.ceil(cardLength / itemPerPage);

  const newCard = Array.from({ length: pageNumbers }, (_, index) => {

    const start = index * itemPerPage;
    const end = start + itemPerPage;
    return cards.slice(start, end);

  });

  console.log(newCard)
  console.log(pageNumbers);

  const setContext = useContext(GlobalContext);
    if (!setContext) {
      return null;
    }
    const {currentPage} = setContext

  return (
    <div className="mt-5 flex flex-col items-center">
      <div>
        <div className="flex gap-5 flex-wrap justify-center">
          {newCard[currentPage].map((card) => {
            return (
              <div
                key={card.id}
                className="flex flex-col border w-auto h-auto object-cover"
              >
                <img src={burger} alt="burger" className="w-30 h-40" />
                <p>Product:{card.product}</p>
                <p>Price:{card.price}</p>
                <p
                  className={` ${
                    card.isAvailabe ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {card.isAvailabe ? "Available" : "Unavailable"}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <button className="text-white bg-green-400 mt-5 p-2 rounded-sm">
        Ver mais
      </button>
      <Pagination pageNumbers={pageNumbers}/>
    </div>
  );
}

export default Card;
