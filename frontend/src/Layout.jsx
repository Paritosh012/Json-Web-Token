import { Outlet } from "react-router-dom";
import Header from "./components/Header";

const Layout = () => {
  return (
    <>
      <Header />
      <div
        style={{
          margin: "1rem",
          marginTop:"5rem"
        }}
      >
        <Outlet />
      </div>
    </>
  );
};

export default Layout;
