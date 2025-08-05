import * as XLSX from "xlsx";

const exportToExcel = (data, fileName) => {
  const formattedData = data.map((item, index) => ({
    "No.": index + 1,
    "Marca": item.brand.name,
    "Empresa": item.company.name,
    "Subtítulo": item.caption,
    "País": item.country?.name || "México",
    "Fecha de creación": item.created_at,
    "Enlace": item.link,
    "Imagen": item.image,
    "Estado de detección": item.detection_result.status,
    "Códigos de infracción": item.detection_result.violation_code
      .map((value) => value.name)
      .join("\n"),
    "Tipos de infracción": item.detection_result.violation_types
      .map((value) => value.name)
      .join("\n"),
    "Estado de detección en México": item.detection_result.mex_status,
    "Códigos de infracción en México": item.detection_result.mex_violation_code
      .map((value) => value.name)
      .join("\n"),
    "Tipos de infracción en México": item.detection_result.mex_violation_types
      .map((value) => value.name)
      .join("\n"),
    "Estado": item.status === "PENDING" ? "Pendiente" : item.status,
  }));

  const worksheet = XLSX.utils.json_to_sheet(formattedData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Hoja1");
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};

export default exportToExcel;
