import { useEffect, useRef, useState } from 'react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import { REAL_PROJECTS, type RealProjectCase } from '../data/projects';

interface ProjectModalProps {
  project: RealProjectCase | null;
  onSelectProject: (project: RealProjectCase) => void;
  onClose: () => void;
}

export function ProjectModal({ project, onSelectProject, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [visibleSteps, setVisibleSteps] = useState(1);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      setVisibleSteps(1);
      if (!dialog.open) {
        dialog.showModal();
      }
      dialog.scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };

    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [onClose]);

  const totalSteps = project?.simulation.length ?? 0;
  const hasMoreSteps = visibleSteps < totalSteps;

  const currentIdx = project ? REAL_PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const nextProject =
    currentIdx >= 0 ? REAL_PROJECTS[(currentIdx + 1) % REAL_PROJECTS.length] : null;

  return (
    <dialog
      ref={dialogRef}
      className="clau-dialog"
      aria-labelledby="modal-project-title"
    >
      {project && (
        <div>
          {/* Band 1: Night Navy (#0b0f1a) Project Opening + Meta Block */}
          <div className="case-band-night">
            <div className="clau-container" style={{ paddingInline: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <span style={{ fontSize: '20px', opacity: 0.8 }}>{project.sectorLabel}</span>
                <button
                  type="button"
                  className="clau-link"
                  style={{ fontSize: '20px' }}
                  onClick={onClose}
                >
                  إغلاق ×
                </button>
              </div>

              <h3
                id="modal-project-title"
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display-ar)',
                  fontWeight: 900,
                  fontSize: 'clamp(2.5rem, 8vw, 118px)',
                  lineHeight: 1.08,
                }}
              >
                {project.clientName}
              </h3>

              <div className="case-meta-grid">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '20px' }}>
                  <div>
                    <div style={{ opacity: 0.65 }}>LOCATION</div>
                    <div>{project.location}</div>
                  </div>
                  <div>
                    <div style={{ opacity: 0.65 }}>SECTOR</div>
                    <div>{project.sectorLabel}</div>
                  </div>
                  <div>
                    <div style={{ opacity: 0.65 }}>STACK</div>
                    <div>{project.tools.join(' · ')}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                  <p className="lead-voice">
                    <strong>المشكلة:</strong> {project.problem}
                  </p>
                  <p className="lead-voice">
                    <strong>سيستم Riftless:</strong> {project.solution}
                  </p>
                  <p className="body-voice" style={{ opacity: 0.85 }}>
                    {project.outcomeSummary}
                  </p>
                  <div>
                    <a
                      href={buildWhatsAppUrl(
                        `أهلاً Riftless، ${BRAND_CONFIG.triggerWord} — مهتم بنظام شبيه بمشروع ${project.clientName}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="clau-link"
                    >
                      اطلب سيستم مشابه على واتساب ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Band 2: Coal (#0d0d0d) Framed Wide Visual */}
          <div className="case-band-coal">
            <div className="clau-container" style={{ paddingInline: 0 }}>
              <div
                style={{
                  aspectRatio: '16 / 9',
                  overflow: 'hidden',
                  width: '100%',
                  border: '2.5px solid rgba(255, 255, 255, 0.28)',
                  borderRadius: '20px',
                  padding: '8px',
                  backgroundColor: '#191919',
                }}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={1408}
                  height={768}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    borderRadius: '14px',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Band 3: Cobalt (#5277f6) 4-Node Workflow Architecture */}
          <div className="case-band-cobalt">
            <div className="clau-container" style={{ paddingInline: 0 }}>
              <h4 className="chapter-sculpture" style={{ fontSize: 'clamp(2.5rem, 9vw, 132px)' }}>
                خط سير السيستم.
              </h4>

              <div className="case-nodes-grid">
                {project.nodes.map((node, index) => (
                  <div key={node.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <span style={{ fontSize: '20px', opacity: 0.78 }}>
                      0{index + 1} — {node.stage}
                    </span>
                    <p className="lead-voice" style={{ fontWeight: 700 }}>
                      {node.title}
                    </p>
                    <p className="body-voice" style={{ opacity: 0.9 }}>
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Band 4: Ink (#1a1a1a) Live Interactive Simulation */}
          <div className="case-band-ink">
            <div className="clau-container" style={{ paddingInline: 0 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '1.5rem' }}>
                <h4 className="lead-voice" style={{ fontWeight: 700 }}>
                  محاكاة حية لرد السيستم وتسجيل البيانات
                </h4>

                {hasMoreSteps ? (
                  <button
                    type="button"
                    className="clau-link"
                    onClick={() => setVisibleSteps((prev) => Math.min(prev + 1, totalSteps))}
                  >
                    شغّل الخطوة التالية ({visibleSteps}/{totalSteps}) ↗
                  </button>
                ) : (
                  <button
                    type="button"
                    className="clau-link"
                    onClick={() => setVisibleSteps(1)}
                  >
                    إعادة المحاكاة من الأول
                  </button>
                )}
              </div>

              <div className="sim-stream">
                {project.simulation.slice(0, visibleSteps).map((step, index) => (
                  <div key={`${step.actor}-${index}`} className="sim-entry" data-actor={step.actor}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '20px', opacity: 0.75 }}>
                      <span>{step.label}</span>
                      <span>{step.timestamp}</span>
                    </div>
                    <p className="lead-voice">{step.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Band 5: Paper (#ffffff) Next Project 72px Link */}
          {nextProject && (
            <div className="case-band-paper">
              <div className="clau-container" style={{ paddingInline: 0, textAlign: 'end' }}>
                <button
                  type="button"
                  className="clau-link"
                  style={{
                    fontSize: 'var(--text-next)',
                    lineHeight: 1.15,
                    textDecoration: 'none',
                  }}
                  onClick={() => onSelectProject(nextProject)}
                >
                  المشروع التالي: {nextProject.clientName} ↗
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
