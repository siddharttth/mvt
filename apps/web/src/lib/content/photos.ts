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
// A doctor with no entry here has no licensed photo; the site shows initials, and the hospital can send an official one.
export const DOCTOR_PHOTOS: { doctor: string; file: string; author: string; licence: string; licenceUrl: string; source: string }[] = [
  { doctor: "Dr. Ashok Seth", file: "/doctors/ashok-seth.jpg", author: "Mohd Waseem Ansari", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: file("Ashok_Seth.jpg") },
];
