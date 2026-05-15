import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const STATES = [
  { name: "Andhra Pradesh", code: "AP", capital: "Amaravati", isUT: false, totalSeats: 175, lsSeats: 25 },
  { name: "Arunachal Pradesh", code: "AR", capital: "Itanagar", isUT: false, totalSeats: 60, lsSeats: 2 },
  { name: "Assam", code: "AS", capital: "Dispur", isUT: false, totalSeats: 126, lsSeats: 14 },
  { name: "Bihar", code: "BR", capital: "Patna", isUT: false, totalSeats: 243, lsSeats: 40 },
  { name: "Chhattisgarh", code: "CG", capital: "Raipur", isUT: false, totalSeats: 90, lsSeats: 11 },
  { name: "Goa", code: "GA", capital: "Panaji", isUT: false, totalSeats: 40, lsSeats: 2 },
  { name: "Gujarat", code: "GJ", capital: "Gandhinagar", isUT: false, totalSeats: 182, lsSeats: 26 },
  { name: "Haryana", code: "HR", capital: "Chandigarh", isUT: false, totalSeats: 90, lsSeats: 10 },
  { name: "Himachal Pradesh", code: "HP", capital: "Shimla", isUT: false, totalSeats: 68, lsSeats: 4 },
  { name: "Jharkhand", code: "JH", capital: "Ranchi", isUT: false, totalSeats: 81, lsSeats: 14 },
  { name: "Karnataka", code: "KA", capital: "Bengaluru", isUT: false, totalSeats: 224, lsSeats: 28 },
  { name: "Kerala", code: "KL", capital: "Thiruvananthapuram", isUT: false, totalSeats: 140, lsSeats: 20 },
  { name: "Madhya Pradesh", code: "MP", capital: "Bhopal", isUT: false, totalSeats: 230, lsSeats: 29 },
  { name: "Maharashtra", code: "MH", capital: "Mumbai", isUT: false, totalSeats: 288, lsSeats: 48 },
  { name: "Manipur", code: "MN", capital: "Imphal", isUT: false, totalSeats: 60, lsSeats: 2 },
  { name: "Meghalaya", code: "ML", capital: "Shillong", isUT: false, totalSeats: 60, lsSeats: 2 },
  { name: "Mizoram", code: "MZ", capital: "Aizawl", isUT: false, totalSeats: 40, lsSeats: 1 },
  { name: "Nagaland", code: "NL", capital: "Kohima", isUT: false, totalSeats: 60, lsSeats: 1 },
  { name: "Odisha", code: "OD", capital: "Bhubaneswar", isUT: false, totalSeats: 147, lsSeats: 21 },
  { name: "Punjab", code: "PB", capital: "Chandigarh", isUT: false, totalSeats: 117, lsSeats: 13 },
  { name: "Rajasthan", code: "RJ", capital: "Jaipur", isUT: false, totalSeats: 200, lsSeats: 25 },
  { name: "Sikkim", code: "SK", capital: "Gangtok", isUT: false, totalSeats: 32, lsSeats: 1 },
  { name: "Tamil Nadu", code: "TN", capital: "Chennai", isUT: false, totalSeats: 234, lsSeats: 39 },
  { name: "Telangana", code: "TS", capital: "Hyderabad", isUT: false, totalSeats: 119, lsSeats: 17 },
  { name: "Tripura", code: "TR", capital: "Agartala", isUT: false, totalSeats: 60, lsSeats: 2 },
  { name: "Uttar Pradesh", code: "UP", capital: "Lucknow", isUT: false, totalSeats: 403, lsSeats: 80 },
  { name: "Uttarakhand", code: "UK", capital: "Dehradun", isUT: false, totalSeats: 70, lsSeats: 5 },
  { name: "West Bengal", code: "WB", capital: "Kolkata", isUT: false, totalSeats: 294, lsSeats: 42 },
  { name: "Andaman and Nicobar Islands", code: "AN", capital: "Port Blair", isUT: true, totalSeats: 0, lsSeats: 1 },
  { name: "Chandigarh", code: "CH", capital: "Chandigarh", isUT: true, totalSeats: 0, lsSeats: 1 },
  { name: "Dadra and Nagar Haveli and Daman and Diu", code: "DD", capital: "Daman", isUT: true, totalSeats: 0, lsSeats: 2 },
  { name: "Delhi", code: "DL", capital: "New Delhi", isUT: true, totalSeats: 70, lsSeats: 7 },
  { name: "Jammu and Kashmir", code: "JK", capital: "Srinagar", isUT: true, totalSeats: 90, lsSeats: 5 },
  { name: "Ladakh", code: "LA", capital: "Leh", isUT: true, totalSeats: 0, lsSeats: 1 },
  { name: "Lakshadweep", code: "LD", capital: "Kavaratti", isUT: true, totalSeats: 0, lsSeats: 1 },
  { name: "Puducherry", code: "PY", capital: "Puducherry", isUT: true, totalSeats: 30, lsSeats: 1 },
];

