"use client";

import { useEffect, useRef } from "react";
import bins from "./bins";
import cantilever from "./cantilever";
import HL from "./kernel";
import racking from "./racking";
import shelving from "./shelving";
import styles from "./HairlineFigure.module.css";

const figures = { racking, shelving, cantilever, bins };
export type FigureName = keyof typeof figures;

export function HairlineFigure({ name, className = "" }: { name: FigureName; className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const figure = figures[name];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    HL.inject(document);
    const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);
    const mounted = figure.mount({ stage, svg, read: { textContent: null } }, figure.range[1]);
    return () => {
      mounted.destroy();
      svg.remove();
    };
  }, [figure]);

  return (
    <div
      ref={stageRef}
      className={`${styles.figure} ${className}`}
      data-hairline={figure.name}
      role="img"
      aria-label={figure.means}
    />
  );
}
