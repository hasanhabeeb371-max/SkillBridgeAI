import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  CheckCircle2,
  FileText,
  GraduationCap,
  Lightbulb,
  RefreshCw,
  Sparkles,
  UploadCloud,
  User,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CircularProgress,
  DemoBanner,
  PageHeader,
  ProgressBar,
} from '../../components/common/UI';
import { useApp } from '../../context/AppContext';
import { mockAnalyzeResume } from '../../services/apiClient';
import { SAMPLE_RESUME } from '../../data/mockData';
import { formatFileSize } from '../../utils/helpers';

export const ResumeAnalysisPage: React.FC = () => {
  const { resume, setResume, addToast } = useApp();
  const inputRef = useRef<HTMLInputElement>(null);

  const [dragActive, setDragActive] = useState(false);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [uploadPct, setUploadPct] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [showUploadZone, setShowUploadZone] = useState(!resume);

  const acceptFile = (file: File) => {
    setError('');
    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.pdf') && !lower.endsWith('.docx')) {
      setError('Unsupported file format. Please upload a PDF or DOCX resume.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File size exceeds 10 MB limit.');
      return;
    }
    setPendingFile(file);
    setUploadPct(0);
    let pct = 0;
    const timer = setInterval(() => {
      pct += 25;
      setUploadPct(Math.min(100, pct));
      if (pct >= 100) clearInterval(timer);
    }, 90);
  };

  const handleAnalyze = async () => {
    if (!pendingFile) return;
    setAnalyzing(true);
    try {
      const result = await mockAnalyzeResume(pendingFile);
      setResume(result);
      setShowUploadZone(false);
      setPendingFile(null);
      setUploadPct(0);
      addToast({
        title: 'Resume analysis complete',
        description: `Extracted ${result.technicalSkills.length} technical skills (simulated).`,
        type: 'success',
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const loadSample = () => {
    setResume({ ...SAMPLE_RESUME, uploadedAt: 'Just now' });
    setShowUploadZone(false);
    setPendingFile(null);
    addToast({
      title: 'Sample resume loaded',
      description: 'Showing realistic parsed extraction preview.',
      type: 'info',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <PageHeader
        title="Resume Analysis"
        description="Upload your PDF or DOCX resume to extract skills, education, projects, and ATS suggestions."
        actions={
          resume && !showUploadZone ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowUploadZone(true)}
              iconLeft={<RefreshCw className="h-4 w-4" />}
            >
              Replace Resume
            </Button>
          ) : undefined
        }
      />

      <DemoBanner text="Simulated AI parsing preview: uploaded files stay in your browser and return realistic structured sample output until the Python AI microservice is connected." />

      {/* Upload Zone */}
      {(showUploadZone || !resume) && (
        <Card className="p-6 sm:p-8">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              const f = e.dataTransfer.files?.[0];
              if (f) acceptFile(f);
            }}
            className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors ${
              dragActive
                ? 'border-[#8B5CF6] bg-[#8B5CF6]/10'
                : 'border-border-strong bg-bg-primary/40 hover:border-[#8B5CF6]/60'
            }`}
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#8B5CF6]/15 text-[#A78BFA]">
              <UploadCloud className="h-7 w-7" />
            </div>
            <h2 className="text-base font-semibold text-text-primary">
              Drag and drop your resume here
            </h2>
            <p className="mt-1 text-xs text-text-secondary">
              Supported formats: <strong className="text-text-primary">PDF, DOCX</strong> · Max 10 MB
            </p>
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.docx"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) acceptFile(f);
              }}
            />
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Button variant="secondary" size="sm" onClick={() => inputRef.current?.click()}>
                Browse Files
              </Button>
              <Button variant="ghost" size="sm" onClick={loadSample}>
                Use Sample Resume
              </Button>
            </div>
          </div>

          {error && (
            <p className="mt-3 text-xs font-medium text-[#F87171]">{error}</p>
          )}

          {pendingFile && (
            <div className="mt-5 rounded-xl border border-border-subtle bg-bg-primary/60 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#06B6D4]/15 text-[#67E8F9]">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-text-primary">
                      {pendingFile.name}
                    </p>
                    <p className="text-xs text-text-muted">
                      {formatFileSize(pendingFile.size)} · Ready to analyze
                    </p>
                  </div>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  loading={analyzing}
                  disabled={uploadPct < 100}
                  onClick={handleAnalyze}
                  iconLeft={<Sparkles className="h-4 w-4" />}
                >
                  {analyzing ? 'Analyzing…' : 'Analyze Resume'}
                </Button>
              </div>
              <div className="mt-3">
                <div className="mb-1 flex justify-between text-[11px] text-text-muted">
                  <span>Upload progress</span>
                  <span>{uploadPct}%</span>
                </div>
                <ProgressBar value={uploadPct} heightClass="h-1.5" />
              </div>
            </div>
          )}

          {resume && (
            <div className="mt-4 flex justify-end">
              <Button variant="ghost" size="sm" onClick={() => setShowUploadZone(false)}>
                Cancel &amp; view current analysis
              </Button>
            </div>
          )}
        </Card>
      )}

      {/* Results View */}
      {resume && !showUploadZone && (
        <div className="space-y-6">
          {/* Summary Strip */}
          <div className="grid gap-4 lg:grid-cols-12">
            <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between lg:col-span-8">
              <div className="flex items-start gap-4 min-w-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#8B5CF6]/15 text-[#A78BFA]">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate text-base font-semibold text-text-primary">
                      {resume.fileName}
                    </h2>
                    <Badge variant="cyan">{resume.fileType}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-text-secondary">
                    {resume.fileSize} · Analyzed {resume.uploadedAt}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="success">
                      <CheckCircle2 className="h-3 w-3" />
                      {resume.technicalSkills.length} technical skills found
                    </Badge>
                    <Badge variant="purple">ATS Score: {resume.atsScore}/100</Badge>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="flex items-center justify-around p-5 lg:col-span-4">
              <CircularProgress
                value={resume.completeness}
                size={104}
                strokeWidth={9}
                color="#8B5CF6"
                sublabel="Complete"
              />
              <CircularProgress
                value={resume.atsScore}
                size={104}
                strokeWidth={9}
                color="#06B6D4"
                sublabel="ATS Score"
              />
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Personal Info + Education */}
            <div className="space-y-6 lg:col-span-5">
              <Card className="p-5">
                <div className="mb-3 flex items-center gap-2">
                  <User className="h-4 w-4 text-[#A78BFA]" />
                  <h3 className="text-sm font-semibold">Extracted Personal Info</h3>
                </div>
                <dl className="space-y-2.5 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-text-muted">Full Name</dt>
                    <dd className="font-medium text-text-primary">{resume.personalInfo.name}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-text-muted">Email</dt>
                    <dd className="font-medium text-text-primary">{resume.personalInfo.email}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-text-muted">Phone</dt>
                    <dd className="font-medium text-text-primary">{resume.personalInfo.phone}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-text-muted">Location</dt>
                    <dd className="font-medium text-text-primary">{resume.personalInfo.location}</dd>
                  </div>
                  <div className="pt-2 border-t border-border-subtle flex flex-wrap gap-2">
                    {resume.personalInfo.links.map((lnk) => (
                      <Badge key={lnk} variant="default">
                        {lnk}
                      </Badge>
                    ))}
                  </div>
                </dl>
              </Card>

              <Card className="p-5">
                <div className="mb-3 flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-[#06B6D4]" />
                  <h3 className="text-sm font-semibold">Education</h3>
                </div>
                {resume.education.map((edu) => (
                  <div key={edu.institution} className="rounded-xl border border-border-subtle bg-bg-primary/50 p-3.5">
                    <p className="text-sm font-semibold text-text-primary">{edu.institution}</p>
                    <p className="mt-0.5 text-xs text-text-secondary">{edu.degree}</p>
                    <div className="mt-2 flex items-center justify-between text-xs text-text-muted">
                      <span>{edu.year}</span>
                      <span className="font-medium text-[#4ADE80]">GPA: {edu.gpa}</span>
                    </div>
                  </div>
                ))}
              </Card>

              <Card className="p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-[#FBBF24]" />
                  <h3 className="text-sm font-semibold">Improvement Suggestions</h3>
                </div>
                <ul className="space-y-2.5">
                  {resume.suggestions.map((s) => (
                    <li
                      key={s}
                      className="flex items-start gap-2.5 rounded-xl bg-[#F59E0B]/[0.07] p-3 text-xs leading-relaxed text-text-secondary"
                    >
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* Skills, Projects & Experience */}
            <div className="space-y-6 lg:col-span-7">
              <Card className="p-5">
                <h3 className="text-sm font-semibold mb-3">Extracted Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {resume.technicalSkills.map((sk) => (
                    <Badge key={sk} variant="purple" className="px-3 py-1">
                      {sk}
                    </Badge>
                  ))}
                </div>
                <h3 className="text-sm font-semibold mt-5 mb-3">Soft Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {resume.softSkills.map((sk) => (
                    <Badge key={sk} variant="cyan" className="px-3 py-1">
                      {sk}
                    </Badge>
                  ))}
                </div>
              </Card>

              <Card className="p-5">
                <h3 className="text-sm font-semibold mb-3">Projects</h3>
                <div className="space-y-3">
                  {resume.projects.map((p) => (
                    <div
                      key={p.name}
                      className="rounded-xl border border-border-subtle bg-bg-primary/50 p-4"
                    >
                      <p className="text-sm font-semibold text-text-primary">{p.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary">{p.summary}</p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {p.techStack.map((t) => (
                          <Badge key={t}>{t}</Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-[#A78BFA]" />
                  <h3 className="text-sm font-semibold">Experience</h3>
                </div>
                <div className="space-y-3">
                  {resume.experience.map((exp) => (
                    <div
                      key={exp.role}
                      className="rounded-xl border border-border-subtle bg-bg-primary/50 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-text-primary">
                          {exp.role} · <span className="text-[#06B6D4]">{exp.company}</span>
                        </p>
                        <span className="text-xs text-text-muted">{exp.duration}</span>
                      </div>
                      <ul className="mt-2.5 space-y-1.5 text-xs text-text-secondary list-disc pl-4">
                        {exp.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};
