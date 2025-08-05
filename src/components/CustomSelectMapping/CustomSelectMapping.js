import React, { useState, useRef, useEffect } from "react";
import classNames from "classnames/bind";
import Styles from "./CustomSelectMapping.module.scss";
import { IoChevronDown } from "react-icons/io5";

const cx = classNames.bind(Styles);

const CustomSelectMapping = ({ options, onChange, placeHolder, selected }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");
  const selectRef = useRef(null);

  useEffect(() => {
    setSelectedOption(selected);
  }, [selected]);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
    onChange(option);
  };

  const handleClickOutside = (event) => {
    if (selectRef.current && !selectRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className={cx("custom-select-wrapper")} ref={selectRef}>
      <div
        className={cx(
          "custom-select-trigger",
          selectedOption === "submit"
            ? "submit"
            : selectedOption === "not-fault"
            ? "not-fault"
            : selectedOption === "send-email"
            ? "send-email"
            : "success"
        )}
        onClick={toggleDropdown}
      >
        {selectedOption === "submit"
          ? "Posible infraccion"
          : selectedOption === "not-fault"
          ? "No aplica"
          : selectedOption === "send-email"
          ? "Infraccion confirmada"
          : "Medidas adoptadas"}
      </div>
      <span className={cx("down-btn")}>
        <IoChevronDown className={cx("down-icon")} onClick={toggleDropdown} />
      </span>
      {isOpen && (
        <div className={cx("custom-options")}>
          {options.map((option) => (
            <div
              key={option}
              className={cx(
                "custom-option",
                option === "submit"
                  ? "submit-hover"
                  : option === "not-fault"
                  ? "not-fault-hover"
                  : option === "send-email"
                  ? "send-email-hover"
                  : "success-hover"
              )}
              onClick={() => handleOptionClick(option)}
            >
              {option === "submit"
                ? " Posible infraccion"
                : option === "not-fault"
                ? "No aplica"
                : option === "send-email"
                ? "Infraccion confirmada"
                : "Medidas adoptadas"}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomSelectMapping;
