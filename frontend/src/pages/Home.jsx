import axios from "axios";
import BackendUrl from "../utils/BackendUrl";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  let api = `${BackendUrl}auth`;

  const authentication = async () => {
    const token = localStorage.getItem("token");
    if (token) {
      const res = await axios.post(api, null, {
        headers: { usertoken: token },
      });
      console.log(res);
      localStorage.setItem("username", res.data.user.name);
      localStorage.setItem("useremail", res.data.user.email);
      navigate("/dashboard");
    }
  };

  useEffect(() => {
    authentication();
  }, []);

  return (
    <>
      <h1>Welcome to Home Page</h1>
    </>
  );
};

export default Home;
