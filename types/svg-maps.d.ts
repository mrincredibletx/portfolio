declare module "@svg-maps/india" {
  export interface MapLocation {
    id: string;
    name: string;
    path: string;
  }

  export interface SvgMap {
    label: string;
    viewBox: string;
    locations: MapLocation[];
  }

  const indiaMap: SvgMap;
  export default indiaMap;
}
