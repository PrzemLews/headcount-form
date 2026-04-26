import { useEffect, useRef, useState } from 'react';
import './HeadcountForm.css';
import FieldTooltip from './FieldTooltip';

const BellIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const CommentIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const AlertIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

type IssuesBadgeProps = { count: number; variant?: 'orange' | 'danger' };
const IssuesBadge = ({ count, variant = 'orange' }: IssuesBadgeProps) => (
  <span className={`issues-badge${variant === 'danger' ? ' danger' : ''}`}>
    <AlertIcon />
    {count} {count === 1 ? 'issue' : 'issues'} found
  </span>
);

type CommentPanelProps = {
  open: boolean;
  index: number;
  total: number;
  highlight: React.ReactNode;
  highlightVariant?: 'warning' | 'critical';
  authorTime: string;
  body: string;
  onPrev?: () => void;
  onNext?: () => void;
};
const CommentPanel = ({ open, index, total, highlight, highlightVariant = 'warning', authorTime, body, onPrev, onNext }: CommentPanelProps) => {
  const [reportOpen, setReportOpen] = useState(false);
  const [reportText, setReportText] = useState('');
  const reportRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (reportOpen) reportRef.current?.focus();
  }, [reportOpen]);

  useEffect(() => {
    if (!open) {
      setReportOpen(false);
      setReportText('');
    }
  }, [open]);

  return (
    <div className={`comment-panel${open ? ' open' : ''}`}>
      <div className="comment-panel-header">
        <span className="comment-panel-title">Comments</span>
        <div className="comment-panel-nav-row">
          <button className="comment-nav-btn" onClick={onPrev} disabled={index === 0}>‹</button>
          <span className="comment-panel-header-text">{index + 1} of {total}</span>
          <button className="comment-nav-btn" onClick={onNext} disabled={index >= total - 1}>›</button>
        </div>
      </div>
      <div className="comment-panel-body">
        <div className={`comment-highlight-bar${highlightVariant === 'critical' ? ' critical' : ''}`}>
          <div className="comment-highlight-icon">{highlightVariant === 'critical' ? '✕' : '⚠'}</div>
          <span className="comment-highlight-text">{highlight}</span>
        </div>
        <div className="comment-author">
          <div className="comment-avatar">AI</div>
          <div>
            <div className="comment-author-name">AI Assistant</div>
            <div className="comment-author-time">{authorTime}</div>
          </div>
        </div>
        <div className="comment-body-text">{body}</div>
        <div className="comment-footer-links">
          <button className="comment-link-reply">Reply</button>
          <button
            className={`comment-link-report${reportOpen ? ' is-active' : ''}`}
            onClick={() => setReportOpen(true)}
          >
            Report this suggestion as misleading
          </button>
        </div>
        {reportOpen && (
          <div className="comment-report-form">
            <textarea
              ref={reportRef}
              className="comment-report-textarea"
              placeholder="Tell us why this suggestion is misleading…"
              value={reportText}
              onChange={(e) => setReportText(e.target.value)}
            />
            <div className="comment-report-actions">
              <button className="btn-cancel" onClick={() => { setReportOpen(false); setReportText(''); }}>Cancel</button>
              <button className="btn-send-report">Send the Report</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

type CommentBtnProps = {
  badge?: { value: number; color: 'red' | 'orange' };
  active: boolean;
  onClick: (e: React.MouseEvent) => void;
};
const CommentButton = ({ badge, active, onClick }: CommentBtnProps) => (
  <button
    className={`comment-btn${active ? ' active' : ''}`}
    aria-label="View comments"
    aria-expanded={active}
    onClick={onClick}
  >
    <CommentIcon />
    {badge && (
      <span className={`comment-btn-badge${badge.color === 'orange' ? ' orange' : ''}`}>{badge.value}</span>
    )}
  </button>
);

type Props = { onNavigate: (page: string) => void };

type CommentEntry = { highlight: React.ReactNode; authorTime: string; body: string };

const BIZ_COMMENTS: CommentEntry[] = [
  {
    highlight: <><strong>Non-critical issue:</strong> resolve to raise your quality score <strong>by 10%</strong>.</>,
    authorTime: '5 minutes ago',
    body: 'The Business Justification should include consequence of inaction. In other words — what happens if you don\'t hire? Please add this information in the field.',
  },
  {
    highlight: <><strong>Non-critical issue:</strong> resolve to raise your quality score <strong>by 8%</strong>.</>,
    authorTime: '8 minutes ago',
    body: 'The justification does not mention an expected timeline for hiring. Reviewers need to know whether this is an immediate need or a planned future hire.',
  },
];

const JOB_DESC_COMMENTS: CommentEntry[] = [
  {
    highlight: <><strong>Non-critical issue:</strong> resolve to raise your quality score <strong>by 10%</strong>.</>,
    authorTime: '3 minutes ago',
    body: 'The Job Description is missing measurable success criteria for the role. Add 2–3 outcomes the hire should achieve in their first 6 months so reviewers can evaluate impact.',
  },
  {
    highlight: <><strong>Non-critical issue:</strong> resolve to raise your quality score <strong>by 10%</strong>.</>,
    authorTime: '6 minutes ago',
    body: 'There is no mention of the reporting structure or team size. Candidates and reviewers need to understand where this role sits within the organisation.',
  },
];

type Issue = { pct: string; label: string };
type QualityScoreModalProps = {
  open: boolean;
  onClose: () => void;
  score: number;
  ringColor: string;
  message: React.ReactNode;
  instructions: React.ReactNode;
  issues: Issue[];
  showDivider?: boolean;
};
const QualityScoreModal = ({ open, onClose, score, ringColor, message, instructions, issues, showDivider = true }: QualityScoreModalProps) => {
  if (!open) return null;
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - score / 100);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" aria-label="Close" onClick={onClose}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <h2 className="modal-title">Quality Score Summary</h2>
        <div className="modal-score-row">
          <div className="score-ring">
            <svg width="72" height="72" viewBox="0 0 72 72">
              <circle cx="36" cy="36" r={radius} stroke="var(--color-gray-3)" strokeWidth="7" fill="none" />
              <circle
                cx="36" cy="36" r={radius}
                stroke={ringColor} strokeWidth="7" fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                transform="rotate(-90 36 36)"
              />
            </svg>
            <div className="score-ring-text">{score}%</div>
          </div>
          <div className="modal-score-text">{message}</div>
        </div>
        {showDivider && <div className="modal-divider" />}
        {instructions && <p className="modal-instructions">{instructions}</p>}
        <div className="modal-issue-list">
          {issues.map((it, i) => (
            <button key={i} className="modal-issue">
              <span className="modal-issue-pct">{it.pct}</span>
              <span>{it.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function HeadcountForm({ onNavigate }: Props) {
  const [activeField, setActiveField] = useState<string | null>(null);
  const [openPanel, setOpenPanel] = useState<null | 'biz' | 'jobReq' | 'jobDesc'>(null);
  const [bizIndex, setBizIndex] = useState(0);
  const [jobDescIndex, setJobDescIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState<null | 'summary' | 'submit'>(null);
  const [toastOpen, setToastOpen] = useState(true);

  // Click-outside to close any panel
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.comment-panel-anchor')) setOpenPanel(null);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const fieldClass = (id: string, base: string) =>
    `${base}${activeField === id ? ' active-field' : ''}`;

  const togglePanel = (id: 'biz' | 'jobReq' | 'jobDesc') => (e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenPanel((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {toastOpen && (
        <div className="info-toast" role="status">
          <div className="info-toast-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          </div>
          <div className="info-toast-text">
            AI Assistant generated <strong>3 suggestions</strong> for Business Justification content.
          </div>
          <button className="info-toast-close" aria-label="Dismiss" onClick={() => setToastOpen(false)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      )}

      <nav className="navbar sticky">
        <a className="navbar-logo" href="#">
          <div className="navbar-logo-mark">N</div>
          <span className="navbar-logo-name">NDApp</span>
        </a>
        <div className="navbar-nav">
          <a href="#">Dashboard</a>
          <a href="#">Employees</a>
          <a href="#" className="active">Headcount Requests</a>
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('approvals'); }}>Approvals</a>
          <a href="#">Reports</a>
        </div>
        <div className="navbar-actions">
          <button className="bell-btn" aria-label="Notifications">
            <BellIcon />
            <div className="bell-dot" />
          </button>
          <div className="avatar">PL</div>
        </div>
      </nav>

      <div className="page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="#">Employees</a>
          <span className="sep">›</span>
          <a href="#">Requested Headcount</a>
          <span className="sep">›</span>
          <span className="current">Headcount Request Form</span>
        </nav>

        <div className="stepper">
          <div className="step">
            <div className="step-num active">1</div>
            <span className="step-label active">Request Form</span>
          </div>
          <div className="step-connector" />
          <div className="step">
            <div className="step-num inactive">2</div>
            <span className="step-label inactive">Review</span>
          </div>
          <div className="step-connector" />
          <div className="step">
            <div className="step-num inactive">3</div>
            <span className="step-label inactive">HR Approval</span>
          </div>
        </div>

        <div className="page-header">
          <h1 className="page-title">New Headcount Request</h1>
          <p className="page-subtitle">Fill out all of the fields</p>
        </div>

        {/* Position Name */}
        <div className="form-section">
          <div className="field-header">
            <div className="field-header-left">
              <span className="field-label">Position Name</span>
              <FieldTooltip text="The job title for the role you are requesting to hire." />
            </div>
            <div className="field-header-right">
              <CommentButton active={false} onClick={() => {}} />
            </div>
          </div>
          <input
            className={fieldClass('position', 'form-input')}
            type="text"
            defaultValue="UX Designer"
            placeholder="Enter a detailed description of the vendor's scope of work, including deliverables, timelines, and any known constraints…"
            onFocus={() => setActiveField('position')}
            onBlur={() => setActiveField(null)}
          />
        </div>

        {/* Business Justification */}
        <div className="form-section">
          <div className="field-header">
            <div className="field-header-left">
              <span className="field-label">Business Justification</span>
              <FieldTooltip text="Explain why this hire is necessary and what business problem it solves." />
            </div>
            <div className="field-header-right">
              <IssuesBadge count={2} variant="orange" />
              <div className="comment-panel-anchor">
                <CommentButton
                  badge={{ value: 2, color: 'orange' }}
                  active={openPanel === 'biz'}
                  onClick={togglePanel('biz')}
                />
                <CommentPanel
                  open={openPanel === 'biz'}
                  index={bizIndex}
                  total={BIZ_COMMENTS.length}
                  highlight={BIZ_COMMENTS[bizIndex].highlight}
                  authorTime={BIZ_COMMENTS[bizIndex].authorTime}
                  body={BIZ_COMMENTS[bizIndex].body}
                  onPrev={() => setBizIndex(i => Math.max(0, i - 1))}
                  onNext={() => setBizIndex(i => Math.min(BIZ_COMMENTS.length - 1, i + 1))}
                />
              </div>
            </div>
          </div>
          <textarea
            className={fieldClass('biz', 'form-textarea')}
            onFocus={() => setActiveField('biz')}
            onBlur={() => setActiveField(null)}
            defaultValue="We are requesting a UX Designer to address increasing user friction across our core product, which is contributing to lower conversion rates and higher support volume. Currently, design responsibilities are fragmented across product managers and engineers, leading to inconsistent user experiences and slower iteration cycles. A dedicated UX Designer will streamline user journeys, improve usability, and enable faster, data-driven design decisions. Based on recent funnel analysis, we estimate that improving key flows could increase conversion by 10–15%, directly impacting revenue growth. Additionally, clearer interfaces are expected to reduce customer support tickets, lowering operational costs."
          />
        </div>

        {/* Job Requirements */}
        <div className="form-section">
          <div className="field-header">
            <div className="field-header-left">
              <span className="field-label">Job Requirements</span>
              <FieldTooltip text="List the qualifications, skills, and experience required for this role." />
            </div>
            <div className="field-header-right">
              <IssuesBadge count={1} variant="danger" />
              <div className="comment-panel-anchor">
                <CommentButton
                  badge={{ value: 1, color: 'red' }}
                  active={openPanel === 'jobReq'}
                  onClick={togglePanel('jobReq')}
                />
                <CommentPanel
                  open={openPanel === 'jobReq'}
                  index={0}
                  total={1}
                  highlight={<><strong>Critical issue:</strong> must be resolved before submission. Currently lowers your quality score <strong>by 25%</strong>.</>}
                  highlightVariant="critical"
                  authorTime="1 minute ago"
                  body="The Job Requirements field does not specify the minimum years of experience required. Please add a clear seniority level and experience range to help candidates self-qualify."
                />
              </div>
            </div>
          </div>
          <div className="form-readonly form-readonly--lines">
            <span className="issue-span">
              Experience in UX, product design, or a related field
              <span className="issue-tooltip">⚠ Contains issues · Click to review</span>
            </span><br />
            Strong portfolio demonstrating problem-solving and user-centered design<br />
            Experience with wireframing, prototyping, and design tools (e.g., Figma)<br />
            Ability to use data and research to inform design decisions<br />
            Strong collaboration and communication skills<br />
            Experience working in cross-functional product teams
          </div>
        </div>

        {/* Job Description */}
        <div className="form-section">
          <div className="field-header">
            <div className="field-header-left">
              <span className="field-label">Job Description</span>
              <FieldTooltip text="Describe the key responsibilities and day-to-day work for this role." />
            </div>
            <div className="field-header-right">
              <IssuesBadge count={2} variant="orange" />
              <div className="comment-panel-anchor">
                <CommentButton
                  badge={{ value: 2, color: 'orange' }}
                  active={openPanel === 'jobDesc'}
                  onClick={togglePanel('jobDesc')}
                />
                <CommentPanel
                  open={openPanel === 'jobDesc'}
                  index={jobDescIndex}
                  total={JOB_DESC_COMMENTS.length}
                  highlight={JOB_DESC_COMMENTS[jobDescIndex].highlight}
                  authorTime={JOB_DESC_COMMENTS[jobDescIndex].authorTime}
                  body={JOB_DESC_COMMENTS[jobDescIndex].body}
                  onPrev={() => setJobDescIndex(i => Math.max(0, i - 1))}
                  onNext={() => setJobDescIndex(i => Math.min(JOB_DESC_COMMENTS.length - 1, i + 1))}
                />
              </div>
            </div>
          </div>
          <div className="form-readonly form-readonly--bullets">
            <div className="readonly-section-title">Key Responsibilities</div>
            <ul className="readonly-list">
              <li>Lead end-to-end design of product features from ideation to delivery</li>
              <li>Conduct user research, usability testing, and synthesise findings into actionable insights</li>
              <li>Create wireframes, user flows, and high-fidelity prototypes</li>
              <li>Partner with product managers and engineers to ship cohesive experiences</li>
              <li>Maintain and evolve our design system across platforms</li>
            </ul>
            <div className="readonly-section-title">What You'll Work On</div>
            <ul className="readonly-list">
              <li>Core onboarding and activation flows</li>
              <li>Dashboard and data visualisation interfaces</li>
              <li>Mobile-responsive components for our SaaS platform</li>
              <li>Cross-functional design reviews and critiques</li>
            </ul>
          </div>
        </div>
      </div>

      <footer className="sticky-footer">
        <button className="btn-send" onClick={() => setModalOpen('submit')}>Send for Review</button>
        <button className="quality-score" onClick={() => setModalOpen('summary')}>
          <strong>Quality Score:</strong> <span className="score-value">35%</span>
        </button>
      </footer>

      <QualityScoreModal
        open={modalOpen === 'summary'}
        onClose={() => setModalOpen(null)}
        score={80}
        ringColor="var(--color-secondary)"
        message={<>Your current score (<strong>80%</strong>) is within the acceptable range (<strong>75-100%</strong>).</>}
        instructions="You can raise this score by resolving the issues found by the AI Assistant:"
        showDivider={false}
        issues={[
          { pct: '+10%', label: '1 non-critical issue in Business Justification' },
          { pct: '+10%', label: '1 non-critical issue in Job Description' },
        ]}
      />
      <QualityScoreModal
        open={modalOpen === 'submit'}
        onClose={() => setModalOpen(null)}
        score={40}
        ringColor="var(--color-danger)"
        message={<>Your score (<strong>40%</strong>) is below the <strong>75%</strong> minimum required to submit. Resolve the following issues to continue:</>}
        instructions=""
        showDivider={false}
        issues={[
          { pct: '+25%', label: 'Critical issue in Business Justification' },
          { pct: '+25%', label: 'Critical issue in Job Requirements' },
          { pct: '+10%', label: '1 non-critical issue in Job Description' },
        ]}
      />
    </>
  );
}
