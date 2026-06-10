import type { Page, SlideMeta } from '@open-slide/core';
import { useSlidePageNumber } from '@open-slide/core';


const BG = '#08090a';
const SURFACE = '#111214';
const BORDER = '#1e2023';
const TEXT = '#f0f2f4';
const MUTED = '#6b7280';
const ACCENT = '#7170ff';
const ACCENT2 = '#a5b4fc';
const GREEN = '#34d399';
const RED = '#f87171';
const AMBER = '#fbbf24';
const CODE_BG = '#0d1117';
const CODE_TEXT = '#e6edf3';

const FONT = "system-ui, -apple-system, 'Segoe UI', sans-serif";
const MONO = "'JetBrains Mono', 'Fira Code', monospace";
const TOTAL = 21;

const KF = `
@keyframes sFadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
@keyframes sFade{from{opacity:0}to{opacity:1}}
@keyframes sFadeRight{from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:translateX(0)}}
@keyframes sScale{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:scale(1)}}
@keyframes sLineGrow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes sTravel{0%{transform:translateX(0);opacity:0}8%,92%{opacity:1}100%{transform:translateX(var(--dist,0));opacity:0}}
@keyframes sPulse{0%,100%{box-shadow:rgba(113,112,255,.35) 0 0 0 0}50%{box-shadow:rgba(113,112,255,0) 0 0 0 28px}}
@keyframes sBlink{0%,50%{opacity:1}51%,100%{opacity:0}}
@keyframes sLockShake{0%,100%{transform:rotate(0)}20%{transform:rotate(-3deg)}40%{transform:rotate(3deg)}60%{transform:rotate(-2deg)}80%{transform:rotate(2deg)}}
@keyframes sFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.s-fadeup{animation:1000ms cubic-bezier(.16,1,.3,1) both sFadeUp}
.s-fade{animation:1200ms cubic-bezier(.16,1,.3,1) both sFade}
.s-faderight{animation:900ms cubic-bezier(.16,1,.3,1) both sFadeRight}
.s-scale{animation:1000ms cubic-bezier(.16,1,.3,1) both sScale}
.s-line{animation:900ms cubic-bezier(.16,1,.3,1) both sLineGrow;transform-origin:left center}
.s-pulse{animation:2.4s ease-out infinite sPulse}
.s-blink{animation:1.1s steps(1) infinite sBlink}
.s-shake{animation:1.6s ease-in-out infinite sLockShake}
.s-float{animation:3.2s ease-in-out infinite sFloat}
@media print{
.s-fadeup,.s-fade,.s-faderight,.s-scale,.s-line,
.s-pulse,.s-blink,.s-shake,.s-float{
animation:none!important;opacity:1!important;transform:none!important}
}
`;

const fill = { width: '100%', height: '100%', fontFamily: FONT, position: 'relative', overflow: 'hidden' } as const;

const Anim = () => <style>{KF}</style>;

const Grid = () => (
    <svg width="100%" height="100%" aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.5 }}>
        <defs>
            <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke={BORDER} strokeWidth="1" />
            </pattern>
            <radialGradient id="fade" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="white" stopOpacity="0" />
                <stop offset="100%" stopColor="white" stopOpacity="1" />
            </radialGradient>
            <mask id="mask"><rect width="100%" height="100%" fill="url(#fade)" /></mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" mask="url(#mask)" />
    </svg>
);

const SlideNum = () => {
    const { current } = useSlidePageNumber();
    return (
        <div className="s-fade" style={{ animationDelay: '1200ms', position: 'absolute', bottom: 40, right: 40, fontSize: 18, color: MUTED, fontFamily: MONO, letterSpacing: '0.05em' }}>
            {String(current).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}
        </div>
    );
};

const Rule = () => (
    <div className="s-line" style={{ animationDelay: '900ms', position: 'absolute', bottom: 100, left: 0, right: 0, height: 1, background: BORDER }} />
);

