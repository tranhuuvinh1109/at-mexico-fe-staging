import React, { useState, useRef, useEffect } from "react";
import classNames from "classnames/bind";
import Styles from "./CustomSelectChange.module.scss";
import { IoChevronDown } from "react-icons/io5";

const cx = classNames.bind(Styles);

const CustomSelectChange = ({ options, onChange, placeHolder, selected }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");
  const selectRef = useRef(null);

  useEffect(() => {
    setSelectedOption(selected)
  }, [selected])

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
          selectedOption === "PENDING" || selectedOption === "Pendiente"
            ? "pending"
            : "change"
        )}
        onClick={toggleDropdown}
      >
        {selectedOption === "PENDING" || selectedOption === "Pendiente" ? "Pendiente" : selectedOption}
      </div>
      <span className={cx("down-btn")}>
        <IoChevronDown className={cx("down-icon")} onClick={toggleDropdown} />
      </span>
      {isOpen && (
        <div className={cx("custom-options")}>
          {options.map((option) => (
            <div
              key={option}
              className={cx("custom-option")}
              onClick={() => handleOptionClick(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomSelectChange;
