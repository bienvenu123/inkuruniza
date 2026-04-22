const doctors = [];
let doctorIdSeq = 1;

function createDoctor(payload) {
  const row = {
    doctor_id: doctorIdSeq++,
    user_id: payload.user_id,
    first_name: payload.first_name,
    last_name: payload.last_name,
    specialization: payload.specialization || null,
    license_number: payload.license_number,
    qualification: payload.qualification || null,
    years_of_experience: payload.years_of_experience ?? 0,
    consultation_fee: payload.consultation_fee ?? 0,
    is_available: payload.is_available ?? true,
    hire_date: payload.hire_date || null
  };
  doctors.push(row);
  return row;
}

module.exports = { createDoctor };