const Badge = ({ children, color = ACCENT }: { children: React.ReactNode; color?: string }) => (
    <span style={{ display: 'inline-block', background: `${color}1f`, border: `1px solid ${color}4d`, color: color === ACCENT ? ACCENT2 : color, borderRadius: 999, padding: '6px 20px', fontSize: 20, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' as const, fontFamily: MONO }}>{children}</span>
);

const Terminal = ({ children, title }: { children: React.ReactNode; title?: string }) => (
    <div style={{ background: CODE_BG, border: `1px solid ${BORDER}`, borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 20px', borderBottom: `1px solid ${BORDER}` }}>
            <div style={{ width: 12, height: 12, borderRadius: 99, background: '#ff5f57' }} />
            <div style={{ width: 12, height: 12, borderRadius: 99, background: '#ffbd2e' }} />
            <div style={{ width: 12, height: 12, borderRadius: 99, background: '#28c840' }} />
            {title && <span style={{ marginLeft: 12, fontSize: 16, color: MUTED, fontFamily: MONO }}>{title}</span>}
        </div>
        <div style={{ padding: '32px 40px', fontSize: 26, fontFamily: MONO, color: CODE_TEXT, lineHeight: 1.7 }}>{children}</div>
    </div>
);

const CmdLine = ({ cmd, comment }: { cmd: string; comment?: string }) => (
    <div><span style={{ color: ACCENT }}>$ </span><span>{cmd}</span>{comment && <span style={{ color: MUTED }}> {comment}</span>}</div>
);

const InfoCard = ({ title, children, accentColor = ACCENT }: { title?: string; children: React.ReactNode; accentColor?: string }) => (
    <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, padding: '32px 40px', borderLeft: `3px solid ${accentColor}` }}>
        {title && <div style={{ fontSize: 22, fontWeight: 600, color: accentColor, marginBottom: 16, letterSpacing: '0.02em', textTransform: 'uppercase' as const }}>{title}</div>}
        <div style={{ fontSize: 28, color: TEXT, lineHeight: 1.6 }}>{children}</div>
    </div>
);

const SectionLabel = ({ text }: { text: string }) => (
    <div style={{ position: 'absolute', top: 64, left: 80, fontSize: 18, color: MUTED, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase' as const, fontFamily: MONO }}>{text}</div>
);

/* ═══════════════ SLIDE 01 — COVER ═══════════════ */
const Cover: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim /><Grid />
        <div className="s-fadeup" style={{ animationDelay: '0ms', position: 'absolute', top: 64, left: 80 }}>
            <Badge>NHÓM 7 - 74DCTT23</Badge>
        </div>
        <div style={{ position: 'absolute', top: 260, left: 80 }}>
            <div className="s-fadeup" style={{ animationDelay: '180ms', fontSize: 36, color: MUTED, fontWeight: 400, marginBottom: 24 }}>Giao thức mạng &amp; Bảo mật hệ thống</div>
            <div className="s-fadeup" style={{ animationDelay: '320ms', fontSize: 168, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.0, color: TEXT }}>SSH · FTP</div>
            <div className="s-fadeup" style={{ animationDelay: '480ms', fontSize: 168, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.0, color: ACCENT }}>&amp; SFTP</div>
        </div>
        <div className="s-fadeup" style={{ animationDelay: '700ms', position: 'absolute', bottom: 120, left: 80, display: 'flex', gap: 16 }}>
            <Badge>Secure Shell</Badge>
            <Badge>File Transfer</Badge>
            <Badge color={GREEN}>Encrypted</Badge>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 02 — LỜI NÓI ĐẦU ═══════════════ */
const Intro: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="LỜI NÓI ĐẦU" /></div>
        <div style={{ position: 'absolute', top: 160, left: 80, width: 900 }}>
            <div className="s-fade" style={{ animationDelay: '180ms', fontSize: 120, color: ACCENT, fontWeight: 800, lineHeight: 0.8, marginBottom: 8 }}>"</div>
            <p className="s-fadeup" style={{ animationDelay: '320ms', fontSize: 30, lineHeight: 1.7, color: TEXT, margin: 0 }}>
                Trong hệ thống mạng hiện đại, việc truyền tải dữ liệu và quản trị máy chủ từ xa là nhu cầu thiết yếu. Ba giao thức SSH, FTP và SFTP đóng vai trò nền tảng — mỗi giao thức phục vụ một mục đích khác nhau với mức độ bảo mật riêng biệt.
            </p>
        </div>
        <div style={{ position: 'absolute', top: 160, right: 80, width: 780, display: 'grid', gap: 24 }}>
            <div className="s-scale" style={{ animationDelay: '500ms' }}><InfoCard accentColor={RED}>
                <span style={{ fontWeight: 600 }}>FTP</span> — giao thức truyền file lâu đời, không hỗ trợ mã hóa dữ liệu
            </InfoCard></div>
            <div className="s-scale" style={{ animationDelay: '660ms' }}><InfoCard accentColor={GREEN}>
                <span style={{ fontWeight: 600 }}>SSH &amp; SFTP</span> — bảo mật thông tin qua kênh mã hóa end-to-end
            </InfoCard></div>
            <div className="s-scale" style={{ animationDelay: '820ms' }}><InfoCard accentColor={ACCENT}>
                <span style={{ fontWeight: 600 }}>Báo cáo</span> — nguyên lý hoạt động · so sánh · thực hành cấu hình
            </InfoCard></div>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 03 — SECTION: PHẦN 1 ═══════════════ */
const Section1: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, transparent 50%, rgba(113,112,255,0.08) 100%)', pointerEvents: 'none' }} />
        <Anim />
        <div className="s-fade" style={{ animationDelay: '0ms', position: 'absolute', top: 120, left: -20, fontSize: 200, fontWeight: 800, color: 'rgba(113,112,255,0.12)', lineHeight: 1, fontFamily: FONT }}>01</div>
        <div style={{ position: 'absolute', top: 380, left: 80 }}>
            <div className="s-fadeup" style={{ animationDelay: '200ms', fontSize: 96, fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 24 }}>Giới thiệu</div>
            <div className="s-fadeup" style={{ animationDelay: '400ms', fontSize: 34, color: MUTED }}>Tổng quan · Mục đích · Ứng dụng</div>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 04 — TỔNG QUAN 3 GIAO THỨC ═══════════════ */
const ProtoCard = ({ port, portColor, name, sub, desc }: { port: string; portColor: string; name: string; sub: string; desc: string }) => (
    <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, padding: '32px 36px', borderLeft: `3px solid ${ACCENT}`, flex: 1 }}>
        <Badge color={portColor}>{port}</Badge>
        <div style={{ fontSize: 48, fontWeight: 700, marginTop: 20, color: TEXT }}>{name}</div>
        <div style={{ fontSize: 22, color: ACCENT2, marginBottom: 16 }}>{sub}</div>
        <div style={{ fontSize: 26, color: MUTED, lineHeight: 1.5 }}>{desc}</div>
    </div>
);

const Overview: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="PHẦN 1" /></div>
        <div className="s-fadeup" style={{ animationDelay: '180ms', position: 'absolute', top: 140, left: 80 }}>
            <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: '-0.02em' }}>Ba giao thức cốt lõi</div>
        </div>
        <div style={{ position: 'absolute', top: 280, left: 80, right: 80, display: 'flex', gap: 28 }}>
            <div className="s-scale" style={{ animationDelay: '500ms', flex: 1 }}><ProtoCard port="PORT 22" portColor={ACCENT} name="SSH" sub="Secure Shell" desc="Truy cập & điều khiển máy chủ từ xa qua CLI mã hóa" /></div>
            <div className="s-scale" style={{ animationDelay: '660ms', flex: 1 }}><ProtoCard port="PORT 21 / 20" portColor={RED} name="FTP" sub="File Transfer Protocol" desc="Truyền tệp tin qua TCP/IP — không mã hóa" /></div>
            <div className="s-scale" style={{ animationDelay: '820ms', flex: 1 }}><ProtoCard port="PORT 22" portColor={GREEN} name="SFTP" sub="SSH File Transfer Protocol" desc="Truyền tệp bảo mật hoạt động trên nền SSH" /></div>
        </div>
        <div className="s-fadeup" style={{ animationDelay: '1000ms', position: 'absolute', bottom: 120, left: 80, fontSize: 24, color: MUTED }}>SSH &amp; SFTP chiếm ưu thế trong Linux Server, Cloud, Data Center</div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 05 — MỤC ĐÍCH & ỨNG DỤNG ═══════════════ */
