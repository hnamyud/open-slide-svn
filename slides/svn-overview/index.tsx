import { ImagePlaceholder, useSlidePageNumber } from '@open-slide/core';
import type { DesignSystem, Page, SlideMeta, SlideTransition } from '@open-slide/core';
import svnLogo from './assets/Apache_Subversion_logo.svg.png';
import closingVisual from './assets/visualization.png';
import branchTagVisual from './assets/slide-10.png';
import svnGitVisual from './assets/slide-16.png';

export const design: DesignSystem = {
  palette: {
    bg: '#E8E6DF',
    text: '#111111',
    accent: '#1D4ED8',
  },
  fonts: {
    display: '"Times New Roman", Times, serif',
    body: '"SF Mono", "JetBrains Mono", Menlo, monospace',
  },
  typeScale: {
    hero: 188,
    body: 36,
  },
  radius: 28,
};

const blue = '#1D4ED8';
const ink = '#111111';
const paper = '#E8E6DF';
const muted = '#5F5B52';
const soft = '#D5D1C6';
const white = '#FFFFFF';
const dark = '#0A0F1F';
const green = '#13795B';
const red = '#B91C1C';
const amber = '#C27803';

const EASE_OUT = 'cubic-bezier(0, 0, 0.2, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';

export const transition: SlideTransition = {
  duration: 200,
  exit: {
    duration: 140,
    easing: EASE_IN,
    keyframes: [
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0, transform: 'translateY(-4px)' },
    ],
  },
  enter: {
    duration: 200,
    delay: 80,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

const breath: SlideTransition = {
  duration: 460,
  exit: {
    duration: 180,
    easing: EASE_IN,
    keyframes: [{ opacity: 1 }, { opacity: 0 }],
  },
  enter: {
    duration: 240,
    delay: 300,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(8px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

const fill = {
  width: '100%',
  height: '100%',
  fontFamily: 'var(--osd-font-body)',
  position: 'relative',
  overflow: 'hidden',
} as const;

const titleStyle = {
  fontFamily: 'var(--osd-font-display)',
  fontWeight: 900,
  letterSpacing: 0,
  textTransform: 'uppercase',
  lineHeight: 0.88,
  margin: 0,
} as const;

const Badge = ({ light = false }: { light?: boolean }) => {
  const { current } = useSlidePageNumber();
  const color = light ? white : ink;
  return (
    <div
      style={{
        position: 'absolute',
        top: 64,
        right: 86,
        width: 72,
        height: 72,
        border: `2px solid ${color}`,
        borderRadius: 999,
        display: 'grid',
        placeItems: 'center',
        color,
        fontSize: 24,
        fontWeight: 700,
      }}
    >
      {String(current).padStart(2, '0')}
    </div>
  );
};

const PageShell = ({ children }: { children: React.ReactNode }) => (
  <section style={{ ...fill, background: 'var(--osd-bg)', color: 'var(--osd-text)', padding: 108 }}>
    <Badge />
    {children}
  </section>
);

const Divider = ({ chapter, title }: { chapter: string; title: string }) => (
  <section style={{ ...fill, background: blue, color: white, padding: 108 }}>
    <Badge light />
    <div style={{ position: 'absolute', top: 74, left: 108, fontSize: 30, fontWeight: 700, letterSpacing: 4 }}>
      CHAPTER {chapter}
    </div>
    <div style={{ position: 'absolute', right: 108, bottom: 96, fontSize: 42, fontWeight: 700 }}>
      {chapter}
    </div>
    <h1 style={{ ...titleStyle, position: 'absolute', left: 108, bottom: 170, fontSize: 190, maxWidth: 1260 }}>
      {chapter} /<br />
      {title}
    </h1>
  </section>
);

const ImageFrame = ({ hint, width = 560, height = 420 }: { hint: string; width?: number; height?: number }) => (
  <div
    style={{
      width,
      height,
      borderRadius: 42,
      overflow: 'hidden',
      filter: 'grayscale(1)',
      clipPath: 'ellipse(48% 43% at 50% 50%)',
      background: '#C7C3B8',
      border: `3px solid ${ink}`,
    }}
  >
    <ImagePlaceholder hint={hint} width={width} height={height} />
  </div>
);

const OrganicImage = ({
  src,
  alt,
  width = 560,
  height = 420,
  fit = 'contain',
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fit?: 'contain' | 'cover';
}) => (
  <div
    style={{
      width,
      height,
      borderRadius: 42,
      overflow: 'hidden',
      clipPath: 'ellipse(48% 43% at 50% 50%)',
      background: '#F4F1EA',
      border: `3px solid ${ink}`,
      display: 'grid',
      placeItems: 'center',
    }}
  >
    <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: fit, padding: fit === 'contain' ? 44 : 0 }} />
  </div>
);

const FramedImage = ({
  src,
  alt,
  width = 560,
  height = 420,
  fit = 'contain',
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fit?: 'contain' | 'cover';
}) => (
  <div
    style={{
      width,
      height,
      borderRadius: 34,
      overflow: 'hidden',
      background: '#F4F1EA',
      border: `3px solid ${ink}`,
      display: 'grid',
      placeItems: 'center',
    }}
  >
    <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: fit, padding: fit === 'contain' ? 32 : 0 }} />
  </div>
);

