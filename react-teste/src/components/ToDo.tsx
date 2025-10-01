import { useState, useContext } from "react";
import { TaskProps } from "../types/types";
import { FaTrash } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { GlobalContext } from "./context/Context";

interface FormProps {
  name: string;
  setName: (newName: string) => void;
}

function Modal({ name, setName }: FormProps) {
  const context = useContext(GlobalContext);

  if (!context) {
    return <div>Erro: Contexto não disponível</div>;
  }

   console.log(name);

  const { isEditingTask, setIsEditingTask } = context;

  return (
    <div className="bg-slate-500 p-5;bb;bb flex flex-col absolute items-center content-center gap-2">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button
        onClick={() => {
          setIsEditingTask(!isEditingTask);
        }}
      >
        Salvar
      </button>
    </div>
  );
}

const ToDo = () => {
  const context = useContext(GlobalContext);

  if (!context) {
    return <div>Erro: Contexto não disponível</div>;
  }
 

  const { isEditingTask, setIsEditingTask } = context;
  console.log(isEditingTask);

  const [tarefas, setTarefas] = useState<TaskProps[]>([]);

  const [addTasks, setAddTasks] = useState<TaskProps>({
    id: 0,
    title: "",
  });

  function HandleAddTask() {
    if (addTasks.title.trim()) {
      const novaTarefa: TaskProps = {
        id: tarefas.length + 1,
        title: addTasks.title,
      };

      setTarefas([...tarefas, novaTarefa]);

      setAddTasks({
        id: 0,
        title: "",
      });
    }
    return;
  }

  const [name, setName] = useState("");

  function HandleEdit(id: number) {
    setTarefas(
      tarefas.map((item) => {
        if (item.id === id) {
          return { ...item, title: name };
        }
        return item;
      })
    );
  }

  function HandleDelete(id: number) {
    const searchItem = tarefas.filter((item) => item.id !== id);
    setTarefas(searchItem);
  }

  return (
    <div className="p-20 items-center justify-center gap-8 flex flex-col">
      <h1 className="font-bold">TO DO LIST</h1>

      <div className="flex">
        <input
          type="text"
          name=""
          id=""
          placeholder="Add your task..."
          value={addTasks.title}
          className="border bg-slate-200 outline-none p-1"
          onChange={(e) => setAddTasks({ ...addTasks, title: e.target.value })}
        />
        <button
          type="submit"
          className="bg-slate-900 text-white rounded-sm w-auto p-2"
          onClick={HandleAddTask}
        >
          Add task
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {tarefas.map((tarefa) => {
          return (
            <div
              key={tarefa.id}
              className="flex gap-3 bg-slate-300 hover:bg-slate-400 cursor-pointer"
            >
              <li className="list-none w-[450px]">
                {tarefa.id}. {tarefa.title}
              </li>
              <span className="flex items-center justify-center w-20 bg-white">
                <FaPencil
                  color="green"
                  onClick={() => {
                    HandleEdit(tarefa.id);
                    setIsEditingTask(!isEditingTask);
                  }}
                />
                <FaTrash color="red" onClick={() => HandleDelete(tarefa.id)} />
              </span>
              {isEditingTask && <Modal name={tarefa.title} setName={setName} />}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ToDo;