const Purpose: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="PHẦN 1" /></div>
        <div className="s-fadeup" style={{ animationDelay: '180ms', position: 'absolute', top: 140, left: 80 }}>
            <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: '-0.02em' }}>Mục đích &amp; Ứng dụng</div>
        </div>
        <div style={{ position: 'absolute', top: 290, left: 80, width: 740 }}>
            <div className="s-fadeup" style={{ animationDelay: '320ms', fontSize: 28, fontWeight: 600, color: ACCENT2, marginBottom: 24, letterSpacing: '0.02em', textTransform: 'uppercase' as const }}>Mục đích</div>
            <div style={{ display: 'grid', gap: 20 }}>
                <div className="s-fadeup" style={{ animationDelay: '500ms', display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, color: TEXT }}><span style={{ color: ACCENT, fontSize: 14 }}>●</span> Truy cập máy chủ từ xa an toàn</div>
                <div className="s-fadeup" style={{ animationDelay: '580ms', display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, color: TEXT }}><span style={{ color: ACCENT, fontSize: 14 }}>●</span> Truyền tải dữ liệu giữa các hệ thống</div>
                <div className="s-fadeup" style={{ animationDelay: '660ms', display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, color: TEXT }}><span style={{ color: ACCENT, fontSize: 14 }}>●</span> Quản lý tập tin trên server</div>
                <div className="s-fadeup" style={{ animationDelay: '740ms', display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, color: TEXT }}><span style={{ color: ACCENT, fontSize: 14 }}>●</span> Quản trị hệ thống Linux</div>
                <div className="s-fadeup" style={{ animationDelay: '820ms', display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, color: TEXT }}><span style={{ color: ACCENT, fontSize: 14 }}>●</span> Bảo mật &amp; toàn vẹn dữ liệu</div>
            </div>
        </div>
        <div style={{ position: 'absolute', top: 290, right: 80, width: 820, display: 'grid', gap: 20 }}>
            <div className="s-scale" style={{ animationDelay: '500ms' }}><InfoCard title="SSH" accentColor={ACCENT}>Quản trị server · Deploy ứng dụng · Bảo trì hệ thống</InfoCard></div>
            <div className="s-scale" style={{ animationDelay: '660ms' }}><InfoCard title="FTP" accentColor={AMBER}>Chia sẻ nội bộ · Upload/Download dung lượng lớn</InfoCard></div>
            <div className="s-scale" style={{ animationDelay: '820ms' }}><InfoCard title="SFTP" accentColor={GREEN}>Backup dữ liệu · Đồng bộ · Quản lý Cloud</InfoCard></div>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 06 — SECTION: PHẦN 2 ═══════════════ */
const Section2: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, transparent 50%, rgba(113,112,255,0.08) 100%)', pointerEvents: 'none' }} />
        <Anim />
        <div className="s-fade" style={{ animationDelay: '0ms', position: 'absolute', top: 120, left: -20, fontSize: 200, fontWeight: 800, color: 'rgba(113,112,255,0.12)', lineHeight: 1 }}>02</div>
        <div style={{ position: 'absolute', top: 380, left: 80 }}>
            <div className="s-fadeup" style={{ animationDelay: '200ms', fontSize: 96, fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 24 }}>SSH (Secure Shell)</div>
            <div className="s-fadeup" style={{ animationDelay: '400ms', fontSize: 34, color: MUTED }}>Khái niệm · Nguyên lý · Xác thực · Lệnh cơ bản</div>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 07 — SSH: KHÁI NIỆM ═══════════════ */
const SshConcept: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="PHẦN 2" /></div>
        <div className="s-fadeup" style={{ animationDelay: '180ms', position: 'absolute', top: 140, left: 80 }}>
            <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: '-0.02em' }}>SSH là gì?</div>
        </div>
        <div style={{ position: 'absolute', top: 280, left: 80, width: 880 }}>
            <p className="s-fadeup" style={{ animationDelay: '320ms', fontSize: 30, lineHeight: 1.7, color: TEXT, margin: '0 0 24px' }}>
                SSH (Secure Shell) là giao thức mạng cho phép truy cập và điều khiển máy chủ từ xa một cách an toàn thông qua kênh mã hóa.
            </p>
            <p className="s-fadeup" style={{ animationDelay: '500ms', fontSize: 30, lineHeight: 1.7, color: TEXT, margin: '0 0 32px' }}>
                Trước SSH, <Badge color={RED}>Telnet = Plain Text</Badge> truyền dữ liệu không mã hóa. SSH thay thế bằng <Badge color={GREEN}>SSH = Encrypted Channel</Badge>
            </p>
        </div>
        <div style={{ position: 'absolute', top: 280, right: 80, width: 460, display: 'grid', gap: 24 }}>
            <div className="s-scale" style={{ animationDelay: '600ms', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, padding: '40px 36px', textAlign: 'center' as const }}>
                <div style={{ fontSize: 18, color: MUTED, letterSpacing: '0.1em', marginBottom: 12 }}>PROTOCOL</div>
                <div style={{ fontSize: 48, fontWeight: 700, color: ACCENT }}>TCP</div>
            </div>
            <div className="s-scale" style={{ animationDelay: '760ms', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, padding: '40px 36px', textAlign: 'center' as const }}>
                <div style={{ fontSize: 18, color: MUTED, letterSpacing: '0.1em', marginBottom: 12 }}>DEFAULT PORT</div>
                <div style={{ fontSize: 48, fontWeight: 700, color: ACCENT }}>22</div>
            </div>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 08 — SSH: NGUYÊN LÝ HOẠT ĐỘNG ═══════════════ */
const FlowBox = ({ label, caption, active }: { label: string; caption: string; active?: boolean }) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <div style={{ background: active ? `${ACCENT}26` : SURFACE, border: `1px solid ${active ? ACCENT : BORDER}`, borderRadius: 12, padding: '16px 24px', fontSize: 24, fontWeight: 600, color: active ? ACCENT : TEXT, whiteSpace: 'nowrap' as const }}>{label}</div>
        <div style={{ fontSize: 20, color: MUTED, textAlign: 'center' as const, maxWidth: 160 }}>{caption}</div>
    </div>
);
const Arrow = () => <div style={{ fontSize: 28, color: MUTED, alignSelf: 'flex-start', paddingTop: 14 }}>→</div>;

const SshFlow: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="PHẦN 2" /></div>
        <div style={{ position: 'absolute', top: 140, left: 80 }}>
            <div className="s-fadeup" style={{ animationDelay: '180ms', fontSize: 68, fontWeight: 600, letterSpacing: '-0.02em' }}>Quá trình kết nối SSH</div>
            <div className="s-fadeup" style={{ animationDelay: '320ms', fontSize: 28, color: MUTED, marginTop: 12 }}>6 bước thiết lập phiên làm việc an toàn</div>
        </div>
        <div className="s-fadeup" style={{ animationDelay: '500ms', position: 'absolute', top: 340, left: 80, right: 80, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: 24 }}>
            <FlowBox label="① Request" caption="Client gửi yêu cầu" />
            <Arrow />
            <FlowBox label="② Public Key" caption="Server gửi khóa công khai" />
            <Arrow />
            <FlowBox label="③ Verify" caption="Client xác minh server" />
            <Arrow />
            <FlowBox label="④ Encrypt" caption="Thiết lập kênh mã hóa" />
            <Arrow />
            <FlowBox label="⑤ Auth" caption="Xác thực người dùng" />
            <Arrow />
            <FlowBox label="⑥ Access ✓" caption="Truy cập thành công" active />
        </div>
        <div className="s-fadeup" style={{ animationDelay: '800ms', position: 'absolute', bottom: 120, left: 80, fontSize: 26, color: MUTED }}>Password hoặc SSH Key — cả hai đều truyền qua kênh đã mã hóa</div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 09 — XÁC THỰC: PASSWORD ═══════════════ */