const MiniIcon = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 32, fontWeight: 700 }}>
    <div
      style={{
        width: 92,
        height: 92,
        border: `3px solid ${ink}`,
        borderRadius: 28,
        display: 'grid',
        placeItems: 'center',
      }}
    >
      {children}
    </div>
    <span>{label}</span>
  </div>
);

const InfoBlock = ({
  title,
  children,
  width = 760,
}: {
  title: string;
  children: React.ReactNode;
  width?: number;
}) => (
  <div
    style={{
      width,
      minHeight: 246,
      border: `3px solid ${ink}`,
      borderRadius: 28,
      background: '#F4F1EA',
      padding: '34px 40px',
    }}
  >
    <div style={{ fontSize: 30, fontWeight: 900, color: blue, marginBottom: 22 }}>{title}</div>
    {children}
  </div>
);

const CodeBox = ({ children }: { children: React.ReactNode }) => (
  <pre
    style={{
      margin: 0,
      marginTop: 28,
      padding: '24px 28px',
      background: dark,
      color: white,
      borderRadius: 18,
      fontSize: 28,
      lineHeight: 1.35,
      fontFamily: 'Consolas, "Courier New", monospace',
      whiteSpace: 'pre-wrap',
    }}
  >
    {children}
  </pre>
);

const CommandCard = ({
  title,
  desc,
  code,
  accent,
}: {
  title: string;
  desc: string;
  code: string;
  accent: string;
}) => (
  <div
    style={{
      border: `3px solid ${ink}`,
      borderRadius: 28,
      padding: 44,
      background: '#F4F1EA',
      minHeight: 454,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxShadow: `18px 18px 0 ${accent}`,
    }}
  >
    <div>
      <h3 style={{ ...titleStyle, fontSize: 76 }}>{title}</h3>
      <p style={{ fontSize: 34, lineHeight: 1.45, color: muted, margin: '28px 0 0' }}>{desc}</p>
    </div>
    <CodeBox>{code}</CodeBox>
  </div>
);

