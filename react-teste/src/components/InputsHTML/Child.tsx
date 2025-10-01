import React, { ComponentProps } from "react";
interface ButtonProps extends ComponentProps<"button"> {
  children: React.ReactNode;
}
interface InputProps extends ComponentProps<"input"> {}

const Input=(props:InputProps )=>{
  return <input {...props}/>; 
}

const Child = (props: ButtonProps) => {
  return (
    <div className="flex flex-col items-center h-[70vh] p-5 justify-center gap-2">
      <Input
        type="text"
        placeholder="Insere um nome aqui"
        className="border p-2 rounded"
      />

      <Input
        type="text"
        placeholder="Input obrigatório"
        required
        className="border p-2 rounded outline-none required:border-red-500"
      />
      <Input
        type="text"
        placeholder="Input opcional"
        className="border p-2 rounded outline-none optional:border-yellow-500"
      />
      <Input
        type="number"
        placeholder="Só Input number"
        className="border p-2 rounded outline-none valid:border-green-500 invalid:border-red-500"
      />
      <Input
        type="text"
        placeholder="Read only"
        readOnly
        className="border p-2 rounded outline-none valid:border-green-500 read-only:border-blue-500"
      />
      <Input
        type="number"
        min={1}
        max={10}
        placeholder="Aceita de 1 a 10"
        className="border p-2 rounded w-52 outline-none out-of-range:border-red-500"
      />

      {/* <button className="bg-blue-500 p-2 font-semibold rounded-xl cursor-pointer">
        {props.children}
      </button> */}
    </div>
  );
}

export default Child
