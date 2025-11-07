import { Municipio } from '../municipio/municipio.model';

export interface Colonia {
  IdColonia: number;
  Nombre: string | null;
  CodigoPostal: string | null;
  Municipio: any | null;
  Colonias: any | null;
}
