/** Cabang toko untuk peta Leaflet. Endpoint: /branches */
export interface Branch {
  id: number;
  name: string;
  address: string;
  openHours: string;
  lat: number;
  lng: number;
}
