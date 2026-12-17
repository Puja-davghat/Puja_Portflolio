require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const bcrypt = require('bcryptjs');
const { connectDB, disconnectDB } = require('../config/db');
const Admin = require('../models/Admin');
const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Education = require('../models/Education');
const Certificate = require('../models/Certificate');
const Publication = require('../models/Publication');
const {
  profileData,
  projectsData,
  skillsData,
  experienceData,
  educationData,
  certificatesData,
  publicationsData
} = require('./seedData');

const populateData = async () => {
  // 1. Seed Admin User
  const adminEmail = (process.env.ADMIN_EMAIL || 'davghatpooja@gmail.com').toLowerCase().trim();
  const adminPassword = process.env.ADMIN_PASSWORD || 'PujaPortfolio@2026!';
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(adminPassword, salt);

  await Admin.findOneAndUpdate(
    { email: adminEmail },
    { email: adminEmail, passwordHash },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  console.log(`👤 Admin user seeded: ${adminEmail}`);

  // 2. Seed Profile
  await Profile.deleteMany({});
  await Profile.create(profileData);
  console.log('📄 Profile document seeded');

  // 3. Seed Projects
  const currentSlugs = projectsData.map((p) => p.slug);
  await Project.deleteMany({ slug: { $nin: currentSlugs } });
  for (const project of projectsData) {
    await Project.findOneAndUpdate(
      { slug: project.slug },
      project,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }
  console.log(`🚀 ${projectsData.length} projects seeded / updated`);

  // 4. Seed Skills
  await Skill.deleteMany({});
  await Skill.insertMany(skillsData);
  console.log(`⚡ ${skillsData.length} skills seeded`);

  // 5. Seed Experience
  await Experience.deleteMany({});
  await Experience.insertMany(experienceData);
  console.log(`💼 ${experienceData.length} experience entries seeded`);

  // 6. Seed Education
  await Education.deleteMany({});
  await Education.insertMany(educationData);
  console.log(`🎓 ${educationData.length} education entries seeded`);

  // 7. Seed Certificates
  await Certificate.deleteMany({});
  await Certificate.insertMany(certificatesData);
  console.log(`📜 ${certificatesData.length} certificates seeded`);

  // 8. Seed Publications
  await Publication.deleteMany({});
  await Publication.insertMany(publicationsData);
  console.log(`📚 ${publicationsData.length} publications seeded`);
};

const seedDatabase = async () => {
  console.log('🌱 Starting database seeding process...');
  try {
    await connectDB();
    await populateData();
    console.log('✅ Seeding completed successfully!');
  } catch (error) {
    console.error('❌ Seeding failed with error:', error);
    process.exitCode = 1;
  } finally {
    await disconnectDB();
    console.log('🔌 Database connection closed.');
  }
};

if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase, populateData };
