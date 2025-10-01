import { createContext, useState } from "react";

interface ITask {
  isEditingTask: boolean;
  setIsEditingTask: React.Dispatch<React.SetStateAction<boolean>>;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
}

export const GlobalContext = createContext({} as ITask);

const Context = ({children: children}: {children: React.ReactNode}) => {
    const [isEditingTask, setIsEditingTask] = useState<boolean>(false)
    const [currentPage, setCurrentPage] = useState<number>(0);
    
  return (
    <GlobalContext.Provider
      value={{ isEditingTask, setIsEditingTask, currentPage, setCurrentPage }}
    >
      {children}
    </GlobalContext.Provider>
  );
  
}

export default Context