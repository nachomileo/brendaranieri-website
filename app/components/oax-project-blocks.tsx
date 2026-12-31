import type { ReactNode } from "react";
import type { ProjectRecord } from "../../lib/projects";
import { ZoomableArtworkImage } from "./zoomable-artwork-image";
import { oaxContext, oaxRoomText } from "../../data/oax-room-text";

type OaxImage = { src: string; alt: string };

function GalleryImage({ image }: { image: OaxImage }) {
  return <ZoomableArtworkImage image={image} sizes="(max-width: 760px) 100vw, 72vw" />;
}

function InformationIndex({ label, items }: { label: string; items: Array<[string, ReactNode]> }) {
  return <dl className="oax-compact-facts" aria-label={label}>{items.map(([term, description]) => <div key={term}><dt>{term}</dt><dd>{description}</dd></div>)}</dl>;
}

function selectFeature(images: OaxImage[], filename: string) {
  return images.find((image) => decodeURIComponent(image.src).endsWith(`/${filename}`)) ?? images[0];
}

function CompactGallery({ images, label }: { images: OaxImage[]; label: string }) {
  return <div className="oax-masonry-grid" aria-label={label}>{images.map((image) => (
    <figure key={image.src}><GalleryImage image={image} /></figure>
  ))}</div>;
}

