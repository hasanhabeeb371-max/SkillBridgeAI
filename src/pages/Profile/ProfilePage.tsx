import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Briefcase,
  FileText,
  GraduationCap,
  MapPin,
  Plus,
  Save,
  Trash2,
} from 'lucide-react';
import { Badge, Button, Card, PageHeader, ProgressBar } from '../../components/common/UI';
import { useApp } from '../../context/AppContext';

export const ProfilePage: React.FC = () => {
  const {
    user,
    updateUser,
    skills,
    upsertSkill,
    removeSkill,
    targetCareer,
    resume,
    addToast,
  } = useApp();

  const [fullName, setFullName] = useState(user.fullName);
  const [phone, setPhone] = useState(user.phone);
  const [location, setLocation] = useState(user.location);
  const [college, setCollege] = useState(user.college);
  const [degree, setDegree] = useState(user.degree);
  const [course, setCourse] = useState(user.course);
  const [graduationYear, setGraduationYear] = useState(user.graduationYear);
  const [cgpa, setCgpa] = useState(user.cgpa);
  const [bio, setBio] = useState(user.bio);

  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('Backend');
  const [newSkillLevel, setNewSkillLevel] = useState(65);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ fullName, phone, location, college, degree, course, graduationYear, cgpa, bio });
    addToast({
      title: 'Profile updated',
      description: 'Your student profile details have been saved locally.',
      type: 'success',
    });
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    upsertSkill(newSkillName.trim(), newSkillCategory, newSkillLevel);
    addToast({
      title: 'Skill saved',
      description: `${newSkillName.trim()} set to ${newSkillLevel}% proficiency.`,
      type: 'success',
    });
    setNewSkillName('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <PageHeader
        title="Student Profile"
        description="Manage your academic details, technical skills, career target, and resume."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Identity Card + Resume */}
        <div className="space-y-6 lg:col-span-4">
          <Card className="p-6 text-center">
            <div
              className={`mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl font-bold text-white shadow-glow ${user.avatarAccent}`}
            >
              {user.avatarInitials}
            </div>
            <h2 className="mt-4 text-lg font-bold text-text-primary">{user.fullName}</h2>
            <p className="text-xs text-text-secondary">{user.email}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <Badge variant="purple">{user.experienceLevel}</Badge>
              <Badge variant="cyan">Class of {user.graduationYear}</Badge>
            </div>

            <div className="mt-5 space-y-2 border-t border-border-subtle pt-4 text-left text-xs text-text-secondary">
              <p className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                <span>{user.college}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#06B6D4]" />
                <span>{user.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 shrink-0 text-[#4ADE80]" />
                <span>Target: {targetCareer.title}</span>
              </p>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-text-primary">Resume Management</h3>
              <FileText className="h-4 w-4 text-[#06B6D4]" />
            </div>
            {resume ? (
              <div className="rounded-xl border border-border-subtle bg-bg-primary/50 p-3.5 text-xs">
                <p className="font-semibold text-text-primary truncate">{resume.fileName}</p>
                <p className="mt-1 text-text-muted">
                  {resume.fileSize} · {resume.completeness}% complete
                </p>
                <ProgressBar value={resume.completeness} className="mt-2.5" heightClass="h-1.5" />
              </div>
            ) : (
              <p className="text-xs text-text-muted">No resume uploaded yet.</p>
            )}
            <Link to="/resume-analysis" className="mt-4 block">
              <Button variant="secondary" size="sm" className="w-full">
                {resume ? 'Manage / Replace Resume' : 'Upload Resume'}
              </Button>
            </Link>
          </Card>
        </div>

        {/* Right Column: Editable Form + Skills */}
        <div className="space-y-6 lg:col-span-8">
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-text-primary mb-4">
              Personal &amp; Education Details
            </h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    Full Name
                  </label>
                  <input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    Phone
                  </label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    Location
                  </label>
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    College / University
                  </label>
                  <input
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    Degree
                  </label>
                  <input
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    Course / Major
                  </label>
                  <input
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    Graduation Year
                  </label>
                  <input
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(e.target.value)}
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    CGPA
                  </label>
                  <input
                    value={cgpa}
                    onChange={(e) => setCgpa(e.target.value)}
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">Bio</label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full rounded-xl border border-border-subtle bg-bg-primary p-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                />
              </div>
              <div className="flex justify-end">
                <Button type="submit" variant="primary" size="sm" iconLeft={<Save className="h-4 w-4" />}>
                  Save Profile
                </Button>
              </div>
            </form>
          </Card>

          <Card className="p-6">
            <h3 className="text-sm font-semibold text-text-primary mb-1">Technical Skills</h3>
            <p className="text-xs text-text-muted mb-4">
              Updating skills recalculates your Skill Gap Analysis and Dashboard readiness score immediately.
            </p>

            <form onSubmit={handleAddSkill} className="mb-5 grid gap-3 sm:grid-cols-12 sm:items-end">
              <div className="sm:col-span-5">
                <label className="mb-1 block text-[11px] font-medium text-text-secondary">
                  Add or update skill
                </label>
                <input
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  placeholder="e.g. Kubernetes, Spring Boot"
                  className="h-9 w-full rounded-xl border border-border-subtle bg-bg-primary px-3 text-xs focus:border-[#8B5CF6] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="mb-1 block text-[11px] font-medium text-text-secondary">
                  Category
                </label>
                <select
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value)}
                  className="h-9 w-full rounded-xl border border-border-subtle bg-bg-primary px-2.5 text-xs focus:border-[#8B5CF6] focus:outline-none"
                >
                  <option>Languages</option>
                  <option>Frontend</option>
                  <option>Backend</option>
                  <option>Databases</option>
                  <option>Core CS</option>
                  <option>DevOps</option>
                  <option>AI/ML</option>
                  <option>Cloud</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] font-medium text-text-secondary">
                  Level: {newSkillLevel}%
                </label>
                <input
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={newSkillLevel}
                  onChange={(e) => setNewSkillLevel(Number(e.target.value))}
                  className="w-full accent-[#8B5CF6]"
                />
              </div>
              <div className="sm:col-span-2">
                <Button
                  type="submit"
                  variant="secondary"
                  size="sm"
                  className="w-full"
                  iconLeft={<Plus className="h-3.5 w-3.5" />}
                >
                  Add
                </Button>
              </div>
            </form>

            <div className="grid gap-3 sm:grid-cols-2">
              {skills.map((s) => (
                <div
                  key={s.id}
                  className="rounded-xl border border-border-subtle bg-bg-primary/50 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-text-primary">{s.name}</p>
                      <p className="text-[11px] text-text-muted">{s.category}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold tabular-nums text-[#06B6D4]">
                        {s.proficiency}%
                      </span>
                      <button
                        onClick={() => removeSkill(s.id)}
                        aria-label={`Remove ${s.name}`}
                        className="rounded-md p-1 text-text-muted hover:bg-[#EF4444]/15 hover:text-[#F87171]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <ProgressBar value={s.proficiency} className="mt-2" heightClass="h-1.5" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
};
