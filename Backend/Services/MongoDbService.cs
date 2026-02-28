using MongoDB.Driver;
using MeraHospitalBackend.Models;

namespace MeraHospitalBackend.Services
{
    public class MongoDbService
    {
        private readonly IMongoCollection<Doctor> _doctorCollection;
        private readonly IMongoCollection<Appointment> _appointmentCollection;

        public MongoDbService(IConfiguration configuration)
        {
            var connectionString = configuration["MongoDB:ConnectionString"];

            if (string.IsNullOrEmpty(connectionString))
            {
                throw new Exception("MongoDB connection string is missing!");
            }

            var mongoClient = new MongoClient(connectionString);

            var database = mongoClient.GetDatabase("HospitalDB");

            _doctorCollection = database.GetCollection<Doctor>("Doctors");
            _appointmentCollection = database.GetCollection<Appointment>("Appointments");
        }

        // -------------------- Doctor Methods --------------------

        public async Task<List<Doctor>> GetDoctorsAsync()
        {
            return await _doctorCollection.Find(_ => true).ToListAsync();
        }

        public async Task CreateDoctorAsync(Doctor doctor)
        {
            await _doctorCollection.InsertOneAsync(doctor);
        }

        // -------------------- Appointment Methods --------------------

        public async Task<List<Appointment>> GetAppointmentsAsync()
        {
            return await _appointmentCollection.Find(_ => true).ToListAsync();
        }

        public async Task CreateAppointmentAsync(Appointment appointment)
        {
            await _appointmentCollection.InsertOneAsync(appointment);
        }
    }
}
