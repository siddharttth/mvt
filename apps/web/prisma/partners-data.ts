// Partner hospitals and their doctors. One source for the demo seed and for loading real partners into production
// (npm run db:partners). Edit here, never in the database by hand.
//
// To confirm with each hospital before launch: bed counts, accreditations, descriptions and every doctor's title.
// Doctor photos stay empty until a hospital sends an official photo with permission to use it: a person's face is
// never copied from the web or replaced by a stock photo. The site shows initials instead.

export type PartnerHospital = { key: string; name: string; city: string; state: string; beds?: number; accreditations: string[]; specialties: string[]; commissionPct: number; description: string; phone?: string };
export type PartnerDoctor = { hospital: string; name: string; designation: string; specialty: string; expertise: string[]; photoUrl?: string };

export const PARTNER_HOSPITALS: PartnerHospital[] = [
  { key: "medanta", name: "Medanta Bone and Joint Institute", city: "Gurugram", state: "Haryana", beds: 320, accreditations: ["NABH","JCI"], specialties: ["Orthopedics","Neurology"], commissionPct: 15, description: "Tertiary orthopedic centre with a dedicated international patient floor and robotic joint replacement." },
  { key: "fortisMemorial", name: "Fortis Memorial Research Institute", city: "Gurugram", state: "Haryana", beds: 380, accreditations: ["NABH","JCI"], specialties: ["Neurology","Oncology","Orthopedics","Neurosurgery","ENT","Nephrology"], commissionPct: 15, description: "Research-driven multi-specialty hospital in Gurugram." },
  { key: "fortisEscorts", name: "Fortis Escorts Heart Institute", city: "New Delhi", state: "Delhi", beds: 200, accreditations: ["NABH"], specialties: ["Cardiology","Cardiothoracic Surgery","Orthopedics"], commissionPct: 20, description: "Specialized heart institute in New Delhi." },
  { key: "artemis", name: "Artemis Hospital", city: "Gurugram", state: "Haryana", beds: 300, accreditations: ["NABH"], specialties: ["Orthopedics"], commissionPct: 18, description: "Specialty hospital known for orthopedics and joint replacement services." },
  { key: "indraprasthaApollo", name: "Indraprastha Apollo Hospital", city: "New Delhi", state: "Delhi", beds: 500, accreditations: ["NABH","JCI"], specialties: ["Cardiology","Oncology","Neurology","Orthopedics","Hematology","Gynecology"], commissionPct: 18, description: "Multi-specialty hospital in New Delhi offering comprehensive care across multiple specialties." },
  { key: "apolloChennai", name: "Apollo Hospitals, Greams Road", city: "Chennai", state: "Tamil Nadu", beds: 400, accreditations: ["NABH","JCI"], specialties: ["Cardiology","Oncology","Neurology","Gastroenterology","Urology","Pulmonology","Nephrology","Endocrinology","Rheumatology","Dermatology","Gynecology"], commissionPct: 15, description: "Leading hospital in Chennai with comprehensive medical services." },
  { key: "kokilaben", name: "Kokilaben Dhirubhai Ambani Hospital", city: "Mumbai", state: "Maharashtra", beds: 350, accreditations: ["NABH","JCI"], specialties: ["Cardiology","Oncology","Neurology","Orthopedics","Hematology","Gynecology"], commissionPct: 20, description: "Premier multi-specialty hospital in Mumbai with advanced treatment facilities." },
  { key: "narayana", name: "Narayana Health, Bangalore", city: "Bengaluru", state: "Karnataka", beds: 2000, accreditations: ["NABH","JCI"], specialties: ["Cardiology","Neurology","Nephrology","Gastroenterology","Oncology","Orthopedics"], commissionPct: 15, description: "Large multi-specialty hospital chain from Bangalore, renowned for cardiac surgery and affordable multi-specialty care." },
  { key: "harbor", name: "Ova Fertility & Women's Care", city: "Mumbai", state: "Maharashtra", beds: 90, accreditations: ["NABH"], specialties: ["Fertility","Pediatrics"], commissionPct: 20, description: "IVF and reproductive medicine centre with multilingual counsellors." },
];

