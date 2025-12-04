import { Outlet } from "react-router";
import Navbar from "../compoents/shared/Navbar";

export default function MainLayout() {
  return (
    <div>
        <div>
          <Navbar></Navbar>
        </div>
        <Outlet></Outlet>
        <footer>footer</footer>
    </div>
    
  )
}