export function OaxProjectBlocks({ project, images, rayograms, fieldArchive, studio, exhibition, language = "es" }: { project: ProjectRecord; images: OaxImage[]; rayograms: OaxImage[]; fieldArchive: OaxImage[]; studio: OaxImage[]; exhibition: OaxImage[]; language?: "es" | "en" }) {
  const isEs = language === "es";
  const paragraphs = oaxContext[language];
  const removed = new Set([
    "photo-2026-10-31-16-48-03.webp", "photo-2026-10-31-16-48-04.webp", "photo-2026-10-31-11-00-48-2.webp",
    "oax-car-38-57.webp", "iberoameca-carabanchel-inauguracion-178.webp",
    "expo-iberoamerica-y-carabanchel-2026-9.webp", "expo-iberoamerica-y-carabanchel-2026-29.webp",
    "iberoameca-carabanchel-inauguracion-152.webp",
    "iberoameca-carabanchel-inauguracion-60.webp", "photo-2026-10-31-11-00-48.webp",
    "expo-bid-oax-car-38-57-totem.webp",
  ]);
  const filename = (image: OaxImage) => image.src.split("/").at(-1) ?? "";
  const generalNames = new Set(["expo-bid-oax-car-38-57-instalacion-agua.webp", ...[20, 23, 3, 89].map((number) => `expo-iberoamerica-y-carabanchel-2026-${number}.webp`)]);
  const published = exhibition.filter((image) => !removed.has(filename(image)));
  const views = published.filter((image) => generalNames.has(filename(image)));
  const details = published.filter(({ src }) => src.includes("/expo-") && !generalNames.has(src.split("/").at(-1) ?? ""));
  const opening = published.filter(({ src }) => !src.includes("/expo-"));
  const cover = selectFeature(views, "expo-bid-oax-car-38-57-instalacion-agua.webp");
  // The cover already opens the page, so the BID gallery starts with the other views.
  const galleryViews = views.filter((image) => image !== cover);
  const mixedPhotos = Array.from({ length: Math.max(galleryViews.length, details.length, opening.length) }, (_, index) =>
    [galleryViews[index], opening[index], details[index]].filter((image): image is OaxImage => Boolean(image)),
  ).flat();
  const chapters = [
    { id: "oax-bid", title: isEs ? "Exposición BID" : "BID exhibition", date: isEs ? "Noviembre de 2026" : "November 2026", photos: mixedPhotos },
    { id: "oax-open-studio", title: "Open Studio", date: isEs ? "Marzo de 2026" : "March 2026", photos: images },
    { id: "oax-montaje", title: isEs ? "Procesos y ensayos en el taller" : "Studio processes and experiments", date: isEs ? "Octubre de 2026" : "October 2026", photos: studio },
  ];

  return <div className="oax-block-system">
    <section className="oax-compact-block" id="oax-project" aria-labelledby="oax-project-title">
      <header className="is-title-only"><h2 id="oax-project-title">{isEs ? "El proyecto" : "The project"}</h2></header>
      <InformationIndex label="Índice de información del proyecto" items={[
        ["Período", project.period], ["Territorios", project.place], ["Marco institucional", "BID26 / DiMaD / Central de Diseño, Matadero Madrid"], ["Comisariado por", "Manoj Sawlani"],
        ["Materiales", <><strong>Instalación cerámica hidráulica.</strong><br />
          <span>Porcelana, caolín silvestre, arcilla silvestre de Carabanchel, ladrillo, esmaltes formulados con cenizas vegetales del entorno y polvo de obra de esta sala expositiva, residuos de los talleres participantes, piedra volcánica, metal, agua y sistema de circulación en circuito cerrado.</span><br />
          <span>Dimensiones variables.</span></>],
      ]} />
      <div className="oax-project-opening">
        {cover && <figure><GalleryImage image={cover} /></figure>}
        <nav className="oax-block-index" aria-label={isEs ? "Índice del archivo" : "Archive index"}>
          <a href="#oax-bid"><span>01</span><strong>{isEs ? "Exposición BID" : "BID Exhibition"}</strong></a>
          <a href="#oax-open-studio"><span>02</span><strong>{isEs ? "Open Studio-Procesos" : "Open Studio-Processes"}</strong></a>
          <a href="#oax-situated-archive"><span>03</span><strong>{isEs ? "Archivo Investigación Material" : "Material Research Archive"}</strong></a>
        </nav>
      </div>
      <article className="oax-inline-copy"><span>{isEs ? "Contexto y proceso" : "Context and process"}</span><div>{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div></article>
    </section>

    {chapters.map(({ id, title, date, photos }) => (
      <section className="oax-compact-block" id={id} key={id} aria-labelledby={`${id}-title`}>
        <header>
          <span>{id === "oax-open-studio" ? "02" : id === "oax-bid" ? "01" : ""}</span>
          <h2 id={`${id}-title`}>{title}</h2>
          {id === "oax-montaje" && <p>{date}</p>}
          {id !== "oax-montaje" && (
            <div className="oax-bid-visit">
              <p><strong>{id === "oax-bid" ? "Espacio Hilo Rojo, Carabanchel" : "Fresca. La Nave, Carabanchel"}</strong><br />{date}</p>
              {id === "oax-bid" && <a href="#oax-texto-sala">{isEs ? "Leer el texto de sala" : "Read the exhibition text"}</a>}
            </div>
          )}
        </header>
        <CompactGallery images={photos} label={title} />
        {id === "oax-bid" && (
          <section id="oax-texto-sala" aria-labelledby="oax-texto-sala-title">
            <article className="oax-inline-copy">
              <span id="oax-texto-sala-title" role="heading" aria-level={3}>{isEs ? "Texto de sala" : "Exhibition text · Spanish"}</span>
              <div lang="es">{oaxRoomText.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            </article>
          </section>
        )}
      </section>
    ))}
    <div role="group" aria-label={isEs ? "Archivo Investigación Material" : "Material Research Archive"}>
    <section className="oax-compact-block" id="oax-situated-archive" aria-labelledby="oax-archive-title">
      <header><span>03</span><h2 id="oax-archive-title">{isEs ? "Archivo Investigación Material" : "Carabanchel material research archive"}</h2><div><p>{isEs ? "Fotografías analógicas de 35 mm tomadas durante el desarrollo del proyecto. El archivo reúne escenas de producción en el taller, pruebas sistemáticas con materiales recolectados del paisaje urbano, visitas a los talleres del barrio para recuperar materia y registros de la preparación de la cocción a leña de algunas de las piezas." : "35 mm analogue photographs taken during the development of the project. The archive brings together studio production, systematic tests with materials gathered from the urban landscape, visits to neighbourhood workshops to recover matter, and records of preparations for the wood firing of several pieces."}</p></div></header>
      <InformationIndex label="Índice del archivo de investigación situada" items={[
        ["Soporte", "Fotografía analógica de 35 mm"], ["Contexto", "Taller y paisaje urbano de Carabanchel"], ["Procesos", "Recolección, pruebas de materiales y producción"], ["Cocción", "Preparación y cocción a leña"],
      ]} />
      <CompactGallery images={fieldArchive} label="Registros analógicos del proceso" />
    </section>

    <section className="oax-compact-block" id="oax-rayograms" aria-labelledby="oax-ray-title">
      <header><span aria-hidden="true" /><h2 id="oax-ray-title">{isEs ? "Archivo rayogramas de agua" : "Water rayogram archive"}</h2><div><p>{isEs ? "El agua resultante de la decantación de arcilla de Carabanchel, recolectada en un espacio en obra, se trasladó al laboratorio para producir fotografías sin cámara junto a la artista Ana Paes. Las imágenes fueron montadas sobre papel con la ayuda de la grabadora Paula Cid Cerezo y su tórculo." : "Water from the settling of Carabanchel clay, gathered at a construction site, was taken to the laboratory to produce cameraless photographs with artist Ana Paes. The images were mounted on paper with printmaker Paula Cid Cerezo and her etching press."}</p></div></header>
      <InformationIndex label="Índice del archivo de rayogramas" items={[
        ["Técnica", "Fotografía sin cámara"], ["Materiales", "Agua de arcilla decantada, papel fotosensible, material de revelado fotográfico y papel de grabado"], ["En colaboración con", "Ana Paes / artista"], ["Montaje", "Paula Cid Cerezo / grabadora"],
      ]} />
      <CompactGallery images={rayograms} label="Procesos de co-creación y rayogramas de agua" />
    </section>
    </div>
  </div>;
}
