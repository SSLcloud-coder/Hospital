using Microsoft.AspNetCore.Mvc;
using MeraHospitalBackend.Models;
using MeraHospitalBackend.Services;

namespace MeraHospitalBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DoctorController : ControllerBase
    {
        private readonly MongoDbService _mongoDbService;

        public DoctorController(MongoDbService mongoDbService)
        {
            _mongoDbService = mongoDbService;
        }

        // ✅ GET: api/doctor
        [HttpGet]
        public async Task<ActionResult<List<Doctor>>> GetDoctors()
        {
            var doctors = await _mongoDbService.GetDoctorsAsync();
            return Ok(doctors);
        }

        // ✅ POST: api/doctor
        [HttpPost]
        public async Task<IActionResult> AddDoctor([FromBody] Doctor doctor)
        {
            if (doctor == null)
                return BadRequest("Doctor data is required.");

            // MongoDB will generate Id automatically
            doctor.Id = null;

            await _mongoDbService.CreateDoctorAsync(doctor);

            return CreatedAtAction(nameof(GetDoctors), new { id = doctor.Id }, doctor);
        }
    }
}