const Cover: Page = () => (
  <section style={{ ...fill, background: paper, color: ink, padding: 96 }}>
    <Badge />
    <div style={{ position: 'absolute', left: 96, top: 92, width: 1050 }}>
      <h1 style={{ ...titleStyle, fontSize: 198 }}>
        Tìm hiểu
        <br />
        SVN
      </h1>
      <p style={{ fontSize: 46, margin: '42px 0 0', color: blue, fontWeight: 800 }}>Apache Subversion</p>
    </div>
    <div style={{ position: 'absolute', right: 150, top: 270 }}>
      <FramedImage src={svnLogo} alt="Apache Subversion logo" width={560} height={520} />
    </div>
    <div
      style={{
        position: 'absolute',
        left: 96,
        top: 585,
        width: 520,
        color: muted,
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '112px 1fr', columnGap: 16, fontSize: 25, lineHeight: 1.42 }}>
        <strong style={{ color: ink, fontWeight: 800, textAlign: 'left' }}>Nhóm 7:</strong>
        <div style={{ display: 'grid', gap: 2, textAlign: 'left' }}>
          <span>Lê Chí Công</span>
          <span>Nguyễn Mạnh Đức</span>
          <span>Nguyễn Việt Quang</span>
          <span>Phạm Văn Tấn</span>
          <span>Nguyễn Duy Mạnh</span>
        </div>
      </div>
    </div>
  </section>
);

