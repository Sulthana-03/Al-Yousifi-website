import { Cta, Section } from "../../components/inner/Blocks";
import { FilterLogos } from "../../components/inner/Filters";
import { PageHead } from "../../components/sections/PageHead";
import { clients } from "../../content/site";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Our Clients in Kuwait", description: "Businesses and public bodies that have used Al-Yousifi for racking and shelving in Kuwait.", path: "/clients" });

// Sector of each client by logo number. A first sorting, for the company to confirm; anything not listed is "Other".
const sectors: Record<string, number[]> = {
  "Government & public": [2, 5, 10, 13, 19, 26],
  Retail: [12, 14, 15, 16, 20],
  Healthcare: [21, 22],
  "Industry & logistics": [1, 4, 7, 9, 18, 27, 29],
};

export default function Page() {
  const items = clients.map(([file, name]) => ({ file, name, group: Object.keys(sectors).find((k) => sectors[k].includes(file)) ?? "Other" }));
  return (
    <>
      <PageHead title="Our clients" trail={[["Clients", "/clients"]]} intro="Organisations we have served, from public bodies to retailers and hospitals." />
      <Section title="Browse clients">
        <FilterLogos filters={[...Object.keys(sectors), "Other"]} items={items} />
      </Section>
      <Cta title="Become our next client" />
    </>
  );
}
