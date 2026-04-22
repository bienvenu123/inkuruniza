const doctorServices = [];
let doctorServiceSeq = 1;

function assignDoctorService(doctorId, serviceId) {
  const row = { doctor_service_id: doctorServiceSeq++, doctor_id: Number(doctorId), service_id: Number(serviceId), assigned_date: new Date().toISOString().slice(0, 10) };
  doctorServices.push(row);
  return row;
}

function removeDoctorService(doctorId, serviceId) {
  const idx = doctorServices.findIndex((x) => x.doctor_id === Number(doctorId) && x.service_id === Number(serviceId));
  if (idx < 0) return false;
  doctorServices.splice(idx, 1);
  return true;
}

module.exports = { assignDoctorService, removeDoctorService };