const Agenda: Page = () => (
  <PageShell>
    <h1 style={{ ...titleStyle, fontSize: 176, width: 820 }}>Mục lục</h1>
    <div style={{ position: 'absolute', left: 820, top: 178, width: 860 }}>
      <div style={{ display: 'grid', gap: 26 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', alignItems: 'baseline' }}>
          <strong style={{ fontSize: 96, color: blue }}>01</strong>
          <span style={{ fontSize: 40, fontWeight: 800 }}>Tổng quan</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', alignItems: 'baseline' }}>
          <strong style={{ fontSize: 96, color: blue }}>02</strong>
          <span style={{ fontSize: 40, fontWeight: 800 }}>Thao tác cơ bản</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', alignItems: 'baseline' }}>
          <strong style={{ fontSize: 96, color: blue }}>03</strong>
          <span style={{ fontSize: 40, fontWeight: 800 }}>Branch & Tag</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', alignItems: 'baseline' }}>
          <strong style={{ fontSize: 96, color: blue }}>04</strong>
          <span style={{ fontSize: 40, fontWeight: 800 }}>Xử lý Conflict</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', alignItems: 'baseline' }}>
          <strong style={{ fontSize: 96, color: blue }}>05</strong>
          <span style={{ fontSize: 40, fontWeight: 800 }}>SVN vs Git</span>
        </div>
      </div>
    </div>
  </PageShell>
);

const SectionOverview: Page = () => <Divider chapter="01" title="Tổng quan" />;
SectionOverview.transition = breath;

const WhatIsSvn: Page = () => (
  <PageShell>
    <h1 style={{ ...titleStyle, fontSize: 138, width: 880 }}>SVN là gì?</h1>
    <div style={{ position: 'absolute', left: 126, right: 126, top: 390, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44 }}>
      <InfoBlock title="Khái niệm SVN">
        <p style={{ margin: 0, fontSize: 32, lineHeight: 1.45, color: ink, fontWeight: 700 }}>
          Apache Subversion là hệ thống quản lý phiên bản tập trung, dùng để lưu lịch sử thay đổi mã nguồn theo Revision.
        </p>
      </InfoBlock>
      <InfoBlock title="Vai trò trong phát triển phần mềm">
        <div style={{ display: 'grid', gap: 14, fontSize: 31, lineHeight: 1.35, color: ink, fontWeight: 700 }}>
          <div>Quản lý lịch sử thay đổi source code</div>
          <div>Đồng bộ mã nguồn giữa các thành viên</div>
          <div>Khôi phục dữ liệu khi xảy ra lỗi</div>
        </div>
      </InfoBlock>
    </div>
    <div style={{ position: 'absolute', left: 126, bottom: 138, display: 'flex', gap: 58 }}>
      <MiniIcon label="Theo dõi">
        <svg width="54" height="54" viewBox="0 0 54 54">
          <path d="M9 28h9l7-16 10 30 6-14h4" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        </svg>
      </MiniIcon>
      <MiniIcon label="Lưu trữ">
        <svg width="54" height="54" viewBox="0 0 54 54">
          <rect x="9" y="12" width="36" height="30" rx="5" fill="none" stroke={ink} strokeWidth="5" />
          <path d="M17 24h20M17 34h14" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        </svg>
      </MiniIcon>
      <MiniIcon label="Đồng bộ">
        <svg width="54" height="54" viewBox="0 0 54 54">
          <path d="M40 18a17 17 0 0 0-29 8M14 36a17 17 0 0 0 29-8" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
          <path d="M39 7v12H27M15 47V35h12" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        </svg>
      </MiniIcon>
    </div>
  </PageShell>
);

const CentralArchitecture: Page = () => (
  <PageShell>
    <h1 style={{ ...titleStyle, fontSize: 122, width: 760 }}>Kiến trúc tập trung</h1>
    <svg style={{ position: 'absolute', left: 200, top: 390 }} width="1160" height="260" viewBox="0 0 1160 260">
      <rect x="0" y="58" width="270" height="134" rx="36" fill="none" stroke={ink} strokeWidth="6" />
      <text x="135" y="138" textAnchor="middle" fontSize="42" fontWeight="800" fill={ink}>
        Client
      </text>
      <path d="M305 125H835" stroke={blue} strokeWidth="10" strokeLinecap="round" />
      <path d="M825 92l68 33-68 33" fill="none" stroke={blue} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="890" y="28" width="270" height="194" rx="38" fill={blue} stroke={ink} strokeWidth="6" />
      <text x="1025" y="116" textAnchor="middle" fontSize="42" fontWeight="900" fill={white}>
        Server
      </text>
      <text x="1025" y="164" textAnchor="middle" fontSize="30" fontWeight="700" fill={white}>
        Repository
      </text>
    </svg>
    <div style={{ position: 'absolute', left: 214, bottom: 120, width: 530, fontSize: 34, lineHeight: 1.5 }}>
      <strong>Working Copy</strong>
      <br />
      Nơi developer chỉnh sửa, kiểm thử và chuẩn bị commit.
    </div>
    <div style={{ position: 'absolute', right: 152, bottom: 120, width: 540, fontSize: 34, lineHeight: 1.5, textAlign: 'right' }}>
      <strong>Single Source of Truth</strong>
      <br />
      Repository trung tâm chứa source code, revision và lịch sử.
    </div>
  </PageShell>
);

const SectionCommands: Page = () => <Divider chapter="02" title="Thao tác cơ bản" />;
SectionCommands.transition = breath;

const CheckoutUpdate: Page = () => (
  <PageShell>
    <h1 style={{ ...titleStyle, fontSize: 104 }}>Checkout & Update</h1>
    <div style={{ position: 'absolute', left: 108, right: 108, top: 330, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 58 }}>
      <CommandCard
        title="Checkout"
        desc="Lấy source code lần đầu từ Repository về máy cá nhân để tạo Working Copy."
        code="svn checkout https://svn.example.com/project"
        accent={blue}
      />
      <CommandCard
        title="Update"
        desc="Đồng bộ thay đổi mới nhất từ Server trước khi tiếp tục chỉnh sửa hoặc commit."
        code="svn update"
        accent={green}
      />
    </div>
  </PageShell>
);

const CommitRevert: Page = () => (
  <PageShell>
    <h1 style={{ ...titleStyle, fontSize: 104 }}>Commit & Revert</h1>
    <div style={{ position: 'absolute', left: 108, right: 108, top: 330, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 58 }}>
      <CommandCard
        title="Commit"
        desc="Gửi thay đổi từ Working Copy lên Repository và tạo một Revision mới."
        code={'svn commit -m "Update login feature"'}
        accent={amber}
      />
      <CommandCard
        title="Revert"
        desc="Hủy thay đổi cục bộ chưa commit và đưa file về trạng thái ổn định."
        code="svn revert file_name"
        accent={red}
      />
    </div>
  </PageShell>
);

const WorkFlow: Page = () => (
  <PageShell>
    <h1 style={{ ...titleStyle, fontSize: 128 }}>Flow làm việc</h1>
    <div style={{ position: 'absolute', left: 168, top: 458, width: 1460, height: 130 }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 58, height: 6, background: ink }} />
      <div style={{ position: 'absolute', left: 0, top: 0, width: 240, textAlign: 'center' }}>
        <strong style={{ fontSize: 84, color: blue }}>01</strong>
        <div style={{ fontSize: 34, fontWeight: 800 }}>Checkout</div>
      </div>
      <div style={{ position: 'absolute', left: 400, top: 0, width: 240, textAlign: 'center' }}>
        <strong style={{ fontSize: 84, color: blue }}>02</strong>
        <div style={{ fontSize: 34, fontWeight: 800 }}>Modify</div>
      </div>
      <div style={{ position: 'absolute', left: 800, top: 0, width: 240, textAlign: 'center' }}>
        <strong style={{ fontSize: 84, color: blue }}>03</strong>
        <div style={{ fontSize: 34, fontWeight: 800 }}>Update</div>
      </div>
      <div style={{ position: 'absolute', left: 1200, top: 0, width: 260, textAlign: 'center' }}>
        <strong style={{ fontSize: 84, color: blue }}>04</strong>
        <div style={{ fontSize: 34, fontWeight: 800 }}>Commit</div>
      </div>
    </div>
    <p style={{ position: 'absolute', right: 122, bottom: 112, width: 730, fontSize: 36, lineHeight: 1.5, textAlign: 'right', color: muted }}>
      Update trước khi Commit giúp giảm khả năng ghi đè thay đổi của thành viên khác.
    </p>
  </PageShell>
);

const SectionBranchTag: Page = () => <Divider chapter="03" title="Branch & Tag" />;
SectionBranchTag.transition = breath;

const BranchTagIntro: Page = () => (
  <PageShell>
    <h1 style={{ ...titleStyle, fontSize: 118, width: 820 }}>
      Branch
      <br />
      & Tag
    </h1>
    <div
      style={{
        position: 'absolute',
        right: 108,
        top: 180,
        width: 760,
        height: 430,
        border: `3px solid ${ink}`,
        borderRadius: 32,
        overflow: 'hidden',
        background: '#F4F1EA',
      }}
    >
      <img src={branchTagVisual} alt="Sơ đồ branch và tag trong SVN" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </div>
    <p
      style={{
        position: 'absolute',
        left: 126,
        bottom: 120,
        width: 960,
        fontSize: 36,
        lineHeight: 1.5,
        color: muted,
        textAlign: 'left',
      }}
    >
      Trong quá trình phát triển phần mềm, việc quản lý mã nguồn không chỉ dừng lại ở lưu trữ lịch sử thay đổi mà còn cần hỗ trợ phát
      triển nhiều chức năng song song. SVN cung cấp hai cơ chế quan trọng là Branch và Tag để hỗ trợ quản lý phiên bản hiệu quả hơn.
    </p>
  </PageShell>
);

const BranchSlide: Page = () => (
  <PageShell>
    <h1 style={{ ...titleStyle, fontSize: 150 }}>Branch</h1>
    <svg style={{ position: 'absolute', left: 188, top: 362 }} width="1130" height="330" viewBox="0 0 1130 330">
      <path d="M0 230H1030" stroke={ink} strokeWidth="10" strokeLinecap="round" />
      <circle cx="180" cy="230" r="22" fill={blue} />
      <circle cx="480" cy="230" r="22" fill={blue} />
      <circle cx="790" cy="230" r="22" fill={blue} />
      <path d="M480 230C570 105 700 82 910 88" fill="none" stroke={blue} strokeWidth="10" strokeLinecap="round" />
      <circle cx="910" cy="88" r="22" fill={blue} />
      <text x="20" y="285" fontSize="34" fontWeight="800" fill={ink}>
        Trunk
      </text>
      <text x="732" y="48" fontSize="34" fontWeight="800" fill={blue}>
        Branch_LoginFeature
      </text>
    </svg>
    <p style={{ position: 'absolute', right: 112, bottom: 128, width: 620, fontSize: 36, lineHeight: 1.5, color: muted, textAlign: 'right' }}>
      Branch cho phép phát triển tính năng độc lập, sau đó Merge trở lại Trunk khi ổn định.
    </p>
  </PageShell>
);

const TagSlide: Page = () => (
  <PageShell>
    <h1 style={{ ...titleStyle, fontSize: 150 }}>Tag</h1>
    <svg style={{ position: 'absolute', left: 185, top: 390 }} width="1180" height="250" viewBox="0 0 1180 250">
      <path d="M0 120H1060" stroke={ink} strokeWidth="10" strokeLinecap="round" />
      <circle cx="130" cy="120" r="20" fill={blue} />
      <circle cx="430" cy="120" r="20" fill={blue} />
      <circle cx="730" cy="120" r="20" fill={blue} />
      <text x="130" y="178" textAnchor="middle" fontSize="32" fontWeight="800" fill={ink}>
        r100
      </text>
      <text x="430" y="178" textAnchor="middle" fontSize="32" fontWeight="800" fill={ink}>
        r101
      </text>
      <text x="730" y="178" textAnchor="middle" fontSize="32" fontWeight="800" fill={ink}>
        r102
      </text>
      <path d="M430 104L500 28H750L820 104Z" fill={blue} stroke={ink} strokeWidth="6" />
      <text x="660" y="78" textAnchor="middle" fontSize="34" fontWeight="900" fill={white}>
        Release_v1.0
      </text>
    </svg>
    <p style={{ position: 'absolute', right: 112, bottom: 128, width: 690, fontSize: 36, lineHeight: 1.5, color: muted, textAlign: 'right' }}>
      Tag đánh dấu một Revision ổn định, thường dùng cho release hoặc mốc quan trọng.
    </p>
  </PageShell>
);

const SectionConflict: Page = () => <Divider chapter="04" title="Xử lý Conflict" />;
SectionConflict.transition = breath;

const ConflictCause: Page = () => (
  <PageShell>
    <h1 style={{ ...titleStyle, fontSize: 118, width: 780 }}>Nguyên nhân Conflict</h1>
    <div style={{ position: 'absolute', left: 220, top: 450, display: 'flex', alignItems: 'center', gap: 96 }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 230, height: 230, borderRadius: 999, background: ink, color: white, display: 'grid', placeItems: 'center', fontSize: 86, fontWeight: 900 }}>
          A
        </div>
        <div style={{ fontSize: 32, fontWeight: 800, marginTop: 24 }}>Developer A</div>
      </div>
      <svg width="430" height="160" viewBox="0 0 430 160">
        <path d="M20 80H170" stroke={blue} strokeWidth="10" strokeLinecap="round" />
        <path d="M410 80H260" stroke={red} strokeWidth="10" strokeLinecap="round" />
        <path d="M170 25l92 55-92 55" fill="none" stroke={blue} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M260 25l-92 55 92 55" fill="none" stroke={red} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <text x="215" y="93" textAnchor="middle" fontSize="52" fontWeight="900" fill={ink}>
          !
        </text>
      </svg>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 230, height: 230, borderRadius: 999, background: blue, color: white, display: 'grid', placeItems: 'center', fontSize: 86, fontWeight: 900 }}>
          B
        </div>
        <div style={{ fontSize: 32, fontWeight: 800, marginTop: 24 }}>Developer B</div>
      </div>
    </div>
    <p style={{ position: 'absolute', right: 108, bottom: 96, width: 780, fontSize: 36, lineHeight: 1.5, color: muted, textAlign: 'right' }}>
      Hai người sửa cùng vị trí trong một file, một người commit trước, người còn lại chưa update phiên bản mới.
    </p>
  </PageShell>
);