export const PARTNER_DOCTORS: PartnerDoctor[] = [
  { hospital: "kokilaben", name: "Dr. Amit Singh", designation: "Senior Director", specialty: "Cardiology", expertise: ["Acute Myocardial Infarction","Coronary artery disease","Advanced Heart Failure"] },
  { hospital: "kokilaben", name: "Dr. Amjad Shaikh", designation: "Consultant", specialty: "Cardiology", expertise: ["Total arterial bypass surgery","Minimal invasive cardiac surgery","Heart transplant surgery"] },
  { hospital: "kokilaben", name: "Dr. Balbir Singh Kohli", designation: "Director", specialty: "Diabetology & Endocrinology", expertise: ["Critical Care","Diabetes","Hypertension","Echocardiography"] },
  { hospital: "kokilaben", name: "Dr. Bandita Sinha", designation: "Consultant", specialty: "Gynecology", expertise: ["High risk pregnancy","infertility treatment","PCOS","Endometriosis"] },
  { hospital: "kokilaben", name: "Dr. Avinash Talele", designation: "Senior Consultant", specialty: "Oncology", expertise: ["Breast cancer","Lung cancer","Gastrointestinal tract cancers","Lymphoma"] },
  { hospital: "kokilaben", name: "Dr. Deepak Kumar Dangwal", designation: "Senior Consultant", specialty: "Oncology", expertise: ["Head and Neck cancers","Breast cancer","Prostate cancer","Radiotherapy"] },
  { hospital: "kokilaben", name: "Dr. Deepanjali Patel", designation: "Consultant", specialty: "Oncology", expertise: ["Solid Malignancy","Head & Neck Cancer","Breast Carcinomas","Neuro-Oncology"] },
  { hospital: "kokilaben", name: "Dr. Amit Patil", designation: "Consultant", specialty: "Oncology", expertise: ["Plastic surgery","Microvascular onco reconstruction","Breast oncoplasty"] },
  { hospital: "medanta", name: "Dr. Ashok Rajgopal", designation: "Group Chairman", specialty: "Orthopedics", expertise: ["Knee and Joint Replacement","Arthroscopic Ligament","Arthroplasty","Robotic Surgeries"] },
  { hospital: "medanta", name: "Dr. Attique Vasdev", designation: "Vice Chairman", specialty: "Orthopedics", expertise: ["Primary/revision knee/hip replacement","Sports injuries","Joint preservation","Complex trauma"] },
  { hospital: "medanta", name: "Dr. Raman Kant Aggarwal", designation: "Vice Chairman", specialty: "Orthopedics", expertise: ["Sports injuries","Shoulder and elbow replacements","Complex upper limb trauma"] },
  { hospital: "medanta", name: "Dr. Vipin Chand Tyagi", designation: "Senior Director", specialty: "Orthopedics", expertise: ["Primary and complex primary hip replacement","Knee replacements","Revision arthroplasty"] },
  { hospital: "medanta", name: "Dr. Vivek Dahiya", designation: "Senior Director", specialty: "Orthopedics", expertise: ["Knee fractures","Knee arthroscopy","Ligament reconstructions","Total knee replacements"] },
  { hospital: "medanta", name: "Dr. Vineesh Mathur", designation: "Director", specialty: "Orthopedics", expertise: ["Spinal surgery","Spinal tumors","Spinal deformity","Spine interventions"] },
  { hospital: "medanta", name: "Dr. Sumit Kumar", designation: "Senior Consultant", specialty: "Orthopedics", expertise: ["Orthopedics trauma","Hip and knee arthroplasty","Arthroscopy","Sports injuries"] },
  { hospital: "medanta", name: "Dr. Suhail Wani", designation: "Associate Consultant", specialty: "Orthopedics", expertise: ["Sports injury surgeries","Shoulder and wrist arthroscopy","Upper limb fractures"] },
  { hospital: "medanta", name: "Dr. Younis Majid Khan", designation: "Associate Consultant", specialty: "Orthopedics", expertise: ["Orthopaedic trauma and fracture management","Degenerative joint diseases","Rehabilitation"] },
  { hospital: "fortisEscorts", name: "Dr. Ashok Seth", designation: "Chairman", specialty: "Cardiology", expertise: ["Interventional Cardiology","Angioplasty","Complex Coronary Intervention"], photoUrl: "/doctors/ashok-seth.jpg" },
  { hospital: "fortisEscorts", name: "Dr. Atul Mathur", designation: "Chairman", specialty: "Cardiology", expertise: ["Cardiology","Coronary Interventions","Peripheral Vascular Interventions"] },
  { hospital: "fortisEscorts", name: "Dr. Z. S. Meharwal", designation: "Chairman & Head", specialty: "Cardiothoracic Surgery", expertise: ["Cardiac Surgery","Aortic Aneurysm Surgery","Minimally Invasive Cardiac Surgery"] },
  { hospital: "fortisEscorts", name: "Dr. Krishna Subramony Iyer", designation: "Chairman & Head", specialty: "Cardiothoracic Surgery", expertise: ["Paediatric Cardiac Surgery","Congenital Heart Defects"] },
  { hospital: "fortisEscorts", name: "Dr. Anil Saxena", designation: "Chairman", specialty: "Cardiology", expertise: ["Cardiac Electrophysiology","Ablation","Pacemaker Implantation"] },
  { hospital: "fortisEscorts", name: "Dr. Anita Saxena", designation: "Executive Director", specialty: "Paediatric Cardiology", expertise: ["Paediatric Cardiology","Echocardiography","Congenital Heart Disease"] },
  { hospital: "fortisEscorts", name: "Dr. Nishith Chandra", designation: "Principal Director", specialty: "Cardiology", expertise: ["Interventional Cardiology","Stenting","Heart Failure"] },
  { hospital: "fortisEscorts", name: "Dr. Ramkinkar Jha", designation: "Bone Specialist", specialty: "Orthopedics", expertise: ["Joint replacement","Spine surgery"] },
  { hospital: "fortisMemorial", name: "Dr. Rana Patir", designation: "Chairman & HOD", specialty: "Neurosurgery", expertise: ["Brain Tumor Surgery","Minimally Invasive Spine Surgery","Pediatric Neurosurgery"] },
  { hospital: "fortisMemorial", name: "Dr. Pravin Gupta", designation: "Director", specialty: "Neurology", expertise: ["Stroke Management","Epilepsy","Movement Disorders"] },
  { hospital: "fortisMemorial", name: "Dr. Vikas Dua", designation: "Principal Director", specialty: "Pediatric Hemato Oncology", expertise: ["Bone Marrow Transplant","Thalassemia","Leukemia"] },
  { hospital: "fortisMemorial", name: "Dr. Ashok Kumar Vaid", designation: "Chairman", specialty: "Oncology", expertise: ["Chemotherapy","Targeted Therapy","Immunotherapy"] },
  { hospital: "fortisMemorial", name: "Dr. Subhash Jangid", designation: "Director & Unit Head", specialty: "Orthopedics", expertise: ["Joint Replacement","Knee Arthroplasty","Arthroscopy"] },
  { hospital: "fortisMemorial", name: "Dr. Sandeep Vaishya", designation: "Executive Director", specialty: "Neurosurgery", expertise: ["Deep Brain Stimulation","Skull Base Surgery","Spinal Surgery"] },
  { hospital: "fortisMemorial", name: "Dr. Atul Kumar Mittal", designation: "Director & HOD", specialty: "ENT", expertise: ["Cochlear Implant","Skull Base Surgery","Endoscopic Sinus Surgery"] },
  { hospital: "fortisMemorial", name: "Dr. Anil Kumar Bhalla", designation: "Director & HOD", specialty: "Nephrology", expertise: ["Kidney Transplant","Dialysis","Glomerular Diseases"] },
  { hospital: "fortisMemorial", name: "Dr. Harit Chaturvedi", designation: "Chairman", specialty: "Oncology", expertise: ["Gastrointestinal Oncology","Thoracic Oncology","Breast Cancer Surgery"] },
  { hospital: "fortisMemorial", name: "Dr. Mukul Dubey", designation: "Director", specialty: "Cardiology", expertise: ["Interventional Cardiology","Coronary Angioplasty","Heart Failure"] },
  { hospital: "artemis", name: "Dr. IPS Oberoi", designation: "Robotic Joint Surgeon", specialty: "Orthopedics", expertise: ["Robotic joint replacement","Complex trauma"] },
  { hospital: "narayana", name: "Dr. Devi Shetty", designation: "Chairman and Founder", specialty: "Cardiac Surgery", expertise: ["Pediatric cardiac surgery","Adult cardiac surgery","Minimally invasive cardiac surgery"] },
  { hospital: "harbor", name: "Dr. Supriya Mahajan", designation: "Consultant Obstetrician and Gynecologist", specialty: "Gynecology", expertise: ["Pregnancy","Delivery","Women's Health"] },
  { hospital: "harbor", name: "Dr. Sangeetha Kumar", designation: "Senior Embryologist and IVF Lab Manager", specialty: "Embryology", expertise: ["IVF Lab","Embryo Culture","ICSI"] },
  { hospital: "harbor", name: "Dr. Pallavi Nair", designation: "Associate Consultant Fertility Specialist, OBGY, Robotic Surgeon", specialty: "Fertility", expertise: ["Robotic Surgery","IVF","Hysteroscopy"] },
  { hospital: "harbor", name: "Dr. Aditya Nimbkar", designation: "Consultant – Fetal & Reproductive Medicine | High-Risk Obstetrics Specialist", specialty: "Fetal and Reproductive Medicine", expertise: ["High-Risk Pregnancy","Fetal Medicine","Ultrasound"] },
  { hospital: "harbor", name: "Dr. Ashutosh Ajgaonkar", designation: "Consultant Obstetrician, Gynaecologist and Endoscopic Surgeon", specialty: "Gynecology", expertise: ["Endoscopic Surgery","IVF","Pregnancy Care"] },
  { hospital: "harbor", name: "Dr. Tuhina Mital Pawar", designation: "Fertility Specialist and Consultant Obstetrician & Gynaecologist", specialty: "Fertility", expertise: ["IVF","Ovulation Induction","Fertility Preservation"] },
  { hospital: "harbor", name: "Mr. Santosh Nagaram", designation: "Junior Embryologist", specialty: "Embryology", expertise: ["Clinical Embryology","IVF Procedures"] },
  { hospital: "harbor", name: "Dr. Santosh Wagh", designation: "Senior Paediatrician and Neonatologist", specialty: "Pediatrics", expertise: ["Neonatology","Pediatrics","Newborn Care"] },
  { hospital: "harbor", name: "Lukmita Pawaskar", designation: "International Board Certified Lactation Consultant and Expert in Prenatal Bonding", specialty: "Lactation Consultant", expertise: ["Prenatal Bonding","Breastfeeding Support","Lactation Consultation"] },
];
