using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace MeraHospitalBackend.Models
{
    public class Appointment
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        public string PatientName { get; set; } = string.Empty;

        public string DoctorName { get; set; } = string.Empty;

        public string Date { get; set; } = string.Empty;
    }
}
