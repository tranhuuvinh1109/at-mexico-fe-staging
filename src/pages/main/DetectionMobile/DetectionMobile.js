import React, { useEffect, useState } from "react";
import classNames from "classnames/bind";
import Styles from "./DetectionMobile.module.scss";
import { AiOutlineSearch } from "react-icons/ai";
import Image from "../../../components/Image/Image";
import { IoEye } from "react-icons/io5";
import CustomPaginate from "../../../components/CustomPaginate/CustomPaginate";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getAllData } from "../../../redux/slices/app";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useTranslation } from "react-i18next";

const cx = classNames.bind(Styles);

const DetectionMobile = () => {
  const dispatch = useDispatch();

  const { data } = useSelector((state) => state.app);
  const { isLoggedIn, role } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getAllData());
  }, []);

  useEffect(() => {
    const dataSearch =
      role === "OPERATOR" || role === "SUPERVISOR"
        ? data
        : data?.filter((item) => item.status === "Publicar");
    setSearchValue(dataSearch);
  }, [data]);

  const [value, setValue] = useState("");
  const [searchValue, setSearchValue] = useState([]);

  const coverTimestampToDate = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toISOString().split("T")[0];
  };

  const [currentPage, setCurrentPage] = useState(0);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const lastIndex = currentPage + recordsPerPage;
  const records = searchValue?.slice(currentPage, lastIndex);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(null);

  const npage = Math.ceil(searchValue?.length / recordsPerPage);

  const handlePageClick = (e) => {
    const newCurrentPage = (e.selected * recordsPerPage) % searchValue.length;
    setCurrentPage(newCurrentPage);
  };

  const submitSearch = (e) => {
    setValue(e.target.value);
    const searchData = searchValue.filter((item) =>
      item.caption.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setSearchValue(searchData);
  };

  const onChangeDate = (dates) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
  };

  return (
    <div className={cx("wrapper")}>
      <span className={cx("title")}>Detecta automáticamente infracciones</span>
      <span className={cx("content")}>
        Detecta y alerta automáticamente sobre infracciones en publicidad de
        sucedáneos de leche materna, biberones y chupones artificiales.
      </span>

      <div className={cx("filter")}>
        <div className={cx("filter-content")}>
          <div className={cx("filter-wrapper")}>
            <div className={cx("search")}>
              <input
                type="text"
                className={cx("search-input")}
                placeholder="Búsqueda"
                value={value}
                onChange={submitSearch}
              />
              <AiOutlineSearch className={cx("search-icon")} />
            </div>
            <DatePicker
              showIcon
              selected={startDate}
              onChange={onChangeDate}
              startDate={startDate}
              endDate={endDate}
              selectsRange
              monthsShown={2}
              placeholderText={"Por favor seleccione una fecha"}
              value={
                startDate && endDate
                  ? `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`
                  : ""
              }
            />
          </div>

          <button className={cx("apply-btn")}>Descargá tabla</button>
        </div>

        <ul className={cx("list-wrapper")}>
          {records?.map((item, index) => (
            <li key={index}>
              <Link
                to={`/detail/${item._id}`}
                className={cx("list-item")}
              >
                <Image
                  src={item.image}
                  alt="list-content-img"
                  className={cx("list-content-img")}
                />
                <div className={cx("list-item-body")}>
                  <h5 className={cx("list-item-title")}>
                    {item.brand.name}
                  </h5>
                  <p className={cx("list-item-content")}>
                    {item.caption.slice(0, 100) + "..."}
                  </p>
                  <div className={cx("violation-detect")}>
                    <div className={cx("violation-status")}>
                      <div
                        className={cx(
                          "list-item-footer",
                          item.detection_result.status === "VIOLATION" || item.detection_result.status === "Detectada"
                            ? "violation"
                            : "unviolation"
                        )}
                      >
                        <span className={cx("violation-label")}>Internacional: </span>
                        <span className={cx("list-item-footer-title")}>
                          {item.detection_result.status === "VIOLATION" || item.detection_result.status === "Detectada"
                            ? "Detectada"
                            : "No Detectada"}
                        </span>
                      </div>
                      <div
                        className={cx(
                          "list-item-footer",
                          item.detection_result.mex_status === "VIOLATION" || item.detection_result.mex_status === "Detectada"
                            ? "violation"
                            : "unviolation"
                        )}
                      >
                        <span className={cx("violation-label")}>Mexicana: </span>
                        <span className={cx("list-item-footer-title")}>
                          {item.detection_result.mex_status === "VIOLATION" || item.detection_result.mex_status === "Detectada"
                            ? "Detectada"
                            : "No Detectada"}
                        </span>
                      </div>
                    </div>
                    <div className={cx("list-item-footer-display")}>
                      <IoEye className={cx("list-item-icon")} />
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>

      </div>

      <CustomPaginate npage={npage} handlePageClick={handlePageClick} />
    </div>
  );
};

export default DetectionMobile;