const PasswordAuth: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="PHẦN 2" /></div>
        <div className="s-fade" style={{ animationDelay: '0ms', position: 'absolute', top: 64, right: 80 }}><Badge>PHƯƠNG THỨC 01</Badge></div>
        <div className="s-fadeup" style={{ animationDelay: '180ms', position: 'absolute', top: 140, left: 80 }}>
            <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: '-0.02em' }}>Password Authentication</div>
        </div>
        <div style={{ position: 'absolute', top: 290, left: 80, width: 780 }}>
            <div style={{ display: 'grid', gap: 28 }}>
                <div className="s-fadeup" style={{ animationDelay: '400ms', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 99, background: `${ACCENT}26`, border: `1px solid ${ACCENT}4d`, display: 'grid', placeItems: 'center', fontSize: 20, fontWeight: 700, color: ACCENT, flexShrink: 0 }}>1</div>
                    <div style={{ fontSize: 28, color: TEXT, lineHeight: 1.6, paddingTop: 6 }}>Gửi yêu cầu kết nối tới server</div>
                </div>
                <div className="s-fadeup" style={{ animationDelay: '480ms', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 99, background: `${ACCENT}26`, border: `1px solid ${ACCENT}4d`, display: 'grid', placeItems: 'center', fontSize: 20, fontWeight: 700, color: ACCENT, flexShrink: 0 }}>2</div>
                    <div style={{ fontSize: 28, color: TEXT, lineHeight: 1.6, paddingTop: 6 }}>Server yêu cầu Username + Password</div>
                </div>
                <div className="s-fadeup" style={{ animationDelay: '560ms', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 99, background: `${ACCENT}26`, border: `1px solid ${ACCENT}4d`, display: 'grid', placeItems: 'center', fontSize: 20, fontWeight: 700, color: ACCENT, flexShrink: 0 }}>3</div>
                    <div style={{ fontSize: 28, color: TEXT, lineHeight: 1.6, paddingTop: 6 }}>Người dùng nhập thông tin đăng nhập</div>
                </div>
                <div className="s-fadeup" style={{ animationDelay: '640ms', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 99, background: `${ACCENT}26`, border: `1px solid ${ACCENT}4d`, display: 'grid', placeItems: 'center', fontSize: 20, fontWeight: 700, color: ACCENT, flexShrink: 0 }}>4</div>
                    <div style={{ fontSize: 28, color: TEXT, lineHeight: 1.6, paddingTop: 6 }}>Server xác thực trong DB hệ thống</div>
                </div>
                <div className="s-fadeup" style={{ animationDelay: '720ms', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 99, background: `${GREEN}26`, border: `1px solid ${GREEN}4d`, display: 'grid', placeItems: 'center', fontSize: 20, fontWeight: 700, color: GREEN, flexShrink: 0 }}>5</div>
                    <div style={{ fontSize: 28, color: TEXT, lineHeight: 1.6, paddingTop: 6 }}>Kết nối <span style={{ color: GREEN }}>✓</span> hoặc Từ chối <span style={{ color: RED }}>✗</span></div>
                </div>
            </div>
        </div>
        <div className="s-scale" style={{ animationDelay: '600ms', position: 'absolute', top: 290, right: 80, width: 780 }}>
            <Terminal title="ssh-login">
                <CmdLine cmd="ssh student@192.168.1.10" />
                <div style={{ color: MUTED, marginTop: 8 }}>student@192.168.1.10's password: <span className="s-blink" style={{ color: ACCENT }}>▌</span></div>
            </Terminal>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 10 — XÁC THỰC: PUBLIC KEY ═══════════════ */
