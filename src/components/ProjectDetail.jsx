import React, { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

import { styles } from "../styles";
import { findProject } from "../constants/showcase";
import Lightbox from "./Lightbox";

const PdfButton = ({ href }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block shrink-0 whitespace-nowrap bg-tertiary text-white font-bold py-3 px-8 rounded-xl shadow-md shadow-primary border border-[#915EFF] hover:bg-[#915EFF]"
  >
    Explore Entire Product
  </a>
);

const Section = ({ title, children }) => (
  <section className="mt-16">
    <h2 className={styles.sectionSubText}>{title}</h2>
    <div className="mt-5">{children}</div>
  </section>
);

const Points = ({ items, className }) => (
  <ul className={`grid grid-cols-1 gap-5 ${className}`}>
    {items.map(({ title, text }) => (
      <li key={title} className="bg-tertiary rounded-2xl p-5">
        <h3 className="text-white font-bold text-[18px]">{title}</h3>
        <p className="mt-2 text-secondary text-[14px] leading-[24px]">{text}</p>
      </li>
    ))}
  </ul>
);

const ProjectDetail = () => {
  const project = findProject(useParams().slug);
  const [zoomed, setZoomed] = useState(null);

  useEffect(() => {
    if (!project) return;
    const title = document.title;
    document.title = `${project.name} | Danyal`;
    return () => {
      document.title = title;
    };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;

  const { name, tagline, platform, tags, hero, pdf } = project;

  return (
    <main className={`${styles.paddingX} max-w-7xl mx-auto pt-28 pb-20`}>
      <Link to="/#works" className="text-secondary hover:text-white">
        ← Back to projects
      </Link>

      <header className="mt-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
        <div>
          <h1 className={styles.sectionHeadText}>{name}</h1>
          <p className="text-[#dfd9ff] text-[18px] sm:text-[22px]">{tagline}</p>
          <div className="mt-3 flex flex-wrap gap-2 text-[14px]">
            <span className="text-secondary">{platform} ·</span>
            {tags.map((tag) => (
              <span key={tag.name} className={tag.color}>
                #{tag.name}
              </span>
            ))}
          </div>
        </div>
        <div>
          <PdfButton href={pdf} />
        </div>
      </header>

      <img
        src={hero.src}
        alt={hero.alt}
        className="mt-10 w-full rounded-2xl shadow-card"
      />

      <Section title="Overview">
        <p className="max-w-3xl text-secondary text-[17px] leading-[30px]">
          {project.overview}
        </p>
      </Section>

      <Section title="Key features">
        <Points items={project.features} className="sm:grid-cols-2 lg:grid-cols-3" />
      </Section>

      <Section title="Screenshots">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {project.gallery.map((shot) => (
            <li key={shot.src} className="flex">
              <button
                type="button"
                onClick={() => setZoomed(shot)}
                className="w-full flex flex-col bg-tertiary rounded-2xl p-3 text-left hover:ring-2 hover:ring-[#915EFF]"
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  className="w-full h-[220px] object-contain"
                />
                <span className="mt-3 text-secondary text-[14px]">
                  {shot.caption}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Under the hood">
        <Points items={project.underTheHood} className="sm:grid-cols-2" />
      </Section>

      <div className="mt-16 flex justify-center">
        <PdfButton href={pdf} />
      </div>

      <Lightbox image={zoomed} onClose={() => setZoomed(null)} />
    </main>
  );
};

export default ProjectDetail;
