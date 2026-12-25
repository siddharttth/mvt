// Real images from Wikimedia Commons, only under licences that allow commercial use. Most are CC BY or BY-SA,
// which require the author and licence to be credited: /photo-credits does that and is linked from the footer.
// Never remove that page or its link while these photos are in use.
// They illustrate the treatment; they are not Curavia patients, doctors or hospitals.
export type Photo = { alt: string; caption: string; author: string; licence: string; licenceUrl?: string; source: string; position?: string };

const file = (name: string) => `https://commons.wikimedia.org/wiki/File:${name}`;
const BYSA3 = "https://creativecommons.org/licenses/by-sa/3.0/";
const BY4 = "https://creativecommons.org/licenses/by/4.0/";
const CC0 = "https://creativecommons.org/publicdomain/zero/1.0/";

export const PHOTOS: Record<string, Photo> = {
  "knee-replacement": { alt: "X-ray of a knee after replacement, showing the implant", caption: "A knee implant on X-ray", author: "Unknown author", licence: "Public domain", source: file("Right_Knee_Post-surgery_frontal_implant.jpg") },
  "hip-replacement": { alt: "X-ray of a hip after total replacement", caption: "A replaced hip on X-ray", author: "Mikael Häggström, M.D.", licence: "CC0", licenceUrl: CC0, source: file("X-ray_of_hip_with_total_arthroplasty_-_Anteroposterior.jpg"), position: "50% 28%" },
  "spine-surgery": { alt: "MRI scan of the lower spine seen from the side", caption: "A lower-spine MRI", author: "Stillwaterising", licence: "CC0", licenceUrl: CC0, source: file("Lumbar_MRI_t2-tse-rst-sagittal_06.jpg") },
  "heart-bypass": { alt: "3D CT scan of a heart and its coronary arteries", caption: "Heart arteries on a CT scan", author: "Goleisureintl", licence: "CC BY 4.0", licenceUrl: BY4, source: file("Coronary_CT_Angiography_Scan.jpg") },
  "heart-valve-replacement": { alt: "A biological replacement heart valve", caption: "A tissue replacement valve", author: "Stif Komar", licence: "CC BY-SA 3.0", licenceUrl: BYSA3, source: file("Artificial_biological_heart_valve.JPG") },
  "cancer-treatment": { alt: "A linear accelerator used to give radiotherapy", caption: "A radiotherapy machine", author: "Egg (assumed)", licence: "CC BY-SA 2.5", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.5/", source: file("Clinac.jpg") },
  ivf: { alt: "Microscope image of sperm being injected into an egg (ICSI)", caption: "ICSI under the microscope", author: "Unknown author", licence: "Public domain", source: file("Icsi.JPG"), position: "38% 50%" },
  "weight-loss-surgery": { alt: "Keyhole (laparoscopic) surgery instruments", caption: "Keyhole surgery instruments", author: "ignis", licence: "CC BY-SA 3.0", licenceUrl: BYSA3, source: file("Laparoscopic_Hand_Instruments_001_JPN.jpg") },
  "cataract-surgery": { alt: "An artificial lens resting on a fingertip", caption: "A replacement eye lens", author: "Frank C. Müller", licence: "CC BY-SA 3.0", licenceUrl: BYSA3, source: file("Hinterkammerlinse_01_(fcm).jpg"), position: "40% 50%" },
  "organ-transplant": { alt: "Ultrasound scan of a healthy adult kidney", caption: "A kidney on ultrasound", author: "Hansen, Nielsen and Ewertsen", licence: "CC BY 4.0", licenceUrl: BY4, source: file("Normal_adult_kidney.jpg") },
};

// Doctor photos we may use, keyed by the file under /public/doctors. Same rule as above: the credit must stay visible.
// A doctor with no entry here has no photo we may use; the site shows initials, and the hospital can send an official one.
// Two kinds: a freely licensed photo (author and licence), or the photo on the hospital's own doctor profile page.
export type DoctorPhoto = { doctor: string; file: string; source: string } & ({ author: string; licence: string; licenceUrl: string } | { from: string });
export const DOCTOR_PHOTOS: DoctorPhoto[] = [
  { doctor: "Dr. Ashok Seth", file: "/doctors/ashok-seth.jpg", author: "Mohd Waseem Ansari", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: file("Ashok_Seth.jpg") },
  { doctor: "Dr. Ashok Rajgopal", file: "/doctors/ashok-rajgopal.jpg", from: "Medanta", source: "https://www.medanta.org/hospitals-near-me/gurugram-hospital/speciality/orthopaedics/doctor/dr-ashok-rajgopal" },
  { doctor: "Dr. Attique Vasdev", file: "/doctors/attique-vasdev.jpg", from: "Medanta", source: "https://www.medanta.org/hospitals-near-me/gurugram-hospital/speciality/orthopaedics/doctor/dr-attique-vasdev" },
  { doctor: "Dr. Raman Kant Aggarwal", file: "/doctors/raman-kant-aggarwal.jpg", from: "Medanta", source: "https://www.medanta.org/doctors/dr-raman-kant-aggarwal" },
  { doctor: "Dr. Vipin Chand Tyagi", file: "/doctors/vipin-chand-tyagi.jpg", from: "Medanta", source: "https://www.medanta.org/doctors/dr-vipin-chand-tyagi" },
  { doctor: "Dr. Vivek Dahiya", file: "/doctors/vivek-dahiya.jpg", from: "Medanta", source: "https://www.medanta.org/doctors/dr-vivek-dahiya" },
  { doctor: "Dr. Vineesh Mathur", file: "/doctors/vineesh-mathur.jpg", from: "Medanta", source: "https://www.medanta.org/doctors/dr-vineesh-mathur" },
  { doctor: "Dr. Sumit Kumar", file: "/doctors/sumit-kumar.jpg", from: "Medanta", source: "https://www.medanta.org/hospitals-near-me/gurugram-hospital/speciality/orthopaedics/doctor/dr-sumit-kumar" },
  { doctor: "Dr. Younis Majid Khan", file: "/doctors/younis-majid-khan.jpg", from: "Medanta", source: "https://medanta.org/doctors/dr-younis-majid-khan" },
  { doctor: "Dr. IPS Oberoi", file: "/doctors/ips-oberoi.jpg", from: "Artemis Hospitals", source: "https://www.artemishospitals.com/doctor/profile/i-p-s-oberoi" },
  { doctor: "Dr. Devi Shetty", file: "/doctors/devi-shetty.jpg", from: "Narayana Health", source: "https://www.narayanahealth.org/c/bangalore/cardiac-surgery-adult/dr-devi-prasad-shetty" },
  { doctor: "Dr. Amit Singh", file: "/doctors/amit-singh.jpg", from: "Kokilaben Hospital", source: "https://navimumbai.kokilabenhospital.com/professionals/amitsingh.html" },
  { doctor: "Dr. Amjad Shaikh", file: "/doctors/amjad-shaikh.jpg", from: "Kokilaben Hospital", source: "https://navimumbai.kokilabenhospital.com/professionals/amjadshaikh.html" },
  { doctor: "Dr. Balbir Singh Kohli", file: "/doctors/balbir-singh-kohli.jpg", from: "Kokilaben Hospital", source: "https://navimumbai.kokilabenhospital.com/professionals/balbir-singhkohli.html" },
  { doctor: "Dr. Bandita Sinha", file: "/doctors/bandita-sinha.jpg", from: "Kokilaben Hospital", source: "https://navimumbai.kokilabenhospital.com/professionals/banditasinha.html" },
  { doctor: "Dr. Avinash Talele", file: "/doctors/avinash-talele.jpg", from: "Kokilaben Hospital", source: "https://navimumbai.kokilabenhospital.com/professionals/avinashtalele.html" },
  { doctor: "Dr. Deepak Kumar Dangwal", file: "/doctors/deepak-kumar-dangwal.jpg", from: "Kokilaben Hospital", source: "https://navimumbai.kokilabenhospital.com/professionals/deepakkumar.html" },
  { doctor: "Dr. Deepanjali Patel", file: "/doctors/deepanjali-patel.jpg", from: "Kokilaben Hospital", source: "https://navimumbai.kokilabenhospital.com/professionals/deepanjalipatel.html" },
  { doctor: "Dr. Amit Patil", file: "/doctors/amit-patil.jpg", from: "Kokilaben Hospital", source: "https://navimumbai.kokilabenhospital.com/professionals/amitpatil.html" },
  { doctor: "Dr. Ashutosh Ajgaonkar", file: "/doctors/ashutosh-ajgaonkar.jpg", from: "Ova Fertility", source: "https://theovacare.com/" },
  { doctor: "Dr. Pallavi Nair", file: "/doctors/pallavi-nair.jpg", from: "Ova Fertility", source: "https://theovacare.com/dr-pallavi-nair/" },
  { doctor: "Dr. Aditya Nimbkar", file: "/doctors/aditya-nimbkar.jpg", from: "Ova Fertility", source: "https://theovacare.com/dr-aditya-nimbkar/" },
  { doctor: "Lukmita Pawaskar", file: "/doctors/lukmita-pawaskar.jpg", from: "Ova Fertility", source: "https://theovacare.com/" },
  { doctor: "Dr. T. S. Kler", file: "/doctors/ts-kler.jpg", from: "BLK-Max Super Speciality Hospital", source: "https://www.blkmaxhospital.com/doctor/ts-kler" },
  { doctor: "Dr. Subhash Chandra", file: "/doctors/subhash-chandra.jpg", from: "BLK-Max Super Speciality Hospital", source: "https://www.blkmaxhospital.com/doctor/subhash-chandra" },
  { doctor: "Dr. Ramji Mehrotra", file: "/doctors/ramji-mehrotra.jpg", from: "BLK-Max Super Speciality Hospital", source: "https://www.blkmaxhospital.com/doctor/ramji-mehrotra" },
  { doctor: "Dr. Rakesh Mahajan", file: "/doctors/rakesh-mahajan.jpg", from: "BLK-Max Super Speciality Hospital", source: "https://www.blkmaxhospital.com/doctor/rakesh-mahajan" },
  { doctor: "Dr. Ishwar Bohra", file: "/doctors/ishwar-bohra.jpg", from: "BLK-Max Super Speciality Hospital", source: "https://www.blkmaxhospital.com/doctor/ishwar-bohra" },
  { doctor: "Dr. Chandragouda Dodagoudar", file: "/doctors/chandragouda-dodagoudar.jpg", from: "BLK-Max Super Speciality Hospital", source: "https://www.blkmaxhospital.com/doctor/chandragouda-dodagoudar" },
  { doctor: "Dr. Anusheel Munshi", file: "/doctors/anusheel-munshi.jpg", from: "BLK-Max Super Speciality Hospital", source: "https://www.blkmaxhospital.com/doctor/anusheel-munshi" },
  { doctor: "Dr. Atul Prasad", file: "/doctors/atul-prasad.jpg", from: "BLK-Max Super Speciality Hospital", source: "https://www.blkmaxhospital.com/doctor/atul-prasad" },
  { doctor: "Dr. Anil Kumar Kansal", file: "/doctors/anil-kumar-kansal.jpg", from: "BLK-Max Super Speciality Hospital", source: "https://www.blkmaxhospital.com/doctor/anil-kumar-kansal" },
  { doctor: "Dr. Abhideep Chaudhary", file: "/doctors/abhideep-chaudhary.jpg", from: "BLK-Max Super Speciality Hospital", source: "https://www.blkmaxhospital.com/doctor/abhideep-chaudhary" },
  { doctor: "Dr. Ajay Kumar", file: "/doctors/ajay-kumar.jpg", from: "BLK-Max Super Speciality Hospital", source: "https://www.blkmaxhospital.com/doctor/ajay-kumar" },
  { doctor: "Dr. Sunil Prakash", file: "/doctors/sunil-prakash.jpg", from: "BLK-Max Super Speciality Hospital", source: "https://www.blkmaxhospital.com/doctor/sunil-prakash" },
  { doctor: "Dr. Anbukarasi Maran", file: "/doctors/anbukarasi-maran.jpg", from: "Apollo Hospitals", source: "https://www.apollohospitals.com/doctors/interventional-cardiologist/chennai/dr-anbukarasi-maran" },
];

// Photos of the hospitals themselves, from each hospital's own site. Same rule: the credit must stay visible.
export type HospitalPhoto = { hospital: string; file: string; source: string } & ({ from: string } | { author: string; licence: string; licenceUrl: string; shows?: string });
export const HOSPITAL_PHOTOS: HospitalPhoto[] = [
  { hospital: "Medanta Bone and Joint Institute", file: "/hospitals/medanta.jpg", from: "Medanta", source: "https://www.medanta.org/hospitals/medanta-gurugram" },
  { hospital: "Artemis Hospital", file: "/hospitals/artemis.jpg", from: "Artemis Hospitals", source: "https://www.artemishospitals.com/" },
  { hospital: "Kokilaben Dhirubhai Ambani Hospital", file: "/hospitals/kokilaben.jpg", from: "Kokilaben Hospital", source: "https://www.kokilabenhospital.com/patients/virtual_tour.html" },
  { hospital: "Indraprastha Apollo Hospital", file: "/hospitals/indraprastha-apollo.jpg", author: "DiplomatTesterMan", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: file("Apollo_Hospital_New_Delhi_India.jpg") },
  { hospital: "Narayana Health, Bangalore", file: "/hospitals/narayana.jpg", author: "GeorgeWilliams21", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", shows: "Narayana Institute of Cardiac Sciences", source: file("Narayana_Institute_of_Cardiac_Sciences,_Bangalore,_Karnataka,_India_(2014).jpg") },
];
