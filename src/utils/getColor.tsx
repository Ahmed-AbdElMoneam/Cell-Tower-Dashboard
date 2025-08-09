export function getColorBySignalStrength(strength: number): string {
  switch (strength) {
    case 1:
      return "#c52a32";
    case 2:
      return "#e66e19";
    case 3:
      return "#fad22d";
    case 4:
      return "#1174e6";
    case 5:
      return "#23969a";
    default:
      return "#95a5a6";
  }
}