const ResolveFlow: Page = () => (
  <PageShell>
    <h1 style={{ ...titleStyle, fontSize: 116 }}>Quy trình Resolve</h1>
    <div style={{ position: 'absolute', left: 118, right: 118, top: 360, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 48 }}>
      <div style={{ background: '#F4F1EA', border: `3px solid ${ink}`, borderRadius: 28, padding: 42, minHeight: 330 }}>
        <strong style={{ fontSize: 110, color: blue, fontFamily: 'var(--osd-font-display)' }}>01</strong>
        <h3 style={{ fontSize: 42, margin: '18px 0', fontWeight: 900 }}>Identify</h3>
        <p style={{ fontSize: 30, lineHeight: 1.45, color: muted }}>Đọc file .mine, .r120, .r121 để hiểu điểm khác biệt.</p>
      </div>
      <div style={{ background: '#F4F1EA', border: `3px solid ${ink}`, borderRadius: 28, padding: 42, minHeight: 330 }}>
        <strong style={{ fontSize: 110, color: blue, fontFamily: 'var(--osd-font-display)' }}>02</strong>
        <h3 style={{ fontSize: 42, margin: '18px 0', fontWeight: 900 }}>Resolve</h3>
        <p style={{ fontSize: 30, lineHeight: 1.45, color: muted }}>Chọn Mine, Theirs hoặc Merge để giữ logic đúng.</p>
      </div>
      <div style={{ background: '#F4F1EA', border: `3px solid ${ink}`, borderRadius: 28, padding: 42, minHeight: 330 }}>
        <strong style={{ fontSize: 110, color: blue, fontFamily: 'var(--osd-font-display)' }}>03</strong>
        <h3 style={{ fontSize: 42, margin: '18px 0', fontWeight: 900 }}>Mark Resolved</h3>
        <p style={{ fontSize: 30, lineHeight: 1.45, color: muted }}>Chạy resolved, sau đó commit lại phiên bản đã xử lý.</p>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 118, bottom: 96, width: 760 }}>
      <CodeBox>svn resolved UserService.java{'\n'}svn commit -m "Resolve conflict in UserService"</CodeBox>
    </div>
  </PageShell>
);