const PubKeyAuth: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="PHẦN 2" /></div>
        <div className="s-fade" style={{ animationDelay: '0ms', position: 'absolute', top: 64, right: 80 }}><Badge color={GREEN}>RECOMMENDED ✓</Badge></div>
        <div className="s-fadeup" style={{ animationDelay: '180ms', position: 'absolute', top: 140, left: 80 }}>
            <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: '-0.02em' }}>Public Key Authentication</div>
        </div>
        <div className="s-fadeup" style={{ animationDelay: '400ms', position: 'absolute', top: 290, left: 80, right: 80, display: 'flex', gap: 36 }}>
            <div className="s-scale" style={{ animationDelay: '500ms', flex: 1, background: SURFACE, border: `1px solid ${RED}4d`, borderRadius: 16, padding: '36px 40px' }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>🔑</div>
                <div style={{ fontSize: 36, fontWeight: 700, color: TEXT, marginBottom: 8 }}>Private Key</div>
                <div style={{ fontSize: 26, color: MUTED, lineHeight: 1.5 }}>Lưu trên Client · Bảo mật tuyệt đối</div>
            </div>
            <div className="s-fade" style={{ animationDelay: '600ms', display: 'flex', alignItems: 'center', fontSize: 36, color: MUTED }}>↔</div>
            <div className="s-scale" style={{ animationDelay: '700ms', flex: 1, background: SURFACE, border: `1px solid ${GREEN}4d`, borderRadius: 16, padding: '36px 40px' }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>🔓</div>
                <div style={{ fontSize: 36, fontWeight: 700, color: TEXT, marginBottom: 8 }}>Public Key</div>
                <div style={{ fontSize: 26, color: MUTED, lineHeight: 1.5 }}>Lưu trên Server · Có thể chia sẻ</div>
            </div>
        </div>
        <div className="s-scale" style={{ animationDelay: '800ms', position: 'absolute', bottom: 140, left: 80, right: 80 }}>
            <Terminal title="key-setup">
                <CmdLine cmd="ssh-keygen" comment="# sinh id_rsa + id_rsa.pub" />
                <CmdLine cmd="ssh-copy-id student@192.168.1.10" comment="# upload lên server" />
                <CmdLine cmd="ssh student@192.168.1.10" comment="# đăng nhập không cần password ✓" />
            </Terminal>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 11 — SSH: ƯU ĐIỂM ═══════════════ */
const SshAdvantages: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="PHẦN 2" /></div>
        <div className="s-fadeup" style={{ animationDelay: '180ms', position: 'absolute', top: 140, left: 80 }}>
            <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: '-0.02em' }}>Ưu điểm &amp; Ứng dụng</div>
        </div>
        <div style={{ position: 'absolute', top: 290, left: 80, width: 920, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div className="s-scale" style={{ animationDelay: '400ms' }}><InfoCard accentColor={ACCENT}><span style={{ fontSize: 32, marginRight: 8 }}>🔐</span> <strong>Bảo mật cao</strong> — mã hóa end-to-end, chống Sniffing</InfoCard></div>
            <div className="s-scale" style={{ animationDelay: '560ms' }}><InfoCard accentColor={ACCENT}><span style={{ fontSize: 32, marginRight: 8 }}>🛡</span> <strong>Xác thực mạnh</strong> — Password &amp; SSH Key</InfoCard></div>
            <div className="s-scale" style={{ animationDelay: '720ms' }}><InfoCard accentColor={ACCENT}><span style={{ fontSize: 32, marginRight: 8 }}>🌐</span> <strong>Quản trị từ xa</strong> — bất kỳ đâu có mạng</InfoCard></div>
            <div className="s-scale" style={{ animationDelay: '880ms' }}><InfoCard accentColor={ACCENT}><span style={{ fontSize: 32, marginRight: 8 }}>⚡</span> <strong>Đa chức năng</strong> — Remote · Transfer · Tunnel</InfoCard></div>
        </div>
        <div className="s-faderight" style={{ animationDelay: '600ms', position: 'absolute', top: 290, right: 80, width: 680 }}>
            <div style={{ fontSize: 24, fontWeight: 600, color: ACCENT2, marginBottom: 20, letterSpacing: '0.02em', textTransform: 'uppercase' as const }}>Ứng dụng thực tế</div>
            <div style={{ display: 'grid', gap: 18 }}>
                <div className="s-faderight" style={{ animationDelay: '750ms', display: 'flex', alignItems: 'center', gap: 14, fontSize: 28, color: TEXT }}><span style={{ color: ACCENT, fontSize: 12 }}>●</span> Linux Server Administration</div>
                <div className="s-faderight" style={{ animationDelay: '900ms', display: 'flex', alignItems: 'center', gap: 14, fontSize: 28, color: TEXT }}><span style={{ color: ACCENT, fontSize: 12 }}>●</span> Web Server Management</div>
                <div className="s-faderight" style={{ animationDelay: '1050ms', display: 'flex', alignItems: 'center', gap: 14, fontSize: 28, color: TEXT }}><span style={{ color: ACCENT, fontSize: 12 }}>●</span> Application Deployment</div>
                <div className="s-faderight" style={{ animationDelay: '1200ms', display: 'flex', alignItems: 'center', gap: 14, fontSize: 28, color: TEXT }}><span style={{ color: ACCENT, fontSize: 12 }}>●</span> Cloud Management (AWS/GCP)</div>
                <div className="s-faderight" style={{ animationDelay: '1350ms', display: 'flex', alignItems: 'center', gap: 14, fontSize: 28, color: TEXT }}><span style={{ color: ACCENT, fontSize: 12 }}>●</span> VPS Remote Access</div>
            </div>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 12 — SSH: LỆNH CƠ BẢN ═══════════════ */
const SshCommands: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="PHẦN 2" /></div>
        <div style={{ position: 'absolute', top: 140, left: 80 }}>
            <div className="s-fadeup" style={{ animationDelay: '180ms', fontSize: 68, fontWeight: 600, letterSpacing: '-0.02em' }}>Quick Reference</div>
            <div className="s-fadeup" style={{ animationDelay: '320ms', fontSize: 28, color: MUTED, marginTop: 8 }}>Các lệnh SSH thường dùng</div>
        </div>
        <div style={{ position: 'absolute', top: 310, left: 80, right: 80, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <div className="s-scale" style={{ animationDelay: '500ms' }}>
                <Terminal title="connection">
                    <CmdLine cmd="ssh user@ip_address" comment="# kết nối SSH" />
                    <CmdLine cmd="ssh -p 2222 user@ip" comment="# cổng tùy chỉnh" />
                    <CmdLine cmd="ip addr" comment="# xem IP máy" />
                </Terminal>
            </div>
            <div className="s-scale" style={{ animationDelay: '660ms' }}>
                <Terminal title="key-management">
                    <CmdLine cmd="ssh-keygen" comment="# tạo cặp key" />
                    <CmdLine cmd="ssh-copy-id user@ip" comment="# copy key lên server" />
                    <CmdLine cmd="exit" comment="# ngắt kết nối" />
                </Terminal>
            </div>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 13 — SECTION: PHẦN 3 ═══════════════ */
const Section3: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, transparent 50%, rgba(113,112,255,0.08) 100%)', pointerEvents: 'none' }} />
        <Anim />
        <div className="s-fade" style={{ animationDelay: '0ms', position: 'absolute', top: 120, left: -20, fontSize: 200, fontWeight: 800, color: 'rgba(113,112,255,0.12)', lineHeight: 1 }}>03</div>
        <div style={{ position: 'absolute', top: 380, left: 80 }}>
            <div className="s-fadeup" style={{ animationDelay: '200ms', fontSize: 96, fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 24 }}>FTP &amp; SFTP</div>
            <div className="s-fadeup" style={{ animationDelay: '400ms', fontSize: 34, color: MUTED }}>Khái niệm · Nguyên lý · Lệnh · So sánh</div>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 14 — FTP: KHÁI NIỆM ═══════════════ */
const FtpConcept: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="PHẦN 3" /></div>
        <div className="s-fadeup" style={{ animationDelay: '180ms', position: 'absolute', top: 140, left: 80 }}>
            <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: '-0.02em' }}>FTP — File Transfer Protocol</div>
        </div>
        <div style={{ position: 'absolute', top: 290, left: 80, width: 820 }}>
            <p className="s-fadeup" style={{ animationDelay: '320ms', fontSize: 30, lineHeight: 1.7, color: TEXT, margin: '0 0 20px' }}>
                FTP là giao thức truyền tệp qua mạng TCP/IP, cho phép upload và download file giữa client và server.
            </p>
            <p className="s-fadeup" style={{ animationDelay: '480ms', fontSize: 28, lineHeight: 1.6, color: MUTED, margin: '0 0 28px' }}>
                Phổ biến trong chia sẻ nội bộ và hosting web, nhưng không có cơ chế mã hóa dữ liệu.
            </p>
            <div className="s-fadeup" style={{ animationDelay: '600ms' }}><Badge color={RED}>⚠ Không mã hóa — Plain Text</Badge></div>
        </div>
        <div className="s-fade" style={{ animationDelay: '500ms', position: 'absolute', top: 290, right: 80, width: 820 }}>
            <svg width="820" height="260" viewBox="0 0 820 260">
                <rect x="0" y="60" width="220" height="120" rx="12" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
                <text x="110" y="128" textAnchor="middle" fontSize="30" fontWeight="700" fill={TEXT} fontFamily={FONT}>CLIENT</text>
                <rect x="600" y="60" width="220" height="120" rx="12" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
                <text x="710" y="118" textAnchor="middle" fontSize="26" fontWeight="700" fill={TEXT} fontFamily={FONT}>FTP</text>
                <text x="710" y="148" textAnchor="middle" fontSize="22" fontWeight="500" fill={MUTED} fontFamily={FONT}>SERVER</text>
                <line x1="220" y1="100" x2="580" y2="100" stroke={AMBER} strokeWidth="3" strokeDasharray="8 4" />
                <polygon points="580,92 600,100 580,108" fill={AMBER} />
                <text x="400" y="88" textAnchor="middle" fontSize="20" fontWeight="600" fill={AMBER} fontFamily={FONT}>Port 21 — Control</text>
                <line x1="600" y1="140" x2="240" y2="140" stroke={AMBER} strokeWidth="3" strokeDasharray="8 4" />
                <polygon points="240,132 220,140 240,148" fill={AMBER} />
                <text x="400" y="170" textAnchor="middle" fontSize="20" fontWeight="600" fill={AMBER} fontFamily={FONT}>Port 20 — Data</text>
            </svg>
            <div style={{ display: 'flex', gap: 20, marginTop: 8 }}>
                <div style={{ flex: 1, background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 12, padding: '20px 28px', textAlign: 'center' as const }}>
                    <div style={{ fontSize: 18, color: MUTED, letterSpacing: '0.1em', marginBottom: 8 }}>CONTROL</div>
                    <div style={{ fontSize: 36, fontWeight: 700, color: AMBER }}>Port 21</div>
                </div>
                <div style={{ flex: 1, background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 12, padding: '20px 28px', textAlign: 'center' as const }}>
                    <div style={{ fontSize: 18, color: MUTED, letterSpacing: '0.1em', marginBottom: 8 }}>DATA</div>
                    <div style={{ fontSize: 36, fontWeight: 700, color: AMBER }}>Port 20</div>
                </div>
            </div>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 15 — SFTP: KHÁI NIỆM ═══════════════ */
const SftpConcept: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="PHẦN 3" /></div>
        <div className="s-fadeup" style={{ animationDelay: '180ms', position: 'absolute', top: 140, left: 80 }}>
            <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: '-0.02em' }}>SFTP — SSH File Transfer Protocol</div>
        </div>
        <div style={{ position: 'absolute', top: 290, left: 80, width: 780 }}>
            <p className="s-fadeup" style={{ animationDelay: '320ms', fontSize: 30, lineHeight: 1.7, color: TEXT, margin: '0 0 20px' }}>
                SFTP hoạt động trên nền SSH, mã hóa toàn bộ dữ liệu truyền tải. Khắc phục nhược điểm bảo mật của FTP.
            </p>
            <div style={{ display: 'grid', gap: 14, marginTop: 28 }}>
                <div className="s-fadeup" style={{ animationDelay: '500ms', display: 'flex', gap: 12, alignItems: 'center' }}><Badge color={GREEN}>✓ Mã hóa toàn bộ</Badge></div>
                <div className="s-fadeup" style={{ animationDelay: '600ms', display: 'flex', gap: 12, alignItems: 'center' }}><Badge color={GREEN}>✓ 1 cổng duy nhất</Badge></div>
                <div className="s-fadeup" style={{ animationDelay: '700ms', display: 'flex', gap: 12, alignItems: 'center' }}><Badge color={GREEN}>✓ Xác thực SSH</Badge></div>
            </div>
        </div>
        <div className="s-fade" style={{ animationDelay: '500ms', position: 'absolute', top: 290, right: 80, width: 820 }}>
            <svg width="820" height="240" viewBox="0 0 820 240">
                <rect x="0" y="60" width="220" height="120" rx="12" fill={SURFACE} stroke={BORDER} strokeWidth="1" />
                <text x="110" y="128" textAnchor="middle" fontSize="30" fontWeight="700" fill={TEXT} fontFamily={FONT}>CLIENT</text>
                <rect x="600" y="40" width="220" height="160" rx="12" fill={SURFACE} stroke={`${GREEN}4d`} strokeWidth="2" />
                <text x="710" y="118" textAnchor="middle" fontSize="22" fontWeight="700" fill={TEXT} fontFamily={FONT}>SSH / SFTP</text>
                <text x="710" y="148" textAnchor="middle" fontSize="22" fontWeight="500" fill={MUTED} fontFamily={FONT}>SERVER</text>
                <line x1="220" y1="120" x2="580" y2="120" stroke={GREEN} strokeWidth="5" />
                <polygon points="580,110 600,120 580,130" fill={GREEN} />
                <text x="400" y="106" textAnchor="middle" fontSize="20" fontWeight="600" fill={GREEN} fontFamily={FONT}>🔒 Port 22 — Encrypted</text>
            </svg>
            <div style={{ background: SURFACE, border: `1px solid ${GREEN}4d`, borderRadius: 12, padding: '20px 28px', textAlign: 'center' as const, marginTop: 8 }}>
                <div style={{ fontSize: 18, color: MUTED, letterSpacing: '0.1em', marginBottom: 8 }}>ENCRYPTED CHANNEL</div>
                <div style={{ fontSize: 36, fontWeight: 700, color: GREEN }}>🔒 Port 22</div>
            </div>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 16 — LỆNH FTP & SFTP ═══════════════ */
