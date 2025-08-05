import React, { useEffect, useState } from "react";
import classNames from "classnames/bind";
import Styles from "./AccountManagement.module.scss";
import { AiOutlineSearch } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { FaPen } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { deleteUser, getAllUsers } from "../../../redux/slices/app";
import CustomPaginate from "../../../components/CustomPaginate/CustomPaginate";
import AddUserForm from "../../../sections/main/AddUserForm";
import { IoClose } from "react-icons/io5";
import EditUserForm from "../../../sections/main/EditUserForm";
import { CircularProgress } from "@mui/material";
import useResponsive from "../../../hooks/useResponsive";
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaRegEdit } from "react-icons/fa";

const cx = classNames.bind(Styles);

const AddModal = ({ show, onHide, isLoadingAddUser }) => {
  useEffect(() => {
    if (show) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [show]);

  useEffect(() => {
    if (!isLoadingAddUser) {
      onHide();
    }
  }, [isLoadingAddUser]);

  return (
    <div
      className={cx("modal", show ? "show-modal" : "hidden-modal")}
      onClick={onHide}
    >
      <div
        className={cx("modal-container", show ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Agregar operador</span>
        {isLoadingAddUser ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button className={cx("close-btn")} onClick={onHide}>
              <IoClose className={cx("close-icon")} />
            </button>
            <AddUserForm onHide={onHide} />
          </>
        )}
      </div>
    </div>
  );
};

const EditModal = ({ showEdit, onHideEdit, data, isLoadingUpdateUser }) => {
  const [editData, setEditData] = useState({});

  useEffect(() => {
    if (showEdit) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [showEdit]);

  useEffect(() => {
    if (data) {
      setEditData(data);
    }
  }, [data]);

  useEffect(() => {
    if (!isLoadingUpdateUser) {
      onHideEdit();
    }
  }, [isLoadingUpdateUser]);

  return (
    <div
      className={cx("modal", showEdit ? "show-modal" : "hidden-modal")}
      onClick={onHideEdit}
    >
      <div
        className={cx("modal-container", showEdit ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>
          Editar la información de la cuenta
        </span>
        {isLoadingUpdateUser ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button className={cx("close-btn")} onClick={onHideEdit}>
              <IoClose className={cx("close-icon")} />
            </button>
            <EditUserForm
              onHide={onHideEdit}
              data={editData}
              isLoadingUpdateUser={isLoadingUpdateUser}
            />
          </>
        )}
      </div>
    </div>
  );
};

const DeleteModal = ({
  showDelete,
  onHideDelete,
  deleteID,
  isLoadingDeleteUser,
}) => {
  const dispatch = useDispatch();

  const [ID, setID] = useState("");

  useEffect(() => {
    if (showDelete) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [showDelete]);

  useEffect(() => {
    setID(deleteID);
  }, [deleteID]);

  useEffect(() => {
    if (!isLoadingDeleteUser) {
      onHideDelete();
    }
  }, [isLoadingDeleteUser]);

  const handleClose = async () => {
    try {
      dispatch(deleteUser(ID));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", showDelete ? "show-modal" : "hidden-modal")}
      onClick={onHideDelete}
    >
      <div
        className={cx(
          "modal-delete-container",
          showDelete ? "slide-in" : "slide-out"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Eliminar usuario</span>
        <span className={cx("modal-delete-content")}>
          ¿Estás seguro de que deseas eliminar a este usuario?
        </span>
        {isLoadingDeleteUser ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button className={cx("close-btn")} onClick={onHideDelete}>
              <IoClose className={cx("close-icon")} />
            </button>
            <div className={cx("footer-btn")}>
              <button className={cx("cancel-btn")} onClick={onHideDelete}>
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const AccountManagement = () => {
  const dispatch = useDispatch();

  const [value, setValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [add, setAdd] = useState(false);
  const [edit, setEdit] = useState(false);
  const [editData, setEditData] = useState({});
  const [showDelete, setShowDelete] = useState(false);
  const [deleteID, setDeleteID] = useState("");

  const {
    users,
    status,
    isLoadingUpdateUser,
    isLoadingDeleteUser,
    isLoadingAddUser,
  } = useSelector((state) => state.app);

  useEffect(() => {
    dispatch(getAllUsers());
  }, [status]);

  useEffect(() => {
    setSearchValue(users);
  }, [users]);

  const [currentPage, setCurrentPage] = useState(0);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const lastIndex = currentPage + recordsPerPage;
  const records = searchValue?.slice(currentPage, lastIndex);
  const npage = Math.ceil(searchValue?.length / recordsPerPage);

  const handlePageClick = (e) => {
    const newCurrentPage = (e.selected * recordsPerPage) % users.length;
    setCurrentPage(newCurrentPage);
  };

  const handleChange = (e) => {
    setRecordsPerPage(e.target.value);
  };

  const handleEdit = (data) => {
    setEdit(true);
    setEditData(data);
  };

  const handleDelete = (data) => {
    setShowDelete(true);
    setDeleteID(data);
  };

  const isDesktop = useResponsive("up", "md");

  return (
    <div className={cx("wrapper")}>
      <span className={cx("title")}>Gestión de cuentas</span>
      <div className={cx("filter")}>
        <div className={cx("search-filter")}>
          <div className={cx("search")}>
            <input
              value={value}
              type="text"
              className={cx("search-input")}
              placeholder="Búsqueda"
              onChange={(e) => setValue(e.target.value)}
            />
            <AiOutlineSearch className={cx("search-icon")} />
          </div>
          {isDesktop ? (
            <button className={cx("apply-btn")}>Aplicar</button>
          ) : (
            ""
          )}
        </div>

        {isDesktop ? (
          <button className={cx("add-btn")} onClick={() => setAdd(true)}>
            Agregar operador
          </button>
        ) : (
          <button className={cx("add-mobile-btn")} onClick={() => setAdd(true)}>
            <IoIosAddCircleOutline className={cx("add-mobile-icon")} />
          </button>
        )}
      </div>

      {isDesktop ? (
        <div className={cx("table-wrapper")}>
          <table className={cx("table")}>
            <thead>
              <tr>
                <th width="5%" className={cx("table-title")}>
                  N°
                </th>
                <th width="15%" className={cx("table-title")}>
                  Nombre completo
                </th>
                <th width="20%" className={cx("table-title")}>
                  Email
                </th>
                <th width="15%" className={cx("table-title")}>
                  Número de teléfono
                </th>
                <th width="15%" className={cx("table-title")}>
                  Autoridad
                </th>
                <th width="15%" className={cx("table-title")}>
                  Editar
                </th>
                <th width="15%" className={cx("table-title")}>
                  Eliminar
                </th>
              </tr>
            </thead>
            <tbody>
              {users?.map((item, index) => (
                <tr key={index}>
                  <td className={cx("table-content")}>{index + 1}</td>
                  <td className={cx("table-content")}>{item.full_name}</td>
                  <td className={cx("table-content")}>{item.email}</td>
                  <td className={cx("table-content")}>{item.phone_number}</td>
                  <td className={cx("table-content")}>{item.role}</td>
                  <td className={cx("table-content")}>
                    <FaPen
                      className={cx("edit-btn")}
                      onClick={() => handleEdit(item)}
                    />
                  </td>
                  <td className={cx("table-content")}>
                    <MdDelete
                      className={cx("delete-btn")}
                      onClick={() => handleDelete(item._id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={cx("display")}>
            <div className={cx("showing")}>
              <span className={cx("filter-title")}>Muestra:</span>
              <select className={cx("select-input")} onChange={handleChange}>
                <option defaultValue={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </div>

            <CustomPaginate npage={npage} handlePageClick={handlePageClick} />
          </div>
        </div>
      ) : (
        <div className={cx("management")}>
          {users?.map((item, index) => (
            <div className={cx("management-item")} key={index}>
              <div className={cx("management-info")}>
                <span
                  className={cx(
                    "role",
                    item.role === "OPERATOR" ? "operator" : "supervisor"
                  )}
                >
                  {item.role}
                </span>
                <span className={cx("management-title")}>{item.full_name}</span>
                <span className={cx("management-header")}>
                  Email: <span className={cx("management-title")}>{item.email}</span>
                </span>
                <span className={cx("management-header")}>
                  Número de teléfono: <span className={cx("management-title")}>{item.phone_number}</span>
                </span>
              </div>
              <button className={cx("edit-mobile-btn")} onClick={() => handleEdit(item)}>
                <FaRegEdit className={cx("edit-mobile-icon")} />
              </button>
            </div>
          ))}
        </div>
      )}

      <AddModal
        show={add}
        onHide={() => setAdd(false)}
        isLoadingAddUser={isLoadingAddUser}
      />
      <EditModal
        showEdit={edit}
        onHideEdit={() => setEdit(false)}
        data={editData}
        isLoadingUpdateUser={isLoadingUpdateUser}
      />
      <DeleteModal
        showDelete={showDelete}
        onHideDelete={() => setShowDelete(false)}
        deleteID={deleteID}
        isLoadingDeleteUser={isLoadingDeleteUser}
      />
    </div>
  );
};

export default AccountManagement;