const SectionCompare: Page = () => <Divider chapter="05" title="SVN vs Git" />;
SectionCompare.transition = breath;

const SvnGitIntro: Page = () => (
  <PageShell>
    <h1 style={{ ...titleStyle, fontSize: 112, width: 740 }}>
      SVN vs Git
    </h1>
    <div
      style={{
        position: 'absolute',
        right: 108,
        top: 310,
        width: 760,
        height: 430,
        border: `3px solid ${ink}`,
        borderRadius: 32,
        overflow: 'hidden',
        background: '#F4F1EA',
      }}
    >
      <img src={svnGitVisual} alt="Minh họa SVN và Git" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </div>
    <div style={{ position: 'absolute', left: 126, top: 320, width: 620, display: 'grid', gap: 16 }}>
      <p style={{ margin: 0, fontSize: 32, lineHeight: 1.42, color: muted }}>
        Trong lĩnh vực phát triển phần mềm hiện nay, SVN và Git là hai hệ thống quản lý phiên bản phổ biến được sử dụng để quản lý
        source code và hỗ trợ làm việc nhóm.
      </p>
      <p style={{ margin: 0, fontSize: 32, lineHeight: 1.42, color: muted }}>
        Tuy nhiên, SVN sử dụng mô hình quản lý phiên bản tập trung (CVCS), trong khi Git hoạt động theo mô hình phân tán (DVCS).
      </p>
      
    </div>
  </PageShell>
);