const FtpSftpCommands: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="PHẦN 3" /></div>
        <div className="s-fadeup" style={{ animationDelay: '180ms', position: 'absolute', top: 140, left: 80 }}>
            <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: '-0.02em' }}>Lệnh cơ bản</div>
        </div>
        <div style={{ position: 'absolute', top: 290, left: 80, right: 80, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            <div className="s-fadeup" style={{ animationDelay: '400ms' }}>
                <div style={{ marginBottom: 16 }}><Badge color={RED}>FTP</Badge></div>
                <Terminal title="ftp-session">
                    <CmdLine cmd="ftp 192.168.1.10" comment="# kết nối FTP" />
                    <div style={{ color: CODE_TEXT }}>ftp&gt; <span style={{ color: ACCENT }}>put</span> file.txt</div>
                    <div style={{ color: CODE_TEXT }}>ftp&gt; <span style={{ color: ACCENT }}>get</span> file.txt</div>
                    <div style={{ color: CODE_TEXT }}>ftp&gt; <span style={{ color: ACCENT }}>ls</span> / <span style={{ color: ACCENT }}>cd</span> folder</div>
                </Terminal>
            </div>
            <div className="s-fadeup" style={{ animationDelay: '600ms' }}>
                <div style={{ marginBottom: 16 }}><Badge color={GREEN}>SFTP</Badge></div>
                <Terminal title="sftp-session">
                    <CmdLine cmd="sftp user@192.168.1.10" comment="# kết nối SFTP" />
                    <div style={{ color: CODE_TEXT }}>sftp&gt; <span style={{ color: ACCENT }}>put</span> file.txt</div>
                    <div style={{ color: CODE_TEXT }}>sftp&gt; <span style={{ color: ACCENT }}>get</span> file.txt</div>
                    <div style={{ color: CODE_TEXT }}>sftp&gt; <span style={{ color: ACCENT }}>ls</span> / <span style={{ color: ACCENT }}>exit</span></div>
                </Terminal>
            </div>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 17 — FTP vs SFTP ═══════════════ */
const TRow = ({ cells, header }: { cells: [string, string, string]; header?: boolean }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr 1fr', borderBottom: `1px solid ${BORDER}`, background: header ? 'transparent' : undefined }}>
        <div style={{ padding: '16px 24px', fontSize: header ? 22 : 26, fontWeight: header ? 600 : 400, color: header ? MUTED : TEXT }}>{cells[0]}</div>
        <div style={{ padding: '16px 24px', fontSize: header ? 22 : 26, fontWeight: header ? 600 : 400, color: header ? MUTED : TEXT }}>{cells[1]}</div>
        <div style={{ padding: '16px 24px', fontSize: header ? 22 : 26, fontWeight: header ? 600 : 400, color: header ? MUTED : TEXT }}>{cells[2]}</div>
    </div>
);

const FtpVsSftp: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="PHẦN 3" /></div>
        <div className="s-fadeup" style={{ animationDelay: '180ms', position: 'absolute', top: 140, left: 80 }}>
            <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: '-0.02em' }}>FTP vs SFTP</div>
        </div>
        <div className="s-scale" style={{ animationDelay: '400ms', position: 'absolute', top: 270, left: 80, right: 80, background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
            <TRow cells={['Tiêu chí', 'FTP', 'SFTP']} header />
            <TRow cells={['Bảo mật', '✗ Không mã hóa', '✓ Mã hóa SSH']} />
            <TRow cells={['Cổng', 'Port 21 + 20', 'Port 22']} />
            <TRow cells={['Xác thực', 'Username / Password', 'Password + SSH Key']} />
            <TRow cells={['Độ an toàn', '✗ Dễ bị Sniffing', '✓ Chống nghe lén']} />
            <TRow cells={['Chống nghe lén', '✗ Không', '✓ Có']} />
            <TRow cells={['Môi trường', 'Nội bộ, LAN', 'Internet, Cloud']} />
            <TRow cells={['Tốc độ', 'Nhanh hơn (không mã hóa)', 'Chậm hơn nhẹ']} />
            <TRow cells={['Khuyến nghị', '⚠ Hạn chế sử dụng', '✓ Nên dùng']} />
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 18 — SECTION: PHẦN 4 ═══════════════ */
const Section4: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, transparent 50%, rgba(113,112,255,0.08) 100%)', pointerEvents: 'none' }} />
        <Anim />
        <div className="s-fade" style={{ animationDelay: '0ms', position: 'absolute', top: 120, left: -20, fontSize: 200, fontWeight: 800, color: 'rgba(113,112,255,0.12)', lineHeight: 1 }}>04</div>
        <div style={{ position: 'absolute', top: 380, left: 80 }}>
            <div className="s-fadeup" style={{ animationDelay: '200ms', fontSize: 96, fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 24 }}>So sánh giao thức</div>
            <div className="s-fadeup" style={{ animationDelay: '400ms', fontSize: 34, color: MUTED }}>FTP · SFTP · FTPS · SCP · HTTPS · SMB</div>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 19 — SO SÁNH 6 GIAO THỨC ═══════════════ */
const PRow = ({ cells, danger }: { cells: [string, string, string, string]; danger?: boolean }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr 180px 240px', borderBottom: `1px solid ${BORDER}`, background: danger ? `${RED}0d` : undefined }}>
        <div style={{ padding: '14px 24px', fontSize: 26, fontWeight: 600, color: ACCENT }}>{cells[0]}</div>
        <div style={{ padding: '14px 24px', fontSize: 24, color: TEXT }}>{cells[1]}</div>
        <div style={{ padding: '14px 24px', fontSize: 24, color: MUTED, textAlign: 'center' as const }}>{cells[2]}</div>
        <div style={{ padding: '14px 24px', fontSize: 24, color: danger ? RED : GREEN, textAlign: 'center' as const }}>{cells[3]}</div>
    </div>
);

const SixProtocols: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="PHẦN 4" /></div>
        <div className="s-fadeup" style={{ animationDelay: '180ms', position: 'absolute', top: 140, left: 80 }}>
            <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: '-0.02em' }}>Các giao thức truyền dữ liệu</div>
        </div>
        <div className="s-scale" style={{ animationDelay: '400ms', position: 'absolute', top: 290, left: 80, right: 80, background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr 180px 240px', borderBottom: `1px solid ${BORDER}` }}>
                <div style={{ padding: '14px 24px', fontSize: 22, fontWeight: 600, color: MUTED }}>Giao thức</div>
                <div style={{ padding: '14px 24px', fontSize: 22, fontWeight: 600, color: MUTED }}>Chức năng</div>
                <div style={{ padding: '14px 24px', fontSize: 22, fontWeight: 600, color: MUTED, textAlign: 'center' as const }}>Port</div>
                <div style={{ padding: '14px 24px', fontSize: 22, fontWeight: 600, color: MUTED, textAlign: 'center' as const }}>Mã hóa</div>
            </div>
            <PRow cells={['FTP', 'Truyền file qua TCP/IP', '21/20', '❌ Không']} danger />
            <PRow cells={['SFTP', 'Truyền file qua SSH', '22', '✓ Có']} />
            <PRow cells={['FTPS', 'FTP + SSL/TLS', '990', '✓ Có']} />
            <PRow cells={['SCP', 'Copy file qua SSH', '22', '✓ Có']} />
            <PRow cells={['HTTPS', 'Truyền dữ liệu web', '443', '✓ Có']} />
            <PRow cells={['SMB', 'Chia sẻ file Windows', '445', '✓ Có']} />
        </div>
        <div className="s-fadeup" style={{ animationDelay: '800ms', position: 'absolute', bottom: 120, left: 80, fontSize: 24, color: MUTED, fontStyle: 'italic' }}>FTP là giao thức duy nhất không mã hóa trong danh sách</div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 20 — BẢO MẬT & PHÂN QUYỀN ═══════════════ */
const PermBadge = ({ cmd }: { cmd: string }) => (
    <div style={{ background: `${ACCENT}1f`, border: `1px solid ${ACCENT}4d`, borderRadius: 8, padding: '8px 20px', fontSize: 24, fontFamily: MONO, color: ACCENT2, fontWeight: 600 }}>{cmd}</div>
);

const LinuxPerms: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, padding: '64px 80px' }}>
        <Anim />
        <div className="s-fadeup" style={{ animationDelay: '0ms' }}><SectionLabel text="PHẦN 4" /></div>
        <div className="s-fadeup" style={{ animationDelay: '180ms', position: 'absolute', top: 140, left: 80 }}>
            <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: '-0.02em' }}>Phân quyền trong Linux</div>
        </div>
        <div className="s-scale" style={{ animationDelay: '400ms', position: 'absolute', top: 280, left: 80, right: 80 }}>
            <div style={{ background: CODE_BG, border: `1px solid ${BORDER}`, borderRadius: 12, padding: '36px 48px', textAlign: 'center' as const }}>
                <div style={{ fontSize: 56, fontFamily: MONO, fontWeight: 700, color: CODE_TEXT, letterSpacing: '0.08em' }}>-rwxr-xr-x</div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 60, marginTop: 24 }}>
                    <div><span style={{ fontSize: 28, fontFamily: MONO, color: ACCENT, fontWeight: 700 }}>rwx</span><div style={{ fontSize: 20, color: ACCENT, marginTop: 6 }}>User</div></div>
                    <div><span style={{ fontSize: 28, fontFamily: MONO, color: GREEN, fontWeight: 700 }}>r-x</span><div style={{ fontSize: 20, color: GREEN, marginTop: 6 }}>Group</div></div>
                    <div><span style={{ fontSize: 28, fontFamily: MONO, color: AMBER, fontWeight: 700 }}>r-x</span><div style={{ fontSize: 20, color: AMBER, marginTop: 6 }}>Other</div></div>
                </div>
            </div>
        </div>
        <div className="s-fadeup" style={{ animationDelay: '700ms', position: 'absolute', top: 560, left: 80, right: 80 }}>
            <div style={{ display: 'flex', gap: 28 }}>
                <div style={{ flex: 1, background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, overflow: 'hidden' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', borderBottom: `1px solid ${BORDER}` }}>
                        <div style={{ padding: '12px 20px', fontSize: 28, fontFamily: MONO, fontWeight: 700, color: RED }}>777</div>
                        <div style={{ padding: '12px 20px', fontSize: 24, color: MUTED }}>🔴 Full quyền — Nguy hiểm</div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', borderBottom: `1px solid ${BORDER}` }}>
                        <div style={{ padding: '12px 20px', fontSize: 28, fontFamily: MONO, fontWeight: 700, color: AMBER }}>755</div>
                        <div style={{ padding: '12px 20px', fontSize: 24, color: MUTED }}>🟡 Owner full, others đọc+chạy</div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', borderBottom: `1px solid ${BORDER}` }}>
                        <div style={{ padding: '12px 20px', fontSize: 28, fontFamily: MONO, fontWeight: 700, color: GREEN }}>644</div>
                        <div style={{ padding: '12px 20px', fontSize: 24, color: MUTED }}>🟢 Owner đọc+ghi, others đọc</div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr' }}>
                        <div style={{ padding: '12px 20px', fontSize: 28, fontFamily: MONO, fontWeight: 700, color: GREEN }}>600</div>
                        <div style={{ padding: '12px 20px', fontSize: 24, color: MUTED }}>🟢 Chỉ owner đọc+ghi</div>
                    </div>
                </div>
                <div className="s-fadeup" style={{ animationDelay: '900ms', display: 'flex', gap: 12, alignItems: 'flex-start', flexWrap: 'wrap' as const, maxWidth: 440 }}>
                    <PermBadge cmd="chmod" />
                    <PermBadge cmd="chown" />
                    <PermBadge cmd="chgrp" />
                    <PermBadge cmd="ls -l" />
                </div>
            </div>
        </div>
        <Rule />
        <SlideNum />
    </section>
);

/* ═══════════════ SLIDE 21 — CẢM ƠN ═══════════════ */
const ThankYou: Page = () => (
    <section style={{ ...fill, background: BG, color: TEXT, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Anim /><Grid />
        <div className="s-fadeup" style={{ animationDelay: '0ms', fontSize: 120, marginBottom: 16 }}>🎓</div>
        <div className="s-fadeup" style={{ animationDelay: '200ms', fontSize: 72, fontWeight: 800, letterSpacing: '-0.03em', textAlign: 'center' as const, lineHeight: 1.2 }}>
            Cảm ơn thầy cô
        </div>
        <div className="s-fadeup" style={{ animationDelay: '400ms', fontSize: 72, fontWeight: 800, letterSpacing: '-0.03em', textAlign: 'center' as const, lineHeight: 1.2, color: ACCENT }}>
            và các bạn đã lắng nghe!
        </div>
        <div className="s-fadeup" style={{ animationDelay: '700ms', display: 'flex', gap: 16, marginTop: 48 }}>
            <Badge>SSH</Badge>
            <Badge>FTP</Badge>
            <Badge color={GREEN}>SFTP</Badge>
        </div>
        <div className="s-fade" style={{ animationDelay: '1000ms', marginTop: 40, fontSize: 26, color: MUTED, textAlign: 'center' as const }}>
            Giao thức mạng &amp; Bảo mật hệ thống Linux
        </div>
        <Rule />
        <SlideNum />
    </section>
);

export const meta: SlideMeta = {
    title: 'SSH, FTP & SFTP',
    createdAt: '2026-06-10T10:57:14.980Z',
};

export default [Cover, Intro, Section1, Overview, Purpose, Section2, SshConcept, SshFlow, PasswordAuth, PubKeyAuth, SshAdvantages, SshCommands, Section3, FtpConcept, SftpConcept, FtpSftpCommands, FtpVsSftp, Section4, SixProtocols, LinuxPerms, ThankYou] satisfies Page[];
