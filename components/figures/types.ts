export type Figure = {
  name: string;
  means: string;
  range: [number, number, number];
  mount: (
    host: { stage: HTMLElement; svg: SVGElement; read: { textContent: string | null } },
    value: number,
  ) => { set: (value: number) => void; destroy: () => void };
};
