import React, { useState, useRef, useEffect } from "react";
import useResponsive from "../../hooks/useResponsive";
import Image from "../Image/Image";
import classNames from "classnames/bind";
import Styles from "./CustomSliderImgReport.module.scss";
import { Link } from "react-router-dom";
import { IoMdDownload } from "react-icons/io";
import { FiArrowUpRight } from "react-icons/fi";

const cx = classNames.bind(Styles);

const ITEM_WIDTH = 250;
const CustomSliderImgReport = ({ data }) => {
  const containerRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [recordsPerPage, setRecordsPerPage] = useState(4); // giá trị khởi tạo

  // Hàm tính số record dựa vào độ rộng container
  const calculateRecordsPerPage = () => {
    const containerWidth = containerRef.current
      ? containerRef.current.offsetWidth
      : window.innerWidth;
    return Math.floor(containerWidth / ITEM_WIDTH) || 1;
  };

  // Cập nhật số record khi component mount và khi cửa sổ resize
  useEffect(() => {
    const updateRecords = () => {
      setRecordsPerPage(calculateRecordsPerPage());
      setCurrentPage(0); // reset lại trang nếu cần
    };

    updateRecords();
    window.addEventListener("resize", updateRecords);
    return () => window.removeEventListener("resize", updateRecords);
  }, []);

  const startIndex = currentPage * recordsPerPage;
  const endIndex = Math.min(startIndex + recordsPerPage, data.length);

  const records = data.slice(startIndex, endIndex);

  const npage = Math.ceil(data.length / recordsPerPage);

  const handleNextPage = () => {
    if (currentPage < npage - 1) {
      const newPage = currentPage + 1;
      setCurrentPage(newPage);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      const newPage = currentPage - 1;
      setCurrentPage(newPage);
    }
  };

  const handleDownloadImage = async (name) => {
    const url = `https://vivid.corporateaccountabilitytool.org/api/static/upload_mexico_img/${name}`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };

  return (
    <div ref={containerRef} className={cx("wrapper")}>
       {currentPage > 0 && (
        <button className={cx("prev-btn")} onClick={handlePrevPage}></button>
      )}

      {records?.map((item, index) => (
        <div className={cx("item")} key={index}>
          <div className={cx("item-image-container")}>
            <Image
              src={`https://vivid.corporateaccountabilitytool.org/api/static/upload_mexico_img/${item.image}`}
              alt="Capture Screen"
              className={cx("item-image")}
            />
          </div>
          <div className={cx("item-title")}>{item.title}</div>
          <div className={cx("item-content")}>
            <Link
              to={`https://vivid.corporateaccountabilitytool.org/api/static/upload_mexico_img/${item.image}`}
              target="_blank"
              className={cx("item-content-btn-left")}
            >
              <button className={cx("item-btn")}>Abrir</button>
              <button className={cx("item-feature-btn")}>
                <FiArrowUpRight className={cx("item-icon")} />
              </button>
            </Link>
            <div
              className={cx("item-content-btn")}
              onClick={() => handleDownloadImage(item.image)}
            >
              <button className={cx("item-btn")}>Descargar</button>
              <button className={cx("item-feature-btn")}>
                <IoMdDownload className={cx("item-icon")} />
              </button>
            </div>
          </div>
        </div>
      ))}

{currentPage < npage - 1 && (
        <button className={cx("next-btn")} onClick={handleNextPage}></button>
      )}
    </div>
  );
};

export default CustomSliderImgReport;
