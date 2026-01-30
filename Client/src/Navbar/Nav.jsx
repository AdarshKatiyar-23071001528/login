import React from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <div className="nav">
      <div className="nav_bar">
        <div className="left">
          <Link to={"/"}>
            {" "}
            <h3>SKIT</h3>
          </Link>
        </div>
        <div className="right">
          <Link to={"/register"}>Register</Link>
          <Link to={"/login"}>Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Nav;
