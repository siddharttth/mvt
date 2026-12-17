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

  const medanta = await db.hospital.create({ data: { name: "Medanta Bone and Joint Institute", city: "Gurugram", state: "Haryana", beds: 320, accreditations: ["NABH", "JCI"], specialties: ["Orthopedics", "Neurology"], commissionPct: 15, description: "Tertiary orthopedic centre with a dedicated international patient floor and robotic joint replacement.", photoUrl: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=600" } }),
    await db.doctor.createMany({ data: [
      { name: "Dr. Ashok Rajgopal", designation: "Group Chairman", specialty: "Orthopaedics", expertise: ["Knee and Joint Replacement", "Arthroscopic Ligament", "Arthroplasty", "Robotic Surgeries"], hospitalId: medanta.id },
      { name: "Dr. Attique Vasdev", designation: "Vice Chairman", specialty: "Orthopaedics", expertise: ["Primary/revision knee/hip replacement", "Sports injuries", "Joint preservation", "Complex trauma"], hospitalId: medanta.id },
      { name: "Dr. Raman Kant Aggarwal", designation: "Vice Chairman", specialty: "Orthopaedics", expertise: ["Sports injuries", "Shoulder and elbow replacements", "Complex upper limb trauma"], hospitalId: medanta.id },
      { name: "Dr. Vipin Chand Tyagi", designation: "Senior Director", specialty: "Orthopaedics", expertise: ["Primary and complex primary hip replacement", "Knee replacements", "Revision arthroplasty"], hospitalId: medanta.id },
      { name: "Dr. Vivek Dahiya", designation: "Senior Director", specialty: "Orthopaedics", expertise: ["Knee fractures", "Knee arthroscopy", "Ligament reconstructions", "Total knee replacements"], hospitalId: medanta.id },
      { name: "Dr. Vineesh Mathur", designation: "Director", specialty: "Orthopaedics", expertise: ["Spinal surgery", "Spinal tumors", "Spinal deformity", "Spine interventions"], hospitalId: medanta.id },
      { name: "Dr. Sumit Kumar", designation: "Senior Consultant", specialty: "Orthopaedics", expertise: ["Orthopedics trauma", "Hip and knee arthroplasty", "Arthroscopy", "Sports injuries"], hospitalId: medanta.id },
      { name: "Dr. Suhail Wani", designation: "Associate Consultant", specialty: "Orthopaedics", expertise: ["Sports injury surgeries", "Shoulder and wrist arthroscopy", "Upper limb fractures"], hospitalId: medanta.id },
      { name: "Dr. Younis Majid Khan", designation: "Associate Consultant", specialty: "Orthopaedics", expertise: ["Orthopaedic trauma and fracture management", "Degenerative joint diseases", "Rehabilitation"], hospitalId: medanta.id },
    ] }),
    db.hospital.create({ data: { name: "Lotus Heart & Cancer Centre", city: "New Delhi", state: "Delhi", beds: 450, accreditations: ["NABH"], specialties: ["Cardiology", "Oncology"], commissionPct: 12, description: "Multi-specialty hospital known for cardiac surgery and radiation oncology.", photoUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600" } }),
    db.hospital.create({ data: { name: "Sahyadri Specialty Hospital", city: "Pune", state: "Maharashtra", beds: 280, accreditations: ["NABH", "NABL"], specialties: ["Orthopedics", "Gastroenterology", "Oncology"], commissionPct: 18, description: "Mid-size specialty hospital with competitive pricing and short waiting times.", photoUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=600" } }),
    db.hospital.create({ data: { name: "Harbor Fertility & Women's Care", city: "Mumbai", state: "Maharashtra", beds: 90, accreditations: ["NABH"], specialties: ["Fertility"], commissionPct: 20, description: "IVF and reproductive medicine centre with multilingual counsellors.", photoUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600" } }),
  ]);

  const coordinator = await db.user.create({ data: { email: "coordinator@curavia.test", name: "Neha Kapoor", role: "COORDINATOR", passwordHash: pw, phone: "+919810000001" } });
  await db.user.create({ data: { email: "hospital@curavia.test", name: "Dr. Rohan Mehra (Medanta desk)", role: "HOSPITAL", passwordHash: pw, hospitalId: medanta.id } });
  await db.user.create({ data: { email: "hospital2@curavia.test", name: "Priya Nair (Sahyadri desk)", role: "HOSPITAL", passwordHash: pw, hospitalId: sahyadri.id } });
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
  const r2 = await db.caseRequest.create({ data: { caseId: c1.id, hospitalId: sahyadri.id, sentAt: hours(-24 * 9), respondedAt: hours(-24 * 6) } });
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
  await db.caseRequest.create({ data: { caseId: c2.id, hospitalId: sahyadri.id, sentAt: hours(-50) } });
  await db.quote.create({ data: { requestId: r3.id, doctorName: "Dr. Rohan Mehra", opinion: "Candidate for microdiscectomy. Endoscopic approach recommended.", procedure: "Endoscopic microdiscectomy", costMinUsd: 3200, costMaxUsd: 3900, stayDays: 3, inclusions: "Surgery, 3 nights, physiotherapy", exclusions: "Complications" } });

  // Case 3: brand-new submission
  const c3 = await db.case.create({
    data: { patientId: patient2.id, patientName: "Dilfuza Karimova", patientAge: 39, country: "Uzbekistan", specialty: "Fertility", condition: "IVF consultation", description: "Two years of unsuccessful attempts. Looking for opinions on IVF options and costs.", urgency: "SOON", stage: "SUBMITTED" },
  });
  void c3; void harbor; void lotus;
  console.log("Seeded. Log in with *@curavia.test / curavia123");
}

main().finally(() => db.$disconnect());
