using System;
using System.Collections.Generic;


namespace DL
{
    public partial class DireccionCliente
    {
        public int IdDireccion { get; set; }
        public string Calle { get; set; }
        public string NumeroInterior { get; set; }
        public string NumeroeExterior { get; set; }
        public int? IdColonia { get; set; }
        public int? IdCliente { get; set; }

        public virtual Cliente IdClienteNavigation { get; set; }
        public virtual Colonia IdColoniaNavigation { get; set; }
    }
}
