// BACKEND: ideally provide GeoJSON; this is a temporary mapping for plotting
export const districtToCoord = {
  Kamrup: [91.77, 26.15],
  Jorhat: [94.203, 26.747],
  Barpeta: [91.0, 26.32],
  Dibrugarh: [94.91, 27.48],
  Patna: [85.1376, 25.5941],
  Ahmedabad: [72.5714, 23.0225],
  Surat: [72.8311, 21.1702],
};

export function toScatter(points) {
  return points.map((p) => {
    const coord = districtToCoord[p.name] || [90 + Math.random() * 10, 24 + Math.random() * 6];
    return { name: p.name, value: [...coord, p.value ?? Math.round(p.risk * 100)] };
  });
}