const CONSTITUENCIES = [
  { stateCode: "MP", name: "Bhopal", number: 16, type: "LOK_SABHA", lat: 23.2599, lng: 77.4126 },
  { stateCode: "MP", name: "Indore", number: 17, type: "LOK_SABHA", lat: 22.7196, lng: 75.8577 },
  { stateCode: "MP", name: "Guna", number: 11, type: "LOK_SABHA", lat: 24.6487, lng: 77.3155 },
  { stateCode: "MP", name: "Chhindwara", number: 26, type: "LOK_SABHA", lat: 22.0570, lng: 78.9320 },
  { stateCode: "MP", name: "Indore-1", number: 164, type: "VIDHAN_SABHA", lat: 22.7250, lng: 75.8640 },
  { stateCode: "UP", name: "Varanasi", number: 73, type: "LOK_SABHA", lat: 25.3176, lng: 82.9739 },
  { stateCode: "UP", name: "Lucknow", number: 42, type: "LOK_SABHA", lat: 26.8467, lng: 80.9462 },
  { stateCode: "UP", name: "Rae Bareli", number: 53, type: "LOK_SABHA", lat: 26.2308, lng: 81.2385 },
  { stateCode: "UP", name: "Gorakhpur", number: 61, type: "LOK_SABHA", lat: 26.7606, lng: 83.3732 },
  { stateCode: "MH", name: "Mumbai North", number: 1, type: "LOK_SABHA", lat: 19.2183, lng: 72.9781 },
  { stateCode: "MH", name: "Nagpur", number: 26, type: "LOK_SABHA", lat: 21.1458, lng: 79.0882 },
  { stateCode: "DL", name: "New Delhi", number: 4, type: "LOK_SABHA", lat: 28.6139, lng: 77.2090 },
  { stateCode: "GJ", name: "Gandhinagar", number: 13, type: "LOK_SABHA", lat: 23.2156, lng: 72.6369 },
  { stateCode: "KA", name: "Mysuru", number: 26, type: "LOK_SABHA", lat: 12.2958, lng: 76.6394 },
  { stateCode: "KA", name: "Bengaluru North", number: 23, type: "LOK_SABHA", lat: 13.0827, lng: 77.5877 },
  { stateCode: "WB", name: "Kolkata South", number: 17, type: "LOK_SABHA", lat: 22.5200, lng: 88.3400 },
  { stateCode: "TN", name: "Chennai North", number: 4, type: "LOK_SABHA", lat: 13.1067, lng: 80.2840 },
  { stateCode: "TN", name: "Chennai South", number: 6, type: "LOK_SABHA", lat: 12.9700, lng: 80.2200 },
];