const CompareTable: Page = () => (
  <PageShell>
    <h1 style={{ ...titleStyle, fontSize: 112 }}>SVN vs Git</h1>
    <div style={{ position: 'absolute', left: 108, right: 108, top: 282, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34 }}>
      <div style={{ background: blue, color: white, borderRadius: 30, padding: '36px 42px' }}>
        <h2 style={{ ...titleStyle, fontSize: 76 }}>SVN</h2>
        <p style={{ fontSize: 31, lineHeight: 1.55 }}>Tập trung trên một Repository Server</p>
        <p style={{ fontSize: 31, lineHeight: 1.55 }}>Commit trực tiếp lên Server</p>
        <p style={{ fontSize: 31, lineHeight: 1.55 }}>Offline hạn chế</p>
        <p style={{ fontSize: 31, lineHeight: 1.55 }}>Phân quyền thư mục chi tiết</p>
        <p style={{ fontSize: 31, lineHeight: 1.55 }}>Tốt với file Binary lớn</p>
        <p style={{ fontSize: 31, lineHeight: 1.55 }}>Branch/Merge khá nặng</p>
      </div>
      <div style={{ background: ink, color: white, borderRadius: 30, padding: '36px 42px' }}>
        <h2 style={{ ...titleStyle, fontSize: 76 }}>Git</h2>
        <p style={{ fontSize: 31, lineHeight: 1.55 }}>Mỗi máy là một Repository độc lập</p>
        <p style={{ fontSize: 31, lineHeight: 1.55 }}>Commit local trước khi Push</p>
        <p style={{ fontSize: 31, lineHeight: 1.55 }}>Offline rất tốt</p>
        <p style={{ fontSize: 31, lineHeight: 1.55 }}>Phân quyền chủ yếu theo repo</p>
        <p style={{ fontSize: 31, lineHeight: 1.55 }}>Không tối ưu cho Binary lớn</p>
        <p style={{ fontSize: 31, lineHeight: 1.55 }}>Branch/Merge nhanh và linh hoạt</p>
      </div>
    </div>
  </PageShell>
);

