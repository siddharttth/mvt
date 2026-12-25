import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

const db = new PrismaClient();

// The seed deletes every row first. Never run it against a remote database by accident.
const host = (() => { try { return new URL(process.env.DATABASE_URL ?? "").hostname; } catch { return ""; } })();
if (!["localhost", "127.0.0.1", "::1", "db"].includes(host) && process.env.SEED_DEMO !== "1" && process.env.ALLOW_REMOTE_DB !== "1") {
  console.error(`seed: refuse to wipe "${host}". Set ALLOW_REMOTE_DB=1 only if you mean it.`);
  process.exit(1);
}
const hours = (h: number) => new Date(Date.now() + h * 36e5);

const MINI_PDF = `%PDF-1.1
1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj
2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj
3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 120]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj
4 0 obj<</Length 62>>stream
BT /F1 14 Tf 20 60 Td (Demo MRI report - sample data) Tj ET
endstream endobj
5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj
trailer<</Root 1 0 R/Size 6>>
%%EOF`;

async function addDemoDoc(caseId: string, userId: string, name: string) {
  const rel = path.join(caseId, `${name.replace(/\W/g, "_")}.pdf`);
  const dir = path.resolve(process.cwd(), process.env.UPLOAD_DIR ?? "./uploads", caseId);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, path.basename(rel)), MINI_PDF);
  await db.document.create({ data: { caseId, uploadedById: userId, filename: name, storagePath: rel, mime: "application/pdf", size: MINI_PDF.length } });
}

