import React, { useEffect } from "react";
import classNames from "classnames/bind";
import Styles from "./Auth.module.scss";
import LoginForm from "../../sections/auth/LoginForm";
import { useDispatch, useSelector } from "react-redux";
import { updateTab } from "../../redux/slices/app";
import { useLocation, useNavigate } from "react-router-dom";

const cx = classNames.bind(Styles);

const LoginPage = () => {
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    const middlePosition = document.body.scrollHeight / 6;
    window.scrollTo(0, middlePosition);
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(updateTab("home"));
      navigate("/");
    }
  }, [isLoggedIn]);

  return (
    <div className={cx("wrapper")}>
      <div className={cx("login-form")}>
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