const Closing: Page = () => (
  <section style={{ ...fill, background: paper, color: ink, padding: 108 }}>
    <Badge />
    <blockquote style={{ ...titleStyle, fontSize: 112, width: 1180, margin: 0 }}>
      SVN vẫn có giá trị khi dự án cần kiểm soát tập trung.
    </blockquote>
    <div style={{ position: 'absolute', right: 108, top: 420 }}>
      <OrganicImage src={closingVisual} alt="Minh họa SVN" width={470} height={380} fit="cover" />
    </div>
    <div style={{ position: 'absolute', left: 116, bottom: 128, display: 'grid', gap: 22, fontSize: 36, fontWeight: 800 }}>
      <div>01 · Dễ quản lý dữ liệu và quyền truy cập</div>
      <div>02 · Phù hợp hệ thống legacy, nhóm nhỏ, file binary</div>
      <div>03 · Git mạnh hơn cho DevOps và phát triển phân tán</div>
    </div>
    
  </section>
);

const Thanks: Page = () => (
  <section
    style={{
      ...fill,
      background: paper,
      color: ink,
      display: 'grid',
      placeItems: 'center',
      padding: 120,
      textAlign: 'center',
    }}
  >
    <Badge />
    <div style={{ position: 'absolute', inset: 92, border: `3px solid ${ink}`, borderRadius: 38 }} />
    <h1 style={{ ...titleStyle, fontSize: 128, maxWidth: 1280 }}>
      Cảm ơn thầy cô
      <br />
      và các bạn đã lắng nghe!
    </h1>
    <div style={{ position: 'absolute', left: 150, bottom: 116, width: 280, height: 16, background: blue }} />
    <div style={{ position: 'absolute', right: 150, top: 146, width: 120, height: 120, border: `3px solid ${blue}`, borderRadius: 999 }} />
  </section>
);

export const meta: SlideMeta = {
  title: 'Tìm hiểu SVN',
  createdAt: '2026-05-27T02:21:48.317Z',
};

export default [
  Cover,
  Agenda,
  SectionOverview,
  WhatIsSvn,
  CentralArchitecture,
  SectionCommands,
  CheckoutUpdate,
  CommitRevert,
  WorkFlow,
  SectionBranchTag,
  BranchTagIntro,
  BranchSlide,
  TagSlide,
  SectionConflict,
  ConflictCause,
  ResolveFlow,
  SectionCompare,
  SvnGitIntro,
  CompareTable,
  Closing,
  Thanks,
] satisfies Page[];
