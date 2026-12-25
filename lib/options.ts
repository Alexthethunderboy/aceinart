/** The four trails on the map, in walking order. */
export const trailNames = ["Places", "Characters", "Heads", "Signals"] as const;

/** Choices shared by the site and Ace's editing forms. */
export const seriesNames = [...trailNames, "Portraits", "Notebook", "Paintings", "Letters"] as const;
export const availabilities = ["Available", "Sold", "Not for sale"] as const;

/** The colours a work's page can take. */
export const rooms = {
  yellow: { "--bg": "#FFE600", "--fg": "#0B0B0D" },
  red: { "--bg": "#FF3B24", "--fg": "#0B0B0D" },
  violet: { "--bg": "#8C82FF", "--fg": "#0B0B0D" },
  black: { "--bg": "#0B0B0D", "--fg": "#FFFFFF" },
  paper: { "--bg": "#E6E2CB", "--fg": "#2A1668" },
  pink: { "--bg": "#EA2A66", "--fg": "#0B0B0D" },
  blue: { "--bg": "#2C46EA", "--fg": "#FFFFFF" },
  lime: { "--bg": "#D2EA2A", "--fg": "#0B0B0D" },
  green: { "--bg": "#2EE000", "--fg": "#0B0B0D" },
  coral: { "--bg": "#FF664E", "--fg": "#0B0B0D" },
  cyan: { "--bg": "#00E9FF", "--fg": "#0B0B0D" },
  purple: { "--bg": "#7E4CA8", "--fg": "#FFFFFF" },
};
