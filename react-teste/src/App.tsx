import { NavLink, Outlet } from "react-router-dom";

function App() {
  return (
    <div className="flex flex-col justify-center p-10">
      <ul className="flex justify-center gap-5">
        <li>
          <NavLink to={"/card"} className={({ isActive }) => (isActive ? "text-blue-600" : "")}>My Card Products</NavLink>
        </li>
        <li>
          <NavLink
            to={"/todo"}
            className={({ isActive }) => (isActive ? "text-blue-600" : "")}
          >
            My ToDo List
          </NavLink>
        </li>
        <li>{/* <NavLink to={"/card"}>Cards</NavLink> */}</li>
        <li>
          <NavLink
            to={"/registerName"}
            className={({ isActive }) => (isActive ? "text-blue-600" : "")}
          >
            My Personal Register
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/inputState"}
            className={({ isActive }) => (isActive ? "text-blue-600" : "")}
          >
            Inputs States
          </NavLink>
        </li>
      </ul>

      <Outlet />
    </div>
  );
}

export default App;