async function main() {
  // wipe in dependency order
  await db.review.deleteMany(); await db.issue.deleteMany(); await db.caseNote.deleteMany(); await db.message.deleteMany();
  await db.tripTask.deleteMany(); await db.booking.deleteMany(); await db.quote.deleteMany(); await db.caseRequest.deleteMany();
  await db.document.deleteMany(); await db.case.deleteMany(); await db.vendor.deleteMany(); await db.user.deleteMany(); await db.hospital.deleteMany();

  const pw = await bcrypt.hash("curavia123", 10);

  const medanta = await db.hospital.create({ data: { name: "Medanta Bone and Joint Institute", city: "Gurugram", state: "Haryana", beds: 320, accreditations: ["NABH", "JCI"], specialties: ["Orthopedics", "Neurology"], commissionPct: 15, description: "Tertiary orthopedic centre with a dedicated international patient floor and robotic joint replacement.", photoUrl: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=600" } });

  const indraprasthaApollo = await db.hospital.create({ data: { name: "Indraprastha Apollo Hospital", city: "New Delhi", state: "Delhi", beds: 500, accreditations: ["NABH", "JCI"], specialties: ["Cardiology", "Oncology", "Brain", "Orthopedics", "Spine", "Hematology", "Gynecology"], commissionPct: 18, description: "Multi-specialty hospital in New Delhi offering comprehensive care across multiple specialties." } });
  const kokilaben = await db.hospital.create({ data: { name: "Kokilaben Dhirubhai Ambani Hospital", city: "Mumbai", state: "Maharashtra", beds: 350, accreditations: ["NABH", "JCI"], specialties: ["Cardiology", "Oncology", "Neurology", "Orthopedics", "Spine", "Hematology", "Gynecology"], commissionPct: 20, description: "Premier multi-specialty hospital in Mumbai with advanced treatment facilities." } });

  await db.doctor.createMany({ data: [
    { name: "Dr. Amit Singh", designation: "Senior Director", specialty: "Cardiology", expertise: ["Acute Myocardial Infarction", "Coronary artery disease", "Advanced Heart Failure"], hospitalId: kokilaben.id, photoUrl: "https://navimumbai.kokilabenhospital.com" },
    { name: "Dr. Amjad Shaikh", designation: "Consultant", specialty: "Cardiology", expertise: ["Total arterial bypass surgery", "Minimal invasive cardiac surgery", "Heart transplant surgery"], hospitalId: kokilaben.id, photoUrl: "https://navimumbai.kokilabenhospital.com" },
    { name: "Dr. Balbir Singh Kohli", designation: "Director", specialty: "Diabetology & Endocrinology", expertise: ["Critical Care", "Diabetes", "Hypertension", "Echocardiography"], hospitalId: kokilaben.id, photoUrl: "https://navimumbai.kokilabenhospital.com" },
    { name: "Dr. Bandita Sinha", designation: "Consultant", specialty: "Gynaecology & Obstetrics", expertise: ["High risk pregnancy", "infertility treatment", "PCOS", "Endometriosis"], hospitalId: kokilaben.id, photoUrl: "https://navimumbai.kokilabenhospital.com" },
    { name: "Dr. Avinash Talele", designation: "Senior Consultant", specialty: "Cancer", expertise: ["Breast cancer", "Lung cancer", "Gastrointestinal tract cancers", "Lymphoma"], hospitalId: kokilaben.id, photoUrl: "https://navimumbai.kokilabenhospital.com" },
    { name: "Dr. Deepak Kumar Dangwal", designation: "Senior Consultant", specialty: "Cancer", expertise: ["Head and Neck cancers", "Breast cancer", "Prostate cancer", "Radiotherapy"], hospitalId: kokilaben.id, photoUrl: "https://navimumbai.kokilabenhospital.com" },
    { name: "Dr. Deepanjali Patel", designation: "Consultant", specialty: "Cancer", expertise: ["Solid Malignancy", "Head & Neck Cancer", "Breast Carcinomas", "Neuro-Oncology"], hospitalId: kokilaben.id, photoUrl: "https://navimumbai.kokilabenhospital.com" },
    { name: "Dr. Amit Patil", designation: "Consultant", specialty: "Cancer", expertise: ["Plastic surgery", "Microvascular onco reconstruction", "Breast oncoplasty"], hospitalId: kokilaben.id, photoUrl: "https://navimumbai.kokilabenhospital.com" },
  ] });

  const apolloChennai = await db.hospital.create({ data: { name: "Apollo Hospitals, Greams Road", city: "Chennai", state: "Tamil Nadu", beds: 400, accreditations: ["NABH", "JCI"], specialties: ["Cardiology", "Oncology", "Neurology", "Gastroenterology", "Urology", "Pulmonology", "Nephrology", "Endocrinology", "Rheumatology", "Dermatology", "Gynecology"], commissionPct: 15, description: "Leading hospital in Chennai with comprehensive medical services." } });
  const fortisMemorial = await db.hospital.create({ data: { name: "Fortis Memorial Research Institute", city: "Gurugram", state: "Haryana", beds: 380, accreditations: ["NABH", "JCI"], specialties: ["Neurology", "Oncology", "Pediatric Oncology", "Orthopedics", "Neurosurgery", "ENT", "Nephrology", "Surgical Oncology"], commissionPct: 15, description: "Research-driven multi-specialty hospital in Gurugram." } });
  const artemis = await db.hospital.create({ data: { name: "Artemis Hospital", city: "NCR", state: "Delhi", beds: 300, accreditations: ["NABH"], specialties: ["Orthopaedics", "Joint Replacement", "Complex Trauma", "Sports Injuries", "Robotic Surgeries"], commissionPct: 18, description: "Specialty hospital known for orthopedics and joint replacement services." } });
  await db.doctor.createMany({ data: [
    { name: "Dr. Ashok Rajgopal", designation: "Group Chairman", specialty: "Orthopaedics", expertise: ["Knee and Joint Replacement", "Arthroscopic Ligament", "Arthroplasty", "Robotic Surgeries"], hospitalId: artemis.id, photoUrl: "https://images.unsplash.com/photo-1582588522222-f612195b8d0c?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Attique Vasdev", designation: "Vice Chairman", specialty: "Orthopaedics", expertise: ["Primary/revision knee/hip replacement", "Sports injuries", "Joint preservation", "Complex trauma"], hospitalId: artemis.id, photoUrl: "https://images.unsplash.com/photo-1581091011993-3df0e2e9d5f5?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Raman Kant Aggarwal", designation: "Vice Chairman", specialty: "Orthopaedics", expertise: ["Sports injuries", "Shoulder and elbow replacements", "Complex upper limb trauma"], hospitalId: artemis.id, photoUrl: "https://images.unsplash.com/photo-1581091012184-5946ff006ae3?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Vipin Chand Tyagi", designation: "Senior Director", specialty: "Orthopaedics", expertise: ["Primary and complex primary hip replacement", "Knee replacements", "Revision arthroplasty"], hospitalId: artemis.id, photoUrl: "https://images.unsplash.com/photo-1577243138010-7f333e52e5a4?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Vivek Dahiya", designation: "Senior Director", specialty: "Orthopaedics", expertise: ["Knee fractures", "Knee arthroscopy", "Ligament reconstructions", "Total knee replacements"], hospitalId: artemis.id, photoUrl: "https://images.unsplash.com/photo-1582581073786-fab76b168ef4?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Vineesh Mathur", designation: "Director", specialty: "Orthopaedics", expertise: ["Spinal surgery", "Spinal tumors", "Spinal deformity", "Spine interventions"], hospitalId: artemis.id, photoUrl: "https://images.unsplash.com/photo-1582581073813-40f8af9c5992?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Sumit Kumar", designation: "Senior Consultant", specialty: "Orthopaedics", expertise: ["Orthopedics trauma", "Hip and knee arthroplasty", "Arthroscopy", "Sports injuries"], hospitalId: artemis.id, photoUrl: "https://images.unsplash.com/photo-1581092528823-8b6b3e4c5a1b?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Suhail Wani", designation: "Associate Consultant", specialty: "Orthopaedics", expertise: ["Sports injury surgeries", "Shoulder and wrist arthroscopy", "Upper limb fractures"], hospitalId: artemis.id, photoUrl: "https://images.unsplash.com/photo-1581092528823-8b6b3e4c5a1c?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Younis Majid Khan", designation: "Associate Consultant", specialty: "Orthopaedics", expertise: ["Orthopaedic trauma and fracture management", "Degenerative joint diseases", "Rehabilitation"], hospitalId: artemis.id, photoUrl: "https://images.unsplash.com/photo-1581092528823-8b6b3e4c5a1d?auto=format&fit=crop&q=80&w=300" },
  ] });
  const fortisEscorts = await db.hospital.create({ data: { name: "Fortis Escorts Heart Institute", city: "New Delhi", state: "Delhi", beds: 200, accreditations: ["NABH"], specialties: ["Cardiology", "Pediatric cardiac Surgery", "Orthopedic", "Cardiothoracic Surgery"], commissionPct: 20, description: "Specialized heart institute in New Delhi." } });

  await db.doctor.createMany({ data: [
    { name: "Dr. Ashok Rajgopal", designation: "Group Chairman", specialty: "Orthopaedics", expertise: ["Knee and Joint Replacement", "Arthroscopic Ligament", "Arthroplasty", "Robotic Surgeries"], hospitalId: medanta.id, photoUrl: "https://images.unsplash.com/photo-1582588522222-f612195b8d0c?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Attique Vasdev", designation: "Vice Chairman", specialty: "Orthopaedics", expertise: ["Primary/revision knee/hip replacement", "Sports injuries", "Joint preservation", "Complex trauma"], hospitalId: medanta.id, photoUrl: "https://images.unsplash.com/photo-1581091011993-3df0e2e9d5f5?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Raman Kant Aggarwal", designation: "Vice Chairman", specialty: "Orthopaedics", expertise: ["Sports injuries", "Shoulder and elbow replacements", "Complex upper limb trauma"], hospitalId: medanta.id, photoUrl: "https://images.unsplash.com/photo-1581091012184-5946ff006ae3?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Vipin Chand Tyagi", designation: "Senior Director", specialty: "Orthopaedics", expertise: ["Primary and complex primary hip replacement", "Knee replacements", "Revision arthroplasty"], hospitalId: medanta.id, photoUrl: "https://images.unsplash.com/photo-1577243138010-7f333e52e5a4?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Vivek Dahiya", designation: "Senior Director", specialty: "Orthopaedics", expertise: ["Knee fractures", "Knee arthroscopy", "Ligament reconstructions", "Total knee replacements"], hospitalId: medanta.id, photoUrl: "https://images.unsplash.com/photo-1582581073786-fab76b168ef4?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Vineesh Mathur", designation: "Director", specialty: "Orthopaedics", expertise: ["Spinal surgery", "Spinal tumors", "Spinal deformity", "Spine interventions"], hospitalId: medanta.id, photoUrl: "https://images.unsplash.com/photo-1582581073813-40f8af9c5992?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Sumit Kumar", designation: "Senior Consultant", specialty: "Orthopaedics", expertise: ["Orthopedics trauma", "Hip and knee arthroplasty", "Arthroscopy", "Sports injuries"], hospitalId: medanta.id, photoUrl: "https://images.unsplash.com/photo-1581092528823-8b6b3e4c5a1b?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Suhail Wani", designation: "Associate Consultant", specialty: "Orthopaedics", expertise: ["Sports injury surgeries", "Shoulder and wrist arthroscopy", "Upper limb fractures"], hospitalId: medanta.id, photoUrl: "https://images.unsplash.com/photo-1581092528823-8b6b3e4c5a1c?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Younis Majid Khan", designation: "Associate Consultant", specialty: "Orthopaedics", expertise: ["Orthopaedic trauma and fracture management", "Degenerative joint diseases", "Rehabilitation"], hospitalId: medanta.id, photoUrl: "https://images.unsplash.com/photo-1581092528823-8b6b3e4c5a1d?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. K. S. Iyer", designation: "Heart Surgeon", specialty: "Cardiology", expertise: ["Cardiac surgery", "Interventional cardiology"], hospitalId: indraprasthaApollo.id, photoUrl: "" },
    { name: "Dr. Ashok Seth", designation: "Chairman", specialty: "Cardiology", expertise: ["Interventional Cardiology", "Angioplasty", "Complex Coronary Intervention"], hospitalId: fortisEscorts.id, photoUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Atul Mathur", designation: "Chairman", specialty: "Cardiology", expertise: ["Cardiology", "Coronary Interventions", "Peripheral Vascular Interventions"], hospitalId: fortisEscorts.id, photoUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Z. S. Meharwal", designation: "Chairman & Head", specialty: "Cardiothoracic Surgery", expertise: ["Cardiac Surgery", "Aortic Aneurysm Surgery", "Minimally Invasive Cardiac Surgery"], hospitalId: fortisEscorts.id, photoUrl: "https://images.unsplash.com/photo-1594824813576-9c424a1b0270?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Krishna Subramony Iyer", designation: "Chairman & Head", specialty: "Paediatric Cardiac Surgery", expertise: ["Paediatric Cardiac Surgery", "Congenital Heart Defects"], hospitalId: fortisEscorts.id, photoUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Anil Saxena", designation: "Chairman", specialty: "Cardiology", expertise: ["Cardiac Electrophysiology", "Ablation", "Pacemaker Implantation"], hospitalId: fortisEscorts.id, photoUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Anita Saxena", designation: "Executive Director", specialty: "Paediatric Cardiology", expertise: ["Paediatric Cardiology", "Echocardiography", "Congenital Heart Disease"], hospitalId: fortisEscorts.id, photoUrl: "https://images.unsplash.com/photo-1594824813576-9c424a1b0270?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Nishith Chandra", designation: "Principal Director", specialty: "Cardiology", expertise: ["Interventional Cardiology", "Stenting", "Heart Failure"], hospitalId: fortisEscorts.id, photoUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Ramkinkar Jha", designation: "Bone Specialist", specialty: "Orthopedics", expertise: ["Joint replacement", "Spine surgery"], hospitalId: fortisEscorts.id, photoUrl: "https://images.unsplash.com/photo-1582588522222-f612195b8d0c?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Rana Patir", designation: "Chairman & HOD", specialty: "Neurosurgery", expertise: ["Brain Tumor Surgery", "Minimally Invasive Spine Surgery", "Pediatric Neurosurgery"], hospitalId: fortisMemorial.id, photoUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Pravin Gupta", designation: "Director", specialty: "Neurology", expertise: ["Stroke Management", "Epilepsy", "Movement Disorders"], hospitalId: fortisMemorial.id, photoUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Vikas Dua", designation: "Principal Director", specialty: "Pediatric Hemato Oncology", expertise: ["Bone Marrow Transplant", "Thalassemia", "Leukemia"], hospitalId: fortisMemorial.id, photoUrl: "https://images.unsplash.com/photo-1594824813576-9c424a1b0270?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Ashok Kumar Vaid", designation: "Chairman", specialty: "Medical Oncology", expertise: ["Chemotherapy", "Targeted Therapy", "Immunotherapy"], hospitalId: fortisMemorial.id, photoUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Subhash Jangid", designation: "Director & Unit Head", specialty: "Orthopedics", expertise: ["Joint Replacement", "Knee Arthroplasty", "Arthroscopy"], hospitalId: fortisMemorial.id, photoUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Sandeep Vaishya", designation: "Executive Director", specialty: "Neurosurgery", expertise: ["Deep Brain Stimulation", "Skull Base Surgery", "Spinal Surgery"], hospitalId: fortisMemorial.id, photoUrl: "https://images.unsplash.com/photo-1582588522222-f612195b8d0c?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Atul Kumar Mittal", designation: "Director & HOD", specialty: "ENT", expertise: ["Cochlear Implant", "Skull Base Surgery", "Endoscopic Sinus Surgery"], hospitalId: fortisMemorial.id, photoUrl: "https://images.unsplash.com/photo-1581091011993-3df0e2e9d5f5?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Anil Kumar Bhalla", designation: "Director & HOD", specialty: "Nephrology", expertise: ["Kidney Transplant", "Dialysis", "Glomerular Diseases"], hospitalId: fortisMemorial.id, photoUrl: "https://images.unsplash.com/photo-1581091012184-5946ff006ae3?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Harit Chaturvedi", designation: "Chairman", specialty: "Surgical Oncology", expertise: ["Gastrointestinal Oncology", "Thoracic Oncology", "Breast Cancer Surgery"], hospitalId: fortisMemorial.id, photoUrl: "https://images.unsplash.com/photo-1577243138010-7f333e52e5a4?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. Mukul Dubey", designation: "Director", specialty: "Cardiology", expertise: ["Interventional Cardiology", "Coronary Angioplasty", "Heart Failure"], hospitalId: fortisMemorial.id, photoUrl: "https://images.unsplash.com/photo-1582581073786-fab76b168ef4?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. IPS Oberoi", designation: "Robotic Joint Surgeon", specialty: "Orthopedics", expertise: ["Robotic joint replacement", "Complex trauma"], hospitalId: artemis.id, photoUrl: "" },
    { name: "Dr. R. S. Iyer", designation: "Senior Consultant", specialty: "Orthopedics", expertise: ["Joint replacement", "Spine surgery", "Sports medicine"], hospitalId: apolloChennai.id, photoUrl: "https://vaidam-cms.s3.ap-south-1.amazonaws.com/doctors/photo1.jpg" },
    { name: "Dr. A. K. Singh", designation: "Director", specialty: "Cardiology", expertise: ["Angioplasty", "Echocardiography", "Heart failure management"], hospitalId: apolloChennai.id, photoUrl: "https://vaidam-cms.s3.ap-south-1.amazonaws.com/doctors/photo2.jpg" },
    { name: "Dr. P. N. Reddy", designation: "Consultant", specialty: "Neurology", expertise: ["Stroke rehabilitation", "Epilepsy management", "Movement disorders"], hospitalId: apolloChennai.id, photoUrl: "https://vaidam-cms.s3.ap-south-1.amazonaws.com/doctors/photo3.jpg" },
    { name: "Dr. M. Sharma", designation: "Senior Consultant", specialty: "Oncology", expertise: ["Chemotherapy", "Targeted therapy", "Immunotherapy"], hospitalId: apolloChennai.id, photoUrl: "https://vaidam-cms.s3.ap-south-1.amazonaws.com/doctors/photo4.jpg" },
    { name: "Dr. S. Patel", designation: "Consultant", specialty: "Gastroenterology", expertise: ["Endoscopy", "Liver cirrhosis treatment", "IBD management"], hospitalId: apolloChennai.id, photoUrl: "https://vaidam-cms.s3.ap-south-1.amazonaws.com/doctors/photo5.jpg" },
    { name: "Dr. K. Nair", designation: "Senior Consultant", specialty: "Urology", expertise: ["Laparoscopic surgery", "Kidney stone treatment", "Prostate surgery"], hospitalId: apolloChennai.id, photoUrl: "https://vaidam-cms.s3.ap-south-1.amazonaws.com/doctors/photo6.jpg" },
    { name: "Dr. V. Menon", designation: "Consultant", specialty: "Pulmonology", expertise: ["Asthma management", "COPD treatment", "Sleep apnea"], hospitalId: apolloChennai.id, photoUrl: "https://vaidam-cms.s3.ap-south-1.amazonaws.com/doctors/photo7.jpg" },
    { name: "Dr. D. Roy", designation: "Senior Consultant", specialty: "Nephrology", expertise: ["Dialysis", "Kidney transplant", "Hypertension"], hospitalId: apolloChennai.id, photoUrl: "https://vaidam-cms.s3.ap-south-1.amazonaws.com/doctors/photo8.jpg" },
    { name: "Dr. S. Kumar", designation: "Consultant", specialty: "Endocrinology", expertise: ["Diabetes management", "Thyroid disorders", "Metabolic syndrome"], hospitalId: apolloChennai.id, photoUrl: "https://vaidam-cms.s3.ap-south-1.amazonaws.com/doctors/photo9.jpg" },
    { name: "Dr. R. Gupta", designation: "Senior Consultant", specialty: "Rheumatology", expertise: ["Arthritis management", "Autoimmune diseases", "Osteoporosis"], hospitalId: apolloChennai.id, photoUrl: "https://vaidam-cms.s3.ap-south-1.amazonaws.com/doctors/photo10.jpg" },
    { name: "Dr. A. Choudhary", designation: "Consultant", specialty: "Dermatology", expertise: ["Acne treatment", "Psoriasis", "Skin cancer screening"], hospitalId: apolloChennai.id, photoUrl: "https://vaidam-cms.s3.ap-south-1.amazonaws.com/doctors/photo11.jpg" },
    { name: "Dr. S. Nair", designation: "Senior Consultant", specialty: "Gynecology", expertise: ["High-risk pregnancy", "IVF", "Menopause management"], hospitalId: apolloChennai.id, photoUrl: "https://vaidam-cms.s3.ap-south-1.amazonaws.com/doctors/photo12.jpg" },
    { name: "Dr. R. Singh", designation: "Senior Consultant", specialty: "Oncology", expertise: ["Chemotherapy", "Targeted therapy", "Immunotherapy"], hospitalId: indraprasthaApollo.id, photoUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. P. Sharma", designation: "Consultant", specialty: "Gastroenterology", expertise: ["Endoscopy", "Liver cirrhosis treatment", "IBD management"], hospitalId: indraprasthaApollo.id, photoUrl: "https://images.unsplash.com/photo-1582588522222-f612195b8d0c?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. K. Nair", designation: "Senior Consultant", specialty: "Urology", expertise: ["Laparoscopic surgery", "Kidney stone treatment", "Prostate surgery"], hospitalId: indraprasthaApollo.id, photoUrl: "https://images.unsplash.com/photo-1534508692229-8f6b22326e39?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. A. Patel", designation: "Senior Consultant", specialty: "Neurosurgery", expertise: ["Brain tumor surgery", "Spine surgery", "Pediatric neurosurgery"], hospitalId: indraprasthaApollo.id, photoUrl: "https://images.unsplash.com/photo-1559526232261-91b4b465a0c5?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. S. Kumar", designation: "Senior Consultant", specialty: "Hematology", expertise: ["Bone marrow transplant", "Leukemia treatment", "Blood disorder management"], hospitalId: indraprasthaApollo.id, photoUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. V. Desai", designation: "Consultant", specialty: "Gynecology", expertise: ["High-risk pregnancy", "IVF", "Menopause management"], hospitalId: indraprasthaApollo.id, photoUrl: "https://images.unsplash.com/photo-1516672492524-5d5d6a7ab645?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. R. Shetty", designation: "Senior Consultant", specialty: "Oncology", expertise: ["Gastrointestinal oncology", "Breast cancer surgery", "Thoracic oncology"], hospitalId: indraprasthaApollo.id, photoUrl: "https://images.unsplash.com/photo-1582588522222-f612195b8d0c?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. A. Menon", designation: "Director", specialty: "Brain", expertise: ["Neurosurgery", "Deep brain stimulation", "Epilepsy surgery"], hospitalId: indraprasthaApollo.id, photoUrl: "https://images.unsplash.com/photo-1580751397600-333995fd6e0e?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. K. Iyer", designation: "Senior Consultant", specialty: "Hematology", expertise: ["Stem cell transplant", "Blood disorder management", "Oncology rehabilitation"], hospitalId: indraprasthaApollo.id, photoUrl: "https://images.unsplash.com/photo-1534508692229-8f6b22326e39?auto=format&fit=crop&q=80&w=300" },
    { name: "Dr. S. Rao", designation: "Consultant", specialty: "Gastroenterology", expertise: ["Endoscopy", "Liver treatment", "IBD management"], hospitalId: indraprasthaApollo.id, photoUrl: "https://images.unsplash.com/photo-1559526232261-91b4b465a0c5?auto=format&fit=crop&q=80&w=300" },
  ] });

  const narayana = await db.hospital.create({ data: { name: "Narayana Health, Bangalore", city: "Bangalore", state: "Karnataka", beds: 2000, accreditations: ["NABH", "JCI"], specialties: ["Cardiology", "Neurology", "Nephrology", "Gastroenterology", "Oncology", "Orthopedics"], commissionPct: 15, description: "Large multi-specialty hospital chain from Bangalore, renowned for cardiac surgery and affordable multi-specialty care." } });

  const lotus = await db.hospital.create({ data: { name: "Lotus Heart & Cancer Centre", city: "New Delhi", state: "Delhi", beds: 450, accreditations: ["NABH"], specialties: ["Cardiology", "Oncology"], commissionPct: 12, description: "Multi-specialty hospital known for cardiac surgery and radiation oncology.", photoUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600" } });
  const harbor = await db.hospital.create({ data: { name: "Ova Fertility & Women's Care", city: "Mumbai", state: "Maharashtra", beds: 90, accreditations: ["NABH"], specialties: ["Fertility", "Pediatrics", "Fertility Preservation", "IVF Procedures"], commissionPct: 20, description: "IVF and reproductive medicine centre with multilingual counsellors.", photoUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600" } });

  await db.doctor.createMany({ data: [
    { name: "Dr. Devi Shetty", designation: "Chairman and Founder", specialty: "Cardiac Surgery", expertise: ["Pediatric cardiac surgery", "Adult cardiac surgery", "Minimally invasive cardiac surgery"], hospitalId: narayana.id, photoUrl: "https://www.narayanahealth.org.in" },
    { name: "Dr. B. S. Rajput", designation: "Senior Consultant", specialty: "Cardiology", expertise: ["Interventional cardiology", "Angioplasty", "Heart failure management"], hospitalId: narayana.id, photoUrl: "https://www.narayanahealth.org.in" },
    { name: "Dr. K. S. Mahesh", designation: "Consultant", specialty: "Neurology", expertise: ["Stroke management", "Epilepsy", "Movement disorders"], hospitalId: narayana.id, photoUrl: "https://www.narayanahealth.org.in" },
    { name: "Dr. R. V. Shenoy", designation: "Senior Consultant", specialty: "Nephrology", expertise: ["Kidney transplant", "Dialysis", "Renal transplantation"], hospitalId: narayana.id, photoUrl: "https://www.narayanahealth.org.in" },
    { name: "Dr. A. G. Bellie", designation: "Consultant", specialty: "Gastroenterology", expertise: ["Endoscopy", "Liver cirrhosis treatment", "IBD management"], hospitalId: narayana.id, photoUrl: "https://www.narayanahealth.org.in" },
    { name: "Dr. S. P. Singh", designation: "Senior Consultant", specialty: "Oncology", expertise: ["Chemotherapy", "Targeted therapy", "Immunotherapy"], hospitalId: narayana.id, photoUrl: "https://www.narayanahealth.org.in" },
    { name: "Dr. M. N. Kumar", designation: "Consultant", specialty: "Orthopedics", expertise: ["Joint replacement", "Spine surgery", "Sports injuries"], hospitalId: narayana.id, photoUrl: "https://www.narayanahealth.org.in" },
    { name: "Dr. L. R. Prasad", designation: "Consultant", specialty: "Urology", expertise: ["Laparoscopic surgery", "Kidney stone treatment", "Prostate surgery"], hospitalId: narayana.id, photoUrl: "https://www.narayanahealth.org.in" },
    { name: "Dr. K. V. Sreenivas", designation: "Senior Consultant", specialty: "Neurology", expertise: ["Brain tumor", "Spine surgery", "Epilepsy surgery"], hospitalId: narayana.id, photoUrl: "https://www.narayanahealth.org.in" },
    { name: "Dr. S. V. Rao", designation: "Consultant", specialty: "Cardiology", expertise: ["Pediatric cardiology", "Adult cardiac surgery", "Interventional cardiology"], hospitalId: narayana.id, photoUrl: "https://www.narayanahealth.org.in" },
  ] });
    await db.doctor.createMany({ data: [
    { name: "Dr. Supriya Mahajan", designation: "Consultant Obstetrician and Gynecologist", specialty: "Obstetrics and Gynecology", expertise: ["Pregnancy", "Delivery", "Women's Health"], hospitalId: harbor.id, photoUrl: "https://theovacare.com" },
    { name: "Dr. Sangeetha Kumar", designation: "Senior Embryologist and IVF Lab Manager", specialty: "Embryology", expertise: ["IVF Lab", "Embryo Culture", "ICSI"], hospitalId: harbor.id, photoUrl: "https://theovacare.com" },
    { name: "Dr. Pallavi Nair", designation: "Associate Consultant Fertility Specialist, OBGY, Robotic Surgeon", specialty: "Fertility", expertise: ["Robotic Surgery", "IVF", "Hysteroscopy"], hospitalId: harbor.id, photoUrl: "https://theovacare.com" },
    { name: "Dr. Aditya Nimbkar", designation: "Consultant – Fetal & Reproductive Medicine | High-Risk Obstetrics Specialist", specialty: "Fetal and Reproductive Medicine", expertise: ["High-Risk Pregnancy", "Fetal Medicine", "Ultrasound"], hospitalId: harbor.id, photoUrl: "https://theovacare.com" },
    { name: "Dr. Ashutosh Ajgaonkar", designation: "Consultant Obstetrician, Gynaecologist and Endoscopic Surgeon", specialty: "Obstetrics and Gynecology", expertise: ["Endoscopic Surgery", "IVF", "Pregnancy Care"], hospitalId: harbor.id, photoUrl: "https://theovacare.com" },
    { name: "Dr. Tuhina Mital Pawar", designation: "Fertility Specialist and Consultant Obstetrician & Gynaecologist", specialty: "Fertility", expertise: ["IVF", "Ovulation Induction", "Fertility Preservation"], hospitalId: harbor.id, photoUrl: "https://theovacare.com" },
    { name: "Mr. Santosh Nagaram", designation: "Junior Embryologist", specialty: "Embryology", expertise: ["Clinical Embryology", "IVF Procedures"], hospitalId: harbor.id, photoUrl: "https://theovacare.com" },
    { name: "Dr. Santosh Wagh", designation: "Senior Paediatrician and Neonatologist", specialty: "Pediatrics", expertise: ["Neonatology", "Pediatrics", "Newborn Care"], hospitalId: harbor.id, photoUrl: "https://theovacare.com" },
    { name: "Lukmita Pawaskar", designation: "International Board Certified Lactation Consultant and Expert in Prenatal Bonding", specialty: "Lactation Consultant", expertise: ["Prenatal Bonding", "Breastfeeding Support", "Lactation Consultation"], hospitalId: harbor.id, photoUrl: "https://theovacare.com" },
  ] });

  const coordinator = await db.user.create({ data: { email: "coordinator@curavia.test", name: "Neha Kapoor", role: "COORDINATOR", passwordHash: pw, phone: "+919810000001" } });
  await db.user.create({ data: { email: "hospital@curavia.test", name: "Dr. Rohan Mehra (Medanta desk)", role: "HOSPITAL", passwordHash: pw, hospitalId: medanta.id } });
  await db.user.create({ data: { email: "hospital2@curavia.test", name: "Priya Nair (Hospital desk)", role: "HOSPITAL", passwordHash: pw } });
  const patient = await db.user.create({ data: { email: "patient@curavia.test", name: "Amina Njoroge", role: "PATIENT", country: "Kenya", phone: "+254700000000", passwordHash: pw } });
  const patient2 = await db.user.create({ data: { email: "patient2@curavia.test", name: "Jasur Karimov", role: "PATIENT", country: "Uzbekistan", phone: "+998901234567", passwordHash: pw } });

  const vendors = await Promise.all([
    db.vendor.create({ data: { type: "DRIVER", name: "Ravi Kumar", phone: "+91 98111 22334", notes: "Hindi, English · SUV" } }),
    db.vendor.create({ data: { type: "DRIVER", name: "Sandeep Yadav", phone: "+91 98111 55667", notes: "Hindi, English · sedan" } }),
    db.vendor.create({ data: { type: "HOTEL", name: "Hotel Orchid Residency", phone: "+91 124 400 1100", notes: "6 min from Medanta · long-stay rates" } }),
    db.vendor.create({ data: { type: "INTERPRETER", name: "Faith Wanjiru", phone: "+91 98999 11223", notes: "Swahili, English" } }),
    db.vendor.create({ data: { type: "SIM", name: "Airport SIM desk", phone: "+91 11 4000 2000", notes: "Tourist SIM, 30 days" } }),
  ]);

  // Case 1: Amina, in India with a live trip plan
  const c1 = await db.case.create({
    data: {
      patientId: patient.id, coordinatorId: coordinator.id, patientName: "Amina Njoroge", patientAge: 58, country: "Kenya", specialty: "Orthopedics",
      condition: "Right knee replacement", description: "Severe osteoarthritis in the right knee for six years. Physiotherapy and injections no longer help. Walks with a stick, difficulty with stairs. Type 2 diabetes, well controlled.",
      budgetUsd: 7000, urgency: "SOON", attendants: 1, stage: "IN_INDIA", arrivalDate: hours(-20), departureDate: hours(24 * 12),
    },
  });
  await addDemoDoc(c1.id, patient.id, "Knee MRI report.pdf");
  const r1 = await db.caseRequest.create({ data: { caseId: c1.id, hospitalId: medanta.id, sentAt: hours(-24 * 9), respondedAt: hours(-24 * 7) } });
  const r2 = await db.caseRequest.create({ data: { caseId: c1.id, hospitalId: lotus.id, sentAt: hours(-24 * 9), respondedAt: hours(-24 * 6) } });
  const q1 = await db.quote.create({ data: { requestId: r1.id, doctorName: "Dr. Rohan Mehra", opinion: "MRI shows grade 4 osteoarthritis. Total knee replacement is appropriate. HbA1c should be under 7.5 before surgery.", procedure: "Total knee replacement (robotic-assisted)", costMinUsd: 5800, costMaxUsd: 6800, stayDays: 5, inclusions: "Surgery, implant, 5 nights single room, physiotherapy, meals", exclusions: "Complications, ICU beyond 1 day" } });
  await db.quote.create({ data: { requestId: r2.id, doctorName: "Dr. Anil Joshi", opinion: "Agree with knee replacement. Conventional technique with a cemented implant is suitable.", procedure: "Total knee replacement (conventional)", costMinUsd: 4600, costMaxUsd: 5400, stayDays: 6, inclusions: "Surgery, implant, 6 nights, physiotherapy", exclusions: "Meals for attendant, complications" } });
  await db.booking.create({ data: { caseId: c1.id, quoteId: q1.id, depositUsd: 680, depositStatus: "PAID", agreementAcceptedAt: hours(-24 * 5), commissionPct: 15 } });
  const [ravi, , orchid, faith, sim] = vendors;
  await db.tripTask.createMany({
    data: [
      { caseId: c1.id, type: "AIRPORT_PICKUP", title: "Pickup at Delhi T3, driver holds name board", vendorId: ravi.id, scheduledAt: hours(-19), status: "DONE", details: "Flight KQ 204, lands 06:40" },
      { caseId: c1.id, type: "HOTEL", title: "Check-in, Hotel Orchid Residency", vendorId: orchid.id, scheduledAt: hours(-17), status: "DONE", details: "Ground-floor room, wheelchair on request" },
      { caseId: c1.id, type: "SIM", title: "Local SIM handed over", vendorId: sim.id, scheduledAt: hours(-18), status: "DONE" },
      { caseId: c1.id, type: "ADMISSION", title: "Pre-op tests and consultation at Medanta", vendorId: ravi.id, scheduledAt: hours(14), status: "CONFIRMED", details: "Fasting from midnight. Interpreter joins." },
      { caseId: c1.id, type: "INTERPRETER", title: "Swahili interpreter at hospital", vendorId: faith.id, scheduledAt: hours(14), status: "CONFIRMED" },
      { caseId: c1.id, type: "PROCEDURE", title: "Right knee replacement", scheduledAt: hours(38), status: "PLANNED", details: "Coordinator Neha will be at the hospital throughout." },
      { caseId: c1.id, type: "FOLLOW_UP", title: "Physio and wound check", scheduledAt: hours(24 * 8), status: "PLANNED" },
      { caseId: c1.id, type: "AIRPORT_DROP", title: "Drop to Delhi T3 for flight home", vendorId: ravi.id, scheduledAt: hours(24 * 12), status: "PLANNED" },
    ],
  });
  await db.message.createMany({
    data: [
      { caseId: c1.id, senderId: coordinator.id, body: "Welcome to Delhi, Amina! Ravi is waiting at Terminal 3 with a board with your name.", createdAt: hours(-20) },
      { caseId: c1.id, senderId: patient.id, body: "Thank you, I see him. The flight was long but fine.", createdAt: hours(-19.9) },
      { caseId: c1.id, senderId: coordinator.id, body: "Tomorrow: pre-op tests at 9. Please do not eat after midnight.", createdAt: hours(-3) },
    ],
  });
  await db.issue.create({ data: { caseId: c1.id, title: "Hotel AC noisy on first night, room changed", severity: "LOW", resolved: true } });
  await db.caseNote.create({ data: { caseId: c1.id, authorId: coordinator.id, body: "Patient is diabetic. Asked Medanta to review insulin plan before surgery." } });

  // Case 2: Jasur, quotes just arrived, waiting for coordinator to publish
  const c2 = await db.case.create({
    data: {
      patientId: patient2.id, coordinatorId: coordinator.id, patientName: "Jasur Karimov", patientAge: 47, country: "Uzbekistan", specialty: "Orthopedics",
      condition: "Lumbar disc herniation (L4-L5)", description: "Lower back pain radiating to the left leg for 8 months. MRI shows L4-L5 herniation. Conservative treatment failed.", budgetUsd: 6000, urgency: "ROUTINE", stage: "QUOTING",
    },
  });
  await addDemoDoc(c2.id, patient2.id, "Lumbar MRI.pdf");
  const r3 = await db.caseRequest.create({ data: { caseId: c2.id, hospitalId: medanta.id, sentAt: hours(-50), respondedAt: hours(-4) } });
  await db.quote.create({ data: { requestId: r3.id, doctorName: "Dr. Rohan Mehra", opinion: "Candidate for microdiscectomy. Endoscopic approach recommended.", procedure: "Endoscopic microdiscectomy", costMinUsd: 3200, costMaxUsd: 3900, stayDays: 3, inclusions: "Surgery, 3 nights, physiotherapy", exclusions: "Complications" } });

  // Case 3: brand-new submission
  const c3 = await db.case.create({
    data: { patientId: patient2.id, patientName: "Dilfuza Karimova", patientAge: 39, country: "Uzbekistan", specialty: "Fertility", condition: "IVF consultation", description: "Two years of unsuccessful attempts. Looking for opinions on IVF options and costs.", urgency: "SOON", stage: "SUBMITTED" },
  });
  void c3; void harbor; void lotus;
  console.log("Seeded. Log in with *@curavia.test / curavia123");
}

main().finally(() => db.$disconnect());