const POLITICIANS = [
  { name: "Narendra Modi", slug: "narendra-modi", role: "PRIME_MINISTER", party: "BJP", stateCode: "GJ", constituencyName: "Gandhinagar", constituencyType: "LOK_SABHA", bio: "14th Prime Minister of India." },
  { name: "Amit Shah", slug: "amit-shah", role: "CENTRAL_MINISTER", party: "BJP", stateCode: "GJ", constituencyName: "Gandhinagar", constituencyType: "LOK_SABHA", bio: "Home Minister of India." },
  { name: "Rahul Gandhi", slug: "rahul-gandhi", role: "LEADER_OF_OPPOSITION", party: "INC", stateCode: "UP", constituencyName: "Rae Bareli", constituencyType: "LOK_SABHA", bio: "Leader of Opposition in Lok Sabha." },
  { name: "Mohan Yadav", slug: "mohan-yadav", role: "CHIEF_MINISTER", party: "BJP", stateCode: "MP", constituencyName: "Indore-1", constituencyType: "VIDHAN_SABHA", bio: "Chief Minister of Madhya Pradesh." },
  { name: "Jyotiraditya Scindia", slug: "jyotiraditya-scindia", role: "CENTRAL_MINISTER", party: "BJP", stateCode: "MP", constituencyName: "Guna", constituencyType: "LOK_SABHA", bio: "Civil Aviation Minister of India." },
  { name: "Kamal Nath", slug: "kamal-nath", role: "LEADER_OF_OPPOSITION", party: "INC", stateCode: "MP", constituencyName: "Chhindwara", constituencyType: "LOK_SABHA", bio: "Former Chief Minister of MP." },
  { name: "Yogi Adityanath", slug: "yogi-adityanath", role: "CHIEF_MINISTER", party: "BJP", stateCode: "UP", constituencyName: "Gorakhpur", constituencyType: "LOK_SABHA", bio: "Chief Minister of Uttar Pradesh." },
  { name: "Akhilesh Yadav", slug: "akhilesh-yadav", role: "MP_LOK_SABHA", party: "SP", stateCode: "UP", constituencyName: "Lucknow", constituencyType: "LOK_SABHA", bio: "President of Samajwadi Party." },
  { name: "Devendra Fadnavis", slug: "devendra-fadnavis", role: "CHIEF_MINISTER", party: "BJP", stateCode: "MH", constituencyName: "Nagpur", constituencyType: "LOK_SABHA", bio: "Chief Minister of Maharashtra." },
  { name: "Arvind Kejriwal", slug: "arvind-kejriwal", role: "MLA", party: "AAP", stateCode: "DL", constituencyName: "New Delhi", constituencyType: "LOK_SABHA", bio: "National Convenor of AAP." },
  { name: "Mamata Banerjee", slug: "mamata-banerjee", role: "CHIEF_MINISTER", party: "TMC", stateCode: "WB", constituencyName: "Kolkata South", constituencyType: "LOK_SABHA", bio: "Chief Minister of West Bengal." },
  { name: "MK Stalin", slug: "mk-stalin", role: "CHIEF_MINISTER", party: "DMK", stateCode: "TN", constituencyName: "Chennai North", constituencyType: "LOK_SABHA", bio: "Chief Minister of Tamil Nadu." },
  { name: "Siddaramaiah", slug: "siddaramaiah", role: "CHIEF_MINISTER", party: "INC", stateCode: "KA", constituencyName: "Mysuru", constituencyType: "LOK_SABHA", bio: "Chief Minister of Karnataka." },
];

async function main() {
  console.log("Seeding CivicPulse India...\n");

  console.log("Seeding states...");
  const stateMap: Record<string, string> = {};
  for (const s of STATES) {
    const state = await prisma.state.upsert({
      where: { code: s.code },
      update: {},
      create: s,
    });
    stateMap[s.code] = state.id;
    process.stdout.write(".");
  }
  console.log(`\n${STATES.length} states done.\n`);

  console.log("Seeding constituencies...");
  const constituencyMap: Record<string, string> = {};
  for (const c of CONSTITUENCIES) {
    const stateId = stateMap[c.stateCode];
    const con = await prisma.constituency.upsert({
      where: { number_type_stateId: { number: c.number, type: c.type as any, stateId } },
      update: {},
      create: { name: c.name, number: c.number, type: c.type as any, stateId, latitude: c.lat, longitude: c.lng },
    });
    constituencyMap[`${c.stateCode}_${c.name}`] = con.id;
    process.stdout.write(".");
  }
  console.log(`\n${CONSTITUENCIES.length} constituencies done.\n`);

  console.log("Seeding politicians...");
  for (const p of POLITICIANS) {
    const stateId = stateMap[p.stateCode] ?? null;
    const constituencyId = constituencyMap[`${p.stateCode}_${p.constituencyName}`] ?? null;
    await prisma.politician.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        name: p.name,
        slug: p.slug,
        role: p.role as any,
        party: p.party as any,
        status: "ACTIVE",
        stateId,
        constituencyId,
        bio: p.bio,
        approvalScore: Math.round((55 + Math.random() * 30) * 10) / 10,
        totalRatings: Math.floor(Math.random() * 5000) + 100,
        scoreEducation: Math.round((50 + Math.random() * 40) * 10) / 10,
        scoreCleanliness: Math.round((50 + Math.random() * 40) * 10) / 10,
        scoreLawOrder: Math.round((50 + Math.random() * 40) * 10) / 10,
        scoreInfrastructure: Math.round((50 + Math.random() * 40) * 10) / 10,
        scorePublicAffairs: Math.round((50 + Math.random() * 40) * 10) / 10,
      },
    });
    process.stdout.write(".");
  }
  console.log(`\n${POLITICIANS.length} politicians done.\n`);
  console.log("Seed complete!");
}

main()
  .catch((e) => { console.error("Seed failed:", e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
