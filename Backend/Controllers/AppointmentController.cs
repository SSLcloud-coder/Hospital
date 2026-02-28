using Microsoft.AspNetCore.Mvc;
using MeraHospitalBackend.Models;
using MeraHospitalBackend.Services;

namespace MeraHospitalBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AppointmentController : ControllerBase
    {
        private readonly MongoDbService _mongoDbService;

        public AppointmentController(MongoDbService mongoDbService)
        {
            _mongoDbService = mongoDbService;
        }

        // GET: api/Appointment
        [HttpGet]
        public async Task<ActionResult<List<Appointment>>> GetAppointments()
        {
            var appointments = await _mongoDbService.GetAppointmentsAsync();
            return Ok(appointments);
        }

        // POST: api/Appointment
        [HttpPost]
        public async Task<IActionResult> AddAppointment([FromBody] Appointment appointment)
        {
            if (appointment == null)
            {
                return BadRequest("Appointment data is missing.");
            }

            await _mongoDbService.CreateAppointmentAsync(appointment);

            return Ok(appointment);
        }
    }
}
