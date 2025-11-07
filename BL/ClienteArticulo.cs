using System;
using System.Linq;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using EL;

namespace BL
{
    public class ClienteArticuloBL
    {
        private readonly DL.PruebaTecnicaContext _ctx;
        public ClienteArticuloBL(DL.PruebaTecnicaContext ctx) { _ctx = ctx; }

        public Result Add(EL.ClienteArticulo model)
        {
            var result = new Result();
            try
            {
               
                var rows = _ctx.Database.ExecuteSqlRaw(
                    @"EXEC ClienteArticuloAdd @IdCliente, @IdArticulo, @FechaIn",
                    new SqlParameter("@IdCliente", model.IdUsuario),  
                    new SqlParameter("@IdArticulo", model.IdArticulo),
                    new SqlParameter("@FechaIn", (object)DBNull.Value)
                );

             
                int total = _ctx.ClienteArticulo.Count(c => c.IdCliente == model.IdUsuario);  
                result.Correct = rows > 0;
                result.Object = total;
            }
            catch (Exception ex)
            {
                result.Correct = false; result.ErrorMessage = ex.Message; result.Ex = ex;
            }
            return result;
        }

        public Result GetCount(int idUsuario)
        {
            var result = new Result();
            try
            {
                int total = _ctx.ClienteArticulo.Count(c => c.IdCliente == idUsuario);  
                result.Correct = true; result.Object = total;
            }
            catch (Exception ex) { result.Correct = false; result.ErrorMessage = ex.Message; result.Ex = ex; }
            return result;
        }

        public Result GetCarrito(int idUsuario)
        {
            var result = new Result();
            try
            {
                var carrito = (from ca in _ctx.ClienteArticulo
                               join a in _ctx.Articulo on ca.IdArticulo equals a.IdArticulo
                               where ca.IdCliente == idUsuario   
                               select new { a.IdArticulo, a.Código, a.Descripcion, a.Precio, ca.Fecha })
                              .ToList();

                result.Correct = true;
                result.Objects = carrito.Cast<object>().ToList();
                result.Object = carrito.Count;
            }
            catch (Exception ex) { result.Correct = false; result.ErrorMessage = ex.Message; result.Ex = ex; }
            return result;
        }

    }
}
