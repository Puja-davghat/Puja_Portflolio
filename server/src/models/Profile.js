const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, default: 'Puja Davghat' },
    title: { type: String, default: 'Full-Stack Developer' },
    headline: { type: String, default: 'Full-Stack Developer building practical digital experiences.' },
    typingTexts: [{ type: String }],
    summary: {
      type: String,
      default: 'I turn ideas into functional web applications through clean frontend interfaces, reliable backend systems and thoughtful user experiences.'
    },
    about: { type: String, default: '' },
    location: { type: String, default: 'Pune, Maharashtra, India' },
    email: { type: String, default: 'davghatpooja@gmail.com' },
    github: { type: String, default: 'https://github.com/Puja-davghat' },
    linkedin: { type: String, default: 'https://linkedin.com/in/puja-davghat' },
    resumeUrl: { type: String, default: '/resume.pdf' },
    photoUrl: { type: String, default: '' },
    availabilityText: { type: String, default: 'Open to internships and junior roles' },
    stats: {
      projectsCount: { type: Number, default: 6 },
      internshipsCount: { type: Number, default: 1 },
      incubationCenter: { type: String, default: 'Incubation Center Member' },
      diplomaScore: { type: String, default: '89.88%' }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);
