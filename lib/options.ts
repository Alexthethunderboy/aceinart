/** Choices shared by the site and Ace's editing forms. */
export const seriesNames = ["Portraits", "Notebook", "Paintings", "Letters"] as const;
export const availabilities = ["Available", "Sold", "Not for sale"] as const;

/** The colours a work's page can take. */
export const rooms = {
  yellow: { "--bg": "#FFE600", "--fg": "#0B0B0D" },
  red: { "--bg": "#FF3B24", "--fg": "#0B0B0D" },
  violet: { "--bg": "#8C82FF", "--fg": "#0B0B0D" },
  black: { "--bg": "#0B0B0D", "--fg": "#FFFFFF" },
  paper: { "--bg": "#E6E2CB", "--fg": "#2A1668" },
};
