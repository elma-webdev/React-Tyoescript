import { useState } from "react";

const GenerateColor = () => {
  const [color, setColor] = useState<string>("bg-blue-500");
  const colors: Array<string> = [
    "bg-blue-500",
    "bg-red-500",
    "bg-green-500",
    "bg-yellow-500",
    "bg-purple-500",
    "bg-cyan-500",
    "bg-pink-500",
    "bg-orange-500",
    "bg-lime-500",
    "bg-teal-500",
    "bg-white",
    "bg-gray-200",
    "bg-gray-500",
    "bg-gray-800",
    "bg-black",
  ];
 
  function handleChangeColor() {
    const color = Math.floor(Math.random() * colors.length);
    setColor(colors[color]);
  }

  function handleDisplayColor() {
    const interval = setInterval(() => {
      handleChangeColor();
    }, 100);
    
     setTimeout(() => {
       clearInterval(interval);
     }, 5000);
  }

  return (
    <div className="select-none flex flex-col justify-center items-center gap-5">
      <h1>Generate color</h1>

      <div
        className={`border border-${color} rounded-full w-40 h-40 translate-x-3 ${color}`}
        onClick={handleChangeColor}
      ></div>

      <p className="text-blue-400" onClick={handleDisplayColor}>
        Display automatically
      </p>
    </div>
  );
};

export default GenerateColor;
