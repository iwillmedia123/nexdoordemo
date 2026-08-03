import React, { useState } from 'react';
import { CAREER_POSITIONS } from '../data/careers';
import { Briefcase, MapPin, CheckCircle2, ArrowRight, X } from 'lucide-react';
import confetti from 'canvas-confetti';

export const CareersPage: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [isApplied, setIsApplied] = useState(false);

  const activeJobData = CAREER_POSITIONS.find((j) => j.id === selectedJob);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({ particleCount: 80, spread: 60 });
    setIsApplied(true);
  };

  return (
    <div className="section-padding">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 48px auto' }}>
          <span className="badge-tag"><Briefcase size={14} /> JOIN OUR TEAM</span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#1C2677', marginTop: '8px' }}>
            Build the Future of Home Services
          </h1>
          <p style={{ color: '#64748B', fontSize: '1rem', marginTop: '8px' }}>
            We offer industry-leading salaries, performance bonuses, health insurance, and structured career growth.
          </p>
        </div>

        {/* Job Listings Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px' }}>
          {CAREER_POSITIONS.map((job) => (
            <div key={job.id} className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span className="badge-secondary">{job.type}</span>
                  <span style={{ fontSize: '0.8rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={14} /> {job.location}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1C2677', marginBottom: '8px' }}>
                  {job.title}
                </h3>

                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#29C3BE', marginBottom: '12px' }}>
                  {job.salary}
                </div>

                <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.5, marginBottom: '20px' }}>
                  {job.description}
                </p>

                <div style={{ marginBottom: '20px' }}>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: '#1C2677', textTransform: 'uppercase', marginBottom: '8px' }}>
                    Requirements:
                  </h4>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.825rem', color: '#334155' }}>
                    {job.requirements.map((req, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <CheckCircle2 size={14} style={{ color: '#10B981', flexShrink: 0 }} />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                onClick={() => { setSelectedJob(job.id); setIsApplied(false); }}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Apply for Position <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Application Modal */}
        {selectedJob && activeJobData && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(27, 34, 54, 0.6)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}>
            <div style={{ background: '#FFFFFF', borderRadius: '24px', padding: '36px', maxWidth: '500px', width: '100%', position: 'relative' }}>
              <button onClick={() => setSelectedJob(null)} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none' }}>
                <X size={24} style={{ color: '#64748B' }} />
              </button>

              {isApplied ? (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <CheckCircle2 size={48} style={{ color: '#10B981', margin: '0 auto 16px auto' }} />
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1C2677' }}>Application Received!</h3>
                  <p style={{ color: '#64748B', fontSize: '0.9rem', marginTop: '8px' }}>
                    Our HR team will reach out to you within 24 hours.
                  </p>
                  <button onClick={() => setSelectedJob(null)} className="btn-primary" style={{ marginTop: '20px' }}>
                    Close Window
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#1C2677', marginBottom: '4px' }}>
                    Apply for {activeJobData.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '20px' }}>
                    {activeJobData.department} • {activeJobData.location}
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                    <div>
                      <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Full Name *</label>
                      <input required type="text" value={applicantName} onChange={(e) => setApplicantName(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #E2E8F0' }} />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Phone Number *</label>
                      <input required type="tel" value={applicantPhone} onChange={(e) => setApplicantPhone(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #E2E8F0' }} />
                    </div>
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Submit Job Application
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
