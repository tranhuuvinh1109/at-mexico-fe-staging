import React from "react";
import Styles from "./Paginate.module.scss";
import classNames from "classnames/bind";
import ReactPaginate from "react-paginate";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";

const cx = classNames.bind(Styles);

const Paginate = ({ npage, handlePageClick }) => {
  return (
    <>
      <ReactPaginate
        pageCount={npage}
        className={cx("pagination")}
        breakLabel="..."
        breakClassName={cx("break-page")}
        previousLabel={null}
        nextLabel={null}
        nextClassName={cx("next-page")}
        previousClassName={cx("prev-page")}
        pageClassName={cx("page-item")}
        pageLinkClassName={cx("page-link")}
        marginPagesDisplayed={3}
        pageRangeDisplayed={3}
        onPageChange={handlePageClick}
        activeClassName={cx("active")}
      />
    </>
  );
};

export default Paginate;
