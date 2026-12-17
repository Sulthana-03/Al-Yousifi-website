"use client";

import { useState } from "react";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { projects } from "../../content/site";
import styles from "./site.module.css";

const filters = ["All", "Warehouse", "Retail", "Archive"];

export function ProjectList() {
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((p) => filter === "All" || p.type === filter);

  return (
    <>
      <SegmentedControl label="Filter projects by type" value={filter} onChange={setFilter}>
        {filters.map((f) => <SegmentedControlItem key={f} value={f} label={f} />)}
      </SegmentedControl>
      <p role="status" className={styles.note}>{shown.length} projects shown</p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Client</th>
              <th scope="col">Work</th>
              <th scope="col">Type</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((p) => (
              <tr key={p.client + p.work}>
                <td>{p.client}</td>
                <td>{p.work}</td>
                <td>{p.type ?? "Not stated"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
