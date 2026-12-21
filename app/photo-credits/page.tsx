import { PageHead } from "../../components/sections/PageHead";
import styles from "../../components/sections/site.module.css";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Photo credits", description: "Credits and licences for the photographs used on this website.", path: "/photo-credits" });

const commons = "https://commons.wikimedia.org/wiki/File:";

/* These licences require the photographer and licence to be named. Keep a line here while its photo is in use. */
const credits = [
  ["Industrial_Mezzanine_Floor.jpg", "Robert Plant", "CC BY-SA"],
  ["Pallet-collars.jpg", "Andrey95k", "CC BY-SA"],
  ["Grip_Strut.jpg", "ARLeB", "CC BY-SA"],
  ["Bright_blue_plastic_pallet_overturned_on_the_ground.jpg", "Ser Amantio di Nicolao", "CC BY-SA"],
  ["Rectangular_plastic_shipping_crates_in_an_Italian_recycling_plant.jpg", "Nino Barbieri", "CC BY 2.5"],
  ["Kaubaaluste_paarisriiulid.jpg", "Logistikainsener", "CC BY-SA 4.0"],
  ["Wollschl%C3%A4ger_Hochregal.jpg", "Wollschläger Gruppe", "CC BY-SA 3.0"],
  ["KIN_4519.JPG", "Cortes003", "CC BY-SA 3.0"],
  ["Tark1.jpg", "Cortes003", "CC BY-SA 3.0"],
  ["Distribution_centre_(J_Sainsbury%27s).jpg", "Nick Saltmarsh", "CC BY 2.0"],
  ["Modern_warehouse_with_pallet_rack_storage_system.jpg", "Axisadman", "CC BY-SA 3.0"],
  ["Adam_Hall_Lager.JPG", "Adamhallgmbh", "CC BY-SA 3.0 DE"],
];

export default function Page() {
  return (
    <>
      <PageHead title="Photo credits" intro="Photographs from Wikimedia Commons, resized, cropped or toned for this website." />
      <section className={`${styles.section} ${styles.prose}`}>
        {credits.map(([file, author, licence]) => (
          <p key={file}>
            <a href={commons + file}>{decodeURIComponent(file).replace(/\.\w+$/, "").replaceAll("_", " ")}</a> by {author}, {licence}.
          </p>
        ))}
      </section>
    </>
  );
}
