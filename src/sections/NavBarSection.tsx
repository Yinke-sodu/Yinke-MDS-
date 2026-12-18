import {
  navBarOverview,
  navBarPairs,
  navBarParams,
  navBarVariants,
  type NavBarExample,
} from '@/content/navbar';

/** 导航栏控件规范 — 面向开发：示例 + 参数 */
export function NavBarSection() {
  return (
    <div
      style={{
        padding: '56px 44px 88px',
        backgroundColor: '#FFFFFF',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        gap: '48px',
      }}
    >
      {/* 标题 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h1
          style={{
            color: '#181819',
            fontSize: '36px',
            lineHeight: '54px',
            fontWeight: 600,
            margin: 0,
          }}
        >
          {navBarOverview.title}
        </h1>
        <p
          style={{
            color: '#5C647A',
            fontSize: '18px',
            lineHeight: '29.7px',
            fontWeight: 300,
            margin: 0,
          }}
        >
          {navBarOverview.description}
        </p>
        <div style={{ height: '1px', backgroundColor: '#E1E5EB', width: '100%' }} />
      </div>

      {/* 示例 */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h2 style={{ color: '#121736', fontSize: '20px', lineHeight: '26px', fontWeight: 600, margin: 0 }}>
          示例
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {navBarPairs.map((pair, idx) => (
            <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {pair.map((ex) => (
                <NavBarCard key={ex.key} example={ex} />
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 变体差异 */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h2 style={{ color: '#121736', fontSize: '20px', lineHeight: '26px', fontWeight: 600, margin: 0 }}>
          变体差异
        </h2>
        <div style={{ overflow: 'hidden', border: '1px solid #E5E5EA', borderRadius: '12px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '24px',
              height: '40px',
              padding: '0 20px',
              backgroundColor: '#F4F4F7',
              color: '#5C647A',
              fontSize: '13px',
              lineHeight: '20px',
            }}
          >
            <span style={{ width: '180px', flexShrink: 0 }}>变体</span>
            <span style={{ width: '96px', flexShrink: 0 }}>尺寸</span>
            <span style={{ width: '170px', flexShrink: 0 }}>左侧</span>
            <span style={{ width: '170px', flexShrink: 0 }}>右侧</span>
            <span style={{ flex: 1 }}>用途</span>
          </div>
          {navBarVariants.map((row, i) => (
            <div
              key={row.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '24px',
                minHeight: '44px',
                padding: '10px 20px',
                borderTop: '1px solid #E5E5EA',
                fontSize: '14px',
                lineHeight: '20px',
              }}
            >
              <span style={{ width: '180px', flexShrink: 0, color: '#121736', fontWeight: 500 }}>
                {row.name}
              </span>
              <span style={{ width: '96px', flexShrink: 0, color: '#5C647A', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
                {row.size}
              </span>
              <span style={{ width: '170px', flexShrink: 0, color: '#121736' }}>{row.left}</span>
              <span style={{ width: '170px', flexShrink: 0, color: '#121736' }}>{row.right}</span>
              <span style={{ flex: 1, color: '#5C647A' }}>{row.useCase}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 通用参数 */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h2 style={{ color: '#121736', fontSize: '20px', lineHeight: '26px', fontWeight: 600, margin: 0 }}>
          通用参数
        </h2>
        <div style={{ overflow: 'hidden', border: '1px solid #E5E5EA', borderRadius: '12px' }}>
          {navBarParams.map((param, i) => (
            <div
              key={param.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '24px',
                padding: '12px 20px',
                borderTop: i === 0 ? 'none' : '1px solid #E5E5EA',
              }}
            >
              <span
                style={{
                  width: '160px',
                  flexShrink: 0,
                  color: '#5C647A',
                  fontSize: '13px',
                  lineHeight: '20px',
                }}
              >
                {param.name}
              </span>
              <span style={{ color: '#121736', fontSize: '14px', lineHeight: '20px', fontWeight: 500 }}>
                {param.value}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/** 单个导航栏示例：名称 + 尺寸 + 1:1 预览 + 用途 */
function NavBarCard({ example }: { example: NavBarExample }) {
  return (
    <div
      style={{
        backgroundColor: '#F4F4F7',
        borderRadius: '16px',
        padding: '16px 24px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ color: '#121736', fontSize: '14px', lineHeight: '20px', fontWeight: 600 }}>
          {example.title}
        </span>
        <span
          style={{
            color: '#5C647A',
            fontSize: '13px',
            lineHeight: '20px',
            fontFamily: 'var(--font-mono)',
          }}
        >
          {example.size}
        </span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <NavBarPreview example={example} />
      </div>
      <span style={{ color: '#5C647A', fontSize: '13px', lineHeight: '20px' }}>
        {example.useCase}
      </span>
    </div>
  );
}

/** 375×44 或 375×60 的导航栏预览，精确还原 Figma 6 种实例 */
function NavBarPreview({ example }: { example: NavBarExample }) {
  const h = example.height;

  return (
    <div
      style={{
        width: '375px',
        height: `${h}px`,
        backgroundColor: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid #E5E5E5',
      }}
    >
      {/* 返回图标（除 D 取消/保存和 F 浮层外都有） */}
      {example.hasBack && (
        <div
          style={{
            position: 'absolute',
            left: '16px',
            top: '10px',
            width: '24px',
            height: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ChevronLeft />
        </div>
      )}

      {/* 左侧取消文字（D 类型） */}
      {example.rightAction?.type === 'text-save-cancel' && (
        <span
          style={{
            position: 'absolute',
            left: '16px',
            top: '12px',
            fontSize: '14px',
            lineHeight: '20px',
            fontWeight: 400,
            color: '#A4A3AA',
          }}
        >
          取消
        </span>
      )}

      {/* 标题（相对整栏居中） */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: h === 60 ? '24px' : '10px',
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontSize: '18px',
            lineHeight: '24px',
            fontWeight: h === 60 ? 600 : 500,
            color: example.rightAction?.type === 'icon-close' ? '#323233' : '#191919',
          }}
        >
          {example.titleText}
        </span>
      </div>

      {/* 右侧各种操作 */}
      <RightAction action={example.rightAction} />
    </div>
  );
}

function RightAction({ action }: { action?: NavBarExample['rightAction'] }) {
  if (!action) return null;

  switch (action.type) {
    case 'circle-plus':
      return (
        <div
          style={{
            position: 'absolute',
            right: '16px',
            top: '10px',
            width: '24px',
            height: '24px',
          }}
        >
          <CirclePlus />
        </div>
      );
    case 'text-close':
      return (
        <span
          style={{
            position: 'absolute',
            right: '15px',
            top: '12px',
            fontSize: '14px',
            lineHeight: '20px',
            fontWeight: 400,
            color: '#A4A3AA',
          }}
        >
          关闭
        </span>
      );
    case 'capsule':
      return (
        <div
          style={{
            position: 'absolute',
            right: '6px',
            top: '6px',
            width: '43px',
            height: '32px',
            borderRadius: '25px',
            border: '0.5px solid rgba(151,151,151,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2px',
          }}
        >
          <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MoreIcon />
          </div>
        </div>
      );
    case 'text-save-cancel':
      return (
        <span
          style={{
            position: 'absolute',
            right: '15px',
            top: '12px',
            fontSize: '14px',
            lineHeight: '20px',
            fontWeight: 400,
            color: '#3379FF',
          }}
        >
          保存
        </span>
      );
    case 'icon-group':
      return (
        <div
          style={{
            position: 'absolute',
            right: '16px',
            top: '10px',
            width: '24px',
            height: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <GridIcon />
        </div>
      );
    case 'icon-close':
      return (
        <div
          style={{
            position: 'absolute',
            right: '16px',
            top: '16px',
            width: '20px',
            height: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CloseIcon />
        </div>
      );
    default:
      return null;
  }
}

/* ===== 图标：全部用内联 SVG，严格 1.5 线宽 ===== */

function ChevronLeft() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M15 6 9 12l6 6"
        stroke="#181819"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CirclePlus() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="#181819" strokeWidth="1.5" />
      <path d="M12 8v8M8 12h8" stroke="#181819" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M1 1l10 10M11 1 1 11" stroke="#C8C9CC" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="6" cy="12" r="1.5" fill="#000000" />
      <circle cx="12" cy="12" r="1.5" fill="#000000" />
      <circle cx="18" cy="12" r="1.5" fill="#000000" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="8" height="8" rx="1.5" stroke="#181819" strokeWidth="1.5" />
      <rect x="13" y="3" width="8" height="8" rx="1.5" stroke="#181819" strokeWidth="1.5" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" stroke="#181819" strokeWidth="1.5" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" stroke="#181819" strokeWidth="1.5" />
    </svg>
  );
}
