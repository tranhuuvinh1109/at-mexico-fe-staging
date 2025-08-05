import React, { useState } from "react";
import classNames from "classnames/bind";
import Styles from "./FAQ.module.scss";
import { IoIosArrowDown } from "react-icons/io";
import { Link } from "react-router-dom";
import Image from "../../../components/Image/Image";
import images from "../../../assets/images/images";
import { FiSearch } from "react-icons/fi";

const cx = classNames.bind(Styles);

const FAQ = () => {
  const [isCode, setIsCode] = useState(false);
  const [isAchieveCode, setIsAchieveCode] = useState(false);
  const [isProtectCode, setIsProtectCode] = useState(false);
  const [isBan, setIsBan] = useState(false);
  const [isCompany, setIsCompany] = useState(false);
  const [isResponsibilities, setIsResponsibilities] = useState(false);
  const [isRole, setIsRole] = useState(false);
  const [isMonitor, setIsMonitor] = useState(false);
  const [isProducts, setIsProducts] = useState(false);
  const [isExample, setIsExample] = useState(false);
  const [isGoal, setIsGoal] = useState(false);
  const [isMainComponents, setIsComponents] = useState(false);
  const [isNational, setIsNational] = useState(false);
  const [isPlatform, setIsPlatform] = useState(false);
  const [isDifferent, setIsDifferent] = useState(false);
  const [isPostPublic, setIsPostPublic] = useState(false);
  const [isReport, setIsReport] = useState(false);
  const [isViolation, setIsViolation] = useState(false);

  return (
    <div className={cx("wrapper")}>
      <span className={cx("title")}>ACERCA DEL CÓDIGO</span>
      <div className={cx("item")}>
        <div className={cx("item-btn")} onClick={() => setIsCode(!isCode)}>
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>¿Qué es “el Código”?</span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>

        {isCode ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>
              El Código Internacional de Comercialización de Sucedáneos de la
              Leche Materna fue adoptado por la Asamblea Mundial de la Salud
              (AMS), el máximo órgano internacional de formulación de políticas
              de salud pública, en 1981. Establece requisitos mínimos para
              regular la comercialización de sucedáneos de la leche materna,
              biberones y chupones, y tiene como objetivo detener la
              comercialización agresiva e inapropiada de los mismos.
            </span>
            <span className={cx("item-content")}>
              Mucho ha cambiado desde 1981, incluidos avances en la
              investigación sobre los riesgos de no amamantar, cambios en las
              técnicas de comercialización y el desarrollo de productos nuevos y
              a menudo innecesarios.
            </span>
            <span className={cx("item-content")}>
              Una serie de resoluciones posteriores de la Asamblea Mundial de la
              Salud han mantenido actualizado el Código, con el objeto de
              abordar estos cambios y cerrar algunas de las lagunas del
              documento original. Estas resoluciones tienen el mismo estatus que
              el propio Código.
            </span>
            <span className={cx("item-content")}>
              Las Directrices de la OMS para poner fin a la promoción inadecuada
              de alimentos para lactantes y niños pequeños ofrecen a los
              gobiernos recomendaciones para seguir promoviendo, protegiendo y
              apoyando la lactancia materna; prevenir la obesidad y las
              enfermedades no transmisibles; y promover dietas saludables para
              lactantes y niños pequeños. La Asamblea Mundial de la Salud ha
              instado a los gobiernos a que apliquen las recomendaciones de las
              Directrices.
            </span>
            <span className={cx("item-content")}>
              La proliferación de resoluciones y la Guía han sido avances
              esenciales, pero pueden generar confusión respecto del alcance de
              estos documentos y que es lo que se entiende por el término "el
              Código".
            </span>
            <span className={cx("item-content")}>
              Las referencias al “Código” deben entenderse como referencias al
              Código más las resoluciones subsiguientes de la Asamblea Mundial
              de la Salud y sus Directrices.
            </span>
            <span className={cx("item-content")}>
              A menudo, los fabricantes y distribuidores de productos
              contemplados en el Código sólo se refieren al documento original,
              ignorando las disposiciones más recientes y a menudo más estrictas
              de las resoluciones y orientaciones posteriores.
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div
          className={cx("item-btn")}
          onClick={() => setIsAchieveCode(!isAchieveCode)}
        >
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿Qué se pretende lograr con el Código?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isAchieveCode ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>
              El objetivo del Código es: “contribuir a la provisión de una
              nutrición segura y adecuada para los lactantes, mediante la
              protección y promoción de la lactancia materna y asegurar la
              “utilización adecuada de sucedáneos de la leche materna, cuando
              sean necesarios, sobre la base de una información adecuada y
              mediante una comercialización y distribución apropiadas”.
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div
          className={cx("item-btn")}
          onClick={() => setIsProtectCode(!isProtectCode)}
        >
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿Cómo protege el Código al público en general contra la publicidad
            inapropiada?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isProtectCode ? (
          <ul className={cx("item-content-wrapper")}>
            <li className={cx("item-content")}>
              Prohibición de cualquier forma de promoción de los productos
              lácteos, biberones y chupones.
            </li>
            <li className={cx("item-content")}>
              Prohibición de la promoción inadecuada de alimentos para lactantes
              y niños pequeños.
            </li>
          </ul>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div className={cx("item-btn")} onClick={() => setIsBan(!isBan)}>
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿El Código pretende prohibir la venta o uso de fórmulas
            comerciales infantiles, biberones y chupones?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isBan ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>
              No, pretende garantizar su uso sólo “cuando sean necesarios”.
              El preámbulo del Código destaca “la vulnerabilidad de los lactantes
              en los primeros meses de vida y los riesgos que entrañan las prácticas
              de alimentación inadecuadas, incluido el uso innecesario e indebido de
              sucedáneos de la leche materna” y reconoce que “la comercialización de
              sucedáneos de la leche materna requiere un tratamiento especial, lo que
              hace que las prácticas de comercialización habituales sean inadecuadas
              para estos productos”.
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div
          className={cx("item-btn")}
          onClick={() => setIsCompany(!isCompany)}
        >
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿Qué tienen prohibido hacer las empresas (fabricantes y
            distribuidores)?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isCompany ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>
              Los fabricantes y distribuidores tienen prohibido hacer publicidad
              y utilizar otras formas de promoción para:
            </span>
            <ul className={cx("item-list")}>
              <li className={cx("item-content-special")}>
                Todos los productos lácteos destinados a lactantes y niños
                pequeños hasta la edad de 36 meses;
              </li>
              <li className={cx("item-content-special")}>
                Productos no lácteos comercializados para bebés menores de 6
                meses; y
              </li>
              <li className={cx("item-content-special")}>
                Biberones y chupones.
              </li>
            </ul>
            <ul className={cx("item-list")}>
              <li className={cx("item-content")}>
                Se prohíbe la promoción inapropiada de alimentos para lactantes
                y niños pequeños.
              </li>
              <li className={cx("item-content")}>
                Las empresas que comercializan alimentos para lactantes y niños
                pequeños no pueden crear conflictos de interés dentro del
                sistema de atención de la salud al:
              </li>
              <ul className={cx("item-list-special")}>
                <li className={cx("item-content-special")}>
                  Proporcionar muestras gratuitas o alimentos a precio reducido
                  para bebés o niños pequeños;
                </li>
                <li className={cx("item-content-special")}>
                  Donación de equipos o servicios;
                </li>
                <li className={cx("item-content-special")}>
                  Incentivos al personal sanitario;
                </li>
                <li className={cx("item-content-special")}>
                  Utilizar instalaciones sanitarias para albergar eventos,
                  concursos o campañas;
                </li>
                <li className={cx("item-content-special")}>
                  Cupones a cuidadores y familiares;
                </li>
                <li className={cx("item-content-special")}>
                  Proporcionar educación directa o indirecta a los padres y
                  otros cuidadores sobre la alimentación de lactantes y niños
                  pequeños en los centros de salud; y
                </li>
                <li className={cx("item-content-special")}>
                  Patrocinio de reuniones de profesionales de la salud y
                  reuniones científicas.
                </li>
              </ul>
              <li className={cx("item-content")}>
                Los productos alimenticios comprendidos en el ámbito de
                aplicación del Código deben cumplir las normas de calidad
                aplicables recomendadas por la Comisión del Codex Alimentarius y
                el Código del Codex de Prácticas de Higiene para Alimentos para
                Lactantes y Niños.
              </li>
              <li className={cx("item-content")}>
                Como complemento a la responsabilidad principal del gobierno de
                supervisar el cumplimiento del Código, los fabricantes y
                distribuidores deberían supervisar sus propias prácticas para
                garantizar el cumplimiento del Código.
              </li>
            </ul>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div
          className={cx("item-btn")}
          onClick={() => setIsResponsibilities(!isResponsibilities)}
        >
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿Cuáles son las responsabilidades de los profesionales de la salud,
            los trabajadores de la salud y el sistema de atención de salud?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isResponsibilities ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>
              Las autoridades sanitarias son responsables de tomar las medidas
              adecuadas para fomentar y proteger la lactancia materna y promover
              los principios del Código.
            </span>
            <ul className={cx("item-list")}>
              <li className={cx("item-content-special")}>
                Se prohíbe utilizar el sistema de atención de salud y los
                centros de salud para promover los productos incluidos bajo el
                alcance del Código.
              </li>
              <li className={cx("item-content-special")}>
                Los trabajadores de la salud deben fomentar y proteger la
                lactancia materna y familiarizarse con sus responsabilidades en
                virtud del Código.
              </li>
            </ul>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div className={cx("item-btn")} onClick={() => setIsRole(!isRole)}>
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿Cómo pueden el público y la sociedad civil desempeñar un papel en
            el seguimiento del Código?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isRole ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>
              Como complemento de la responsabilidad principal del gobierno de
              supervisar el cumplimiento del Código, el público en general
              –incluidos, los grupos profesionales, las organizaciones no
              gubernamentales, las instituciones y las personas interesadas– es
              responsable de llamar la atención de los fabricantes y
              distribuidores sobre las violaciones e informar a la autoridad
              gubernamental correspondiente.
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div
          className={cx("item-btn")}
          onClick={() => setIsMonitor(!isMonitor)}
        >
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿Por qué debemos monitorear?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isMonitor ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>
              Las empresas se comportan mejor cuando saben que están siendo
              vigiladas. Por ello, la vigilancia es esencial para garantizar que
              las empresas que comercializan productos de alimentación infantil
              se adhieren al Código Internacional. Esta vigilancia debería
              llevarse a cabo en todos los países, independientemente de que
              exista o no una medida nacional que aplique el Código
              Internacional.
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div
          className={cx("item-btn")}
          onClick={() => setIsProducts(!isProducts)}
        >
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿Qué productos están cubiertos por el Código?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isProducts ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>El Código abarca:</span>
            <ul className={cx("item-list")}>
              <li className={cx("item-content-special")}>
                Cualquier leche comercializada específicamente para la
                alimentación de lactantes y niños pequeños hasta los 3 años de
                edad, incluidas las fórmulas y bebidas para lactantes y niños
                pequeños (a menudo denominadas leches de crecimiento o leches
                para niños pequeños );
              </li>
              <li className={cx("item-content-special")}>
                Cualquier otro producto comercializado o de otra manera
                representado como adecuado para la alimentación de bebés de
                hasta 6 meses de edad, ya que cualquier alimento que se le dé a
                un bebé antes de los 6 meses de edad reemplazará a la leche
                materna, incluida el agua;
              </li>
              <li className={cx("item-content-special")}>
                Biberones y chupones;
              </li>
              <li className={cx("item-content-special")}>
                Alimentos producidos industrialmente que se comercializan como
                adecuados para bebés y niños pequeños desde los 6 meses hasta
                los 36 meses de edad.
              </li>
            </ul>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div
          className={cx("item-btn")}
          onClick={() => setIsExample(!isExample)}
        >
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿Cuáles son algunos ejemplos de prácticas promocionales relacionadas
            con los biberones, chupones y formulas infantiles que están
            prohibidas?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isExample ? (
          <ul className={cx("item-content-wrapper")}>
            <li className={cx("item-content")}>
              Publicidad de todo tipo en cualquier medio, incluyendo vallas
              publicitarias, impresos, televisión, radio o cualquier forma de
              marketing digital;
            </li>
            <li className={cx("item-content")}>
              Dispositivos en puntos de venta minorista, tales como exhibidores
              especiales, cupones de descuento, primas, descuentos, ventas
              especiales, productos con pérdidas, ventas vinculadas, premios o
              regalos;
            </li>
            <li className={cx("item-content")}>
              Dar muestras de un producto cubierto por el Código a mujeres
              embarazadas, madres o miembros de sus familias;
            </li>
            <li className={cx("item-content")}>
              Donación o distribución de información o material educativo
              referente a la alimentación del lactante y del niño pequeño, o
              realización de cualquier función educativa relacionada con la
              alimentación del lactante y del niño pequeño;
            </li>
            <li className={cx("item-content")}>
              Distribución a mujeres embarazadas o madres de lactantes y niños
              pequeños de obsequios de artículos o utensilios que puedan
              promover el uso de BMS o alimentación con biberón;
            </li>
            <li className={cx("item-content")}>
              Donación o distribución de productos cubiertos por el Código en
              situaciones humanitarias (de emergencia);
            </li>
            <li className={cx("item-content")}>
              Patrocinio de eventos, líneas telefónicas de asesoramiento,
              campañas o programas relacionados con la alimentación de lactantes
              y niños pequeños o temas relacionados; y
            </li>
            <li className={cx("item-content")}>
              Establecer relaciones directas o indirectas con los padres y otros
              cuidadores a través de clubs de bebés, grupos de redes sociales,
              clases de cuidado infantil, concursos y cualquier otro medio.
            </li>
          </ul>
        ) : (
          ""
        )}
      </div>

      <div className={cx("item")}>
        <div className={cx("item-btn")} onClick={() => setIsGoal(!isGoal)}>
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿Cuál es el objetivo principal de esta plataforma?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isGoal ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>
              El objetivo principal de esta plataforma es facilitar el
              seguimiento del Código en México para proteger la lactancia
              materna y la alimentación del lactante y del niño pequeño de ser
              socavadas por una comercialización inapropiada.
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div
          className={cx("item-btn")}
          onClick={() => setIsComponents(!isMainComponents)}
        >
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿Cuáles son los principales componentes de Código Lactancia México?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isMainComponents ? (
          <ul className={cx("item-content-wrapper")}>
            <li className={cx("item-content")}>
              Una{" "}
              <Link
                to="http://mexico.codigolactancia.org/detection"
                target="_blank"
                className={cx("item-link")}
              >
                herramienta de IA para la detección automática{" "}
              </Link>
              de violaciones en plataformas digitales
            </li>
            <li className={cx("item-content")}>
              Un{" "}
              <Link
                to="http://mexico.codigolactancia.org/jot-form"
                target="_blank"
                className={cx("item-link")}
              >
                formulario de denuncia en línea para
              </Link>
              que el público y los trabajadores de la salud informen sobre
              presuntas infracciones (específicamente para entornos no
              digitales) y un mapa vinculado con ubicaciones en vivo
            </li>
            <li className={cx("item-content")}>
              Un{" "}
              <Link
                to="http://mexico.codigolactancia.org/resource-center"
                target="_blank"
                className={cx("item-link")}
              >
                centro electrónico para{" "}
              </Link>
              materiales de referencia y promoción relacionados con el Código
            </li>
          </ul>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div
          className={cx("item-btn")}
          onClick={() => setIsNational(!isNational)}
        >
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿Existe normativa nacional que regule el Código en México?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isNational ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>
              Por supuesto. Existen normas nacionales que regulan el Código y
              nuestras actividades de seguimiento también contribuirán a su
              cumplimiento.
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div
          className={cx("item-btn")}
          onClick={() => setIsPlatform(!isPlatform)}
        >
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿Esta plataforma también apoya la aplicación de las leyes?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isPlatform ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>
              Sí. Los datos recopilados por el detector automático de IA se
              compartirán con la agencia gubernamental pertinente para su
              aplicación. Las presuntas infracciones denunciadas a través del
              formulario en línea por los usuarios se revisarán y luego se
              remitirán a la agencia gubernamental pertinente para que tome las
              medidas correspondientes.
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div
          className={cx("item-btn")}
          onClick={() => setIsDifferent(!isDifferent)}
        >
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿En qué se diferencia el monitoreo de la aplicación de las leyes?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isDifferent ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>
              A diferencia del monitoreo, la aplicación de la ley está vinculada
              a sanciones legales y debe cumplir con estrictos procedimientos
              legales de investigación y procesamiento. La aplicación de la ley
              es útil para obligar a que se respeten las leyes y los reglamentos
              , pero depende de un sistema policial eficiente, una
              infraestructura jurídica sólida y un sistema judicial
              independiente. Estos factores no siempre están presentes a nivel
              nacional , por lo que la supervisión es un mecanismo útil para
              fomentar el cumplimiento del Código. La supervisión y la
              aplicación de la ley pueden coexistir. Las empresas y otros
              infractores pueden ser procesados o se pueden descubrir
              violaciones del Código a través de las pruebas reunidas durante la
              supervisión.
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div
          className={cx("item-btn")}
          onClick={() => setIsPostPublic(!isPostPublic)}
        >
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿Cómo se aseguran de que todas las entradas publicadas en Código
            Lactancia México sean infracciones?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isPostPublic ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>
              Contamos con un proceso de revisión interna para garantizar que
              las entradas sean infracciones confirmadas por personas expertas antes de ser publicadas
              en la página pública de la plataforma.
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div className={cx("item-btn")} onClick={() => setIsReport(!isReport)}>
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            Si veo algo que me gustaría denunciar, pero no estoy seguro de si se
            trata de una infracción, ¿qué debo hacer?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isReport ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>
              De todas formas, debe denunciarlo. Contamos con un proceso de revisión
              interna para garantizar que solo se publiquen las infracciones confirmadas.
              También puede visitar nuestra página “Acerca del Código” para obtener
              más información sobre las infracciones.
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className={cx("item")}>
        <div
          className={cx("item-btn")}
          onClick={() => setIsViolation(!isViolation)}
        >
          <FiSearch className={cx("content-item-icon")} />
          <span className={cx("content-item-title")}>
            ¿Qué sucede después de denunciar una infracción?
          </span>
          <IoIosArrowDown className={cx("dropdown-icon")} />
        </div>
        {isViolation ? (
          <div className={cx("item-content-wrapper")}>
            <span className={cx("item-content")}>
              Recibirá un correo electrónico automático para confirmar que hemos
              recibido su informe. Una vez que nuestro equipo haya confirmado su
              informe como una infracción, la infracción denunciada aparecerá en
              la{" "}
              <Link
                to={
                  "http://mexico.codigolactancia.org/check-mapping"
                }
                target="_blank"
                className={cx("item-link")}
              >
                página pública{" "}
              </Link>
              “RASTREA TU DENUNCIA”. La ubicación donde se encontró la
              infracción aparecerá como un pin en el mapa y la infracción
              denunciada se enviará a la agencia de control o cumplimiento
              correspondiente para que tome las medidas pertinentes. Una vez que
              recibamos información de que se han tomado las medidas
              pertinentes, aparecerá el nuevo estado y el pin se eliminará del
              mapa. Sin embargo, la infracción denunciada permanecerá en la
              página pública.
            </span>
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default FAQ;
