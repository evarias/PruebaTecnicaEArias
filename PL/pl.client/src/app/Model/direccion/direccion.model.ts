import { Colonia } from '../colonia/colonia.model';

export interface Direccion {
  IdDireccion: number;
  Calle: string | null;
  NumeroInterior: string | null;
  NumeroExterior: string | null;
  Colonia: Colonia | null;
}
