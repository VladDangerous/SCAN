import style from "./documentcard.module.scss";
import type { ScanDocument } from "../../../types/search";

interface IDocumentCardProps {
  doc: ScanDocument;
}

/**
 * Декод HTML сущностей
 */
function decodeHtml(html: string) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

/**
 * Удаляем XML/HTML теги
 */
function cleanHtmlContent(htmlContent: string) {
  if (!htmlContent) return "";

  const decoded = decodeHtml(htmlContent);
  return decoded.replace(/(<([^>]+)>)/gi, "");
}

/**
 * Ищем первую картинку
 */
function extractImage(htmlContent: string) {
  if (!htmlContent) return null;

  const match = htmlContent.match(/<img[^>]+src="([^">]+)"/i);
  return match ? match[1] : null;
}

const DocumentCard: React.FC<IDocumentCardProps> = ({ doc }) => {
  console.log("DOC →", doc);
  console.log("MARKUP →", doc.content?.markup);

  const markup = doc.content?.markup || "";

  const text = cleanHtmlContent(markup);
  const image = extractImage(markup);

  const label = doc.attributes?.isTechNews
    ? "Технические новости"
    : doc.attributes?.isAnnouncement
    ? "Анонсы и события"
    : "Сводки новостей";

  return (
    <div className={style.card}>

      <div className={style.header}>
        <div>
          {new Date(doc.issueDate).toLocaleDateString("ru-RU")}
        </div>

        <a href={doc.url} target="_blank" rel="noreferrer">
          {doc.source?.name}
        </a>
      </div>

      <h3 className={style.title}>
        {doc.title?.text}
      </h3>

      <div className={style.category}>{label}</div>

      {image && (
        <div className={style.image}>
          <img src={image} alt="article" />
        </div>
      )}

      <div className={style.text}>{text}</div>

      <div className={style.footer}>
        <a
          href={doc.url}
          target="_blank"
          rel="noreferrer"
          className={style.button}
        >
          Читать в источнике
        </a>

        <div>
          {doc.attributes?.wordCount} слов
        </div>
      </div>
    </div>
  );
};

export default DocumentCard;
