using Microsoft.AspNetCore.Mvc;
using EL;

namespace PL.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ClienteArticuloController : ControllerBase
    {
        private readonly BL.ClienteArticuloBL _bl;

        public ClienteArticuloController(BL.ClienteArticuloBL bl)
        {
            _bl = bl;
        }

        [HttpPost("Add")]
        public IActionResult Add([FromBody] ClienteArticulo model)
        {
            var result = _bl.Add(model);
            return result.Correct
                ? Ok(new { correct = true, total = result.Object })
                : StatusCode(500, new { correct = false, error = result.ErrorMessage });
        }

        [HttpGet("GetCount/{idUsuario}")]
        public IActionResult GetCount(int idUsuario)
        {
            var result = _bl.GetCount(idUsuario);
            return result.Correct
                ? Ok(new { correct = true, total = result.Object })
                : StatusCode(500, new { correct = false, error = result.ErrorMessage });
        }

        [HttpGet("GetCarrito/{idUsuario}")]
        public IActionResult GetCarrito(int idUsuario)
        {
            var result = _bl.GetCarrito(idUsuario);
            return result.Correct
                ? Ok(new { correct = true, total = result.Object, items = result.Objects })
                : StatusCode(500, new { correct = false, error = result.ErrorMessage });
        }
    }
}
