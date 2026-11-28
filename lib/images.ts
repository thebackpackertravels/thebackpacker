/**
 * Placeholder travel photos from Unsplash. To use your own photos, drop files in
 * /public/images and use paths like "/images/spiti.jpg" in the data files.
 */
export const photo = (id: string, w = 1200): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const IMG = {
  snowPeaks: "1506905925346-21bda4d32df4",
  mountain: "1464822759023-fed622ff2c3b",
  valley: "1469474968028-56623f02e42e",
  lake: "1501785888041-af3ef285b470",
  night: "1519681393784-d120267933ba",
  hiker: "1551632811-561732d1e306",
  peak: "1454496522488-7a8e488e8606",
  waterfall: "1433086966358-54859d0ed716",
  forest: "1441974231531-c6227db76b6e",
  group: "1500530855697-b586d89ba3ee",
  desert: "1509316785289-025f5b846b35",
  palace: "1477587458883-47145ed94245",
  snow: "1483728642387-6c3bdd6c93e5",
  river: "1530789253388-582c481c54b0",
  camp: "1504280390367-361c6d9f38f4",
  road: "1469854523086-cc02fe5d8800",
  sunset: "1507525428034-b723cf961d3e",
  boat: "1566837945700-30057527ade0",
} as const;
