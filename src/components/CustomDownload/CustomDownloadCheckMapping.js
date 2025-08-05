import * as XLSX from "xlsx";

const exportCheckMappingToExcel = (data, fileName) => {
  const formattedData = data.map((item, index) => ({
    No: index + 1,
    Date: item.date,
    Address: item.city + "/" + item.state,
    TypeOfViolation: (item.violation?.name === "Otro...") ? item.violation?.additionalInfo : item.violation?.name,
    Company: (item.company?.name === "Otro...") ? item.company?.additionalInfo : item.company?.name,
    Brand: (item.brand?.name === "Otro...") ? item.brand?.additionalInfo : item.brand?.name,
    Image: item.imgs?.[0] || "",
    Status:
      item.status === "submit"
        ? "Se revisó la presunta infracción"
        : item.status === "not-fault"
        ? "Medidas adoptadas"
        : item.status === "send-email"
        ? "Se detectó una presunta infracción"
        : item.status === "irrelevant"
        ? "Denuncias que no aplican"
        : "Medidas adoptadas",
  }));

  // Tạo một worksheet từ dữ liệu
  const worksheet = XLSX.utils.json_to_sheet(formattedData);

  // Tạo một workbook
  const workbook = XLSX.utils.book_new();

  // Thêm worksheet vào workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

  // Xuất file Excel
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};

export default exportCheckMappingToExcel;
