import {
  toastOverview,
  toastSamples,
  toastParams,
  type ToastKind,
} from '@/content/toast';

/* ---------- 18×18 图标 ---------- */

function FailIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx={9} cy={9} r={7.5} stroke="#FFFFFF" strokeWidth="1.5" />
      <path
        d="M6.5 6.5L11.5 11.5M11.5 6.5L6.5 11.5"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SuccessIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx={9} cy={9} r={7.5} stroke="#FFFFFF" strokeWidth="1.5" />
      <path
        d="M5.5 9L8 11.5L12.5 7"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LoadingIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx={9} cy={9} r={7.5} stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
      <path
        d="M16.5 9A7.5 7.5 0 0 0 9 1.5"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function iconFor(kind: ToastKind) {
  if (kind === 'fail') return <FailIcon />;
  if (kind === 'success') return <SuccessIcon />;
  if (kind === 'loading') return <LoadingIcon />;
  return null;
}

/* ---------- Toast 本体（真实尺寸 1:1） ---------- */

function Toast({ kind, text }: { kind: ToastKind; text: string }) {
  const multiline = kind === 'text-multiline';
  const ellipsis = kind === 'long';
  const icon = iconFor(kind);

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: icon ? '4px' : 0,
        maxWidth: multiline ? '263px' : undefined,
        padding: '8px 12px',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: '8px',
      }}
    >
      {icon}
      <span
        style={{
          color: '#FFFFFF',
          fontSize: '14px',
          lineHeight: '20px',
          fontWeight: 400,
          whiteSpace: multiline ? 'pre-wrap' : 'nowrap',
          textAlign: multiline ? 'center' : 'left',
          ...(ellipsis
            ? { width: '208px', overflow: 'hidden', textOverflow: 'ellipsis' }
            : null),
        }}
      >
        {text}
      </span>
    </div>
  );
}

/** 生成可直接在项目中引用的 Toast CSS */
const toastCss = [
  '/* Yinke UI system · Toast / 轻提示 */',
  '/* 由 Toast 规范页导出，引入后使用 .yinke-toast 类 */',
  '',
  '.yinke-toast {',
  '  position: fixed;',
  '  top: 50%;',
  '  left: 50%;',
  '  transform: translate(-50%, -50%);',
  '  z-index: 9999;',
  '  display: inline-flex;',
  '  align-items: center;',
  '  gap: 4px;',
  '  padding: 8px 12px;',
  '  border-radius: 8px;',
  '  background-color: rgba(0, 0, 0, 0.6);',
  '  color: #FFFFFF;',
  '  font-size: 14px;',
  '  line-height: 20px;',
  '  font-weight: 400;',
  '  white-space: nowrap;',
  '}',
  '',
  '/* 图标 18 × 18，与文字间距 4px */',
  '.yinke-toast svg {',
  '  width: 18px;',
  '  height: 18px;',
  '  flex-shrink: 0;',
  '}',
  '',
  '/* 纯文本长文案：折行、居中 */',
  '.yinke-toast--multiline {',
  '  max-width: 263px;',
  '  white-space: pre-wrap;',
  '  text-align: center;',
  '}',
  '',
  '/* 带图标长文案：单行省略 */',
  '.yinke-toast--ellipsis > span {',
  '  width: 208px;',
  '  overflow: hidden;',
  '  text-overflow: ellipsis;',
  '  white-space: nowrap;',
  '}',
  '',
].join('\n');

/** 轻提示规范页 — 面向开发：示例 + 参数 */
export function ToastSection() {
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
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h1
            style={{
              color: '#181819',
              fontSize: '28px',
              lineHeight: '40px',
              fontWeight: 600,
              margin: 0,
            }}
          >
            {toastOverview.title}
          </h1>
          <p
            style={{
              color: '#5C647A',
              fontSize: '14px',
              lineHeight: '22px',
              fontWeight: 400,
              margin: 0,
            }}
          >
            {toastOverview.description}
          </p>
        </div>
        <a
          className="download-button"
          href={`data:text/css;charset=utf-8,${encodeURIComponent(toastCss)}`}
          download="yinke-toast.css"
          style={{
            flexShrink: 0,
            padding: '10px 20px',
            color: '#FFFFFF',
            fontSize: '14px',
            lineHeight: '21px',
            fontWeight: 500,
            borderRadius: '8px',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          下载 Toast 代码
        </a>
      </div>

      {/* 示例 */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h2 style={{ color: '#121736', fontSize: '20px', lineHeight: '26px', fontWeight: 600, margin: 0 }}>
          示例
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {toastSamples.map((sample) => (
            <div
              key={sample.kind}
              style={{
                backgroundColor: '#F4F4F7',
                borderRadius: '12px',
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: '24px',
              }}
            >
              <div
                style={{
                  width: '300px',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  minHeight: '56px',
                }}
              >
                <Toast kind={sample.kind} text={sample.text} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 }}>
                <span style={{ color: '#121736', fontSize: '14px', lineHeight: '20px', fontWeight: 600 }}>
                  {sample.title}
                </span>
                <span style={{ color: '#5C647A', fontSize: '13px', lineHeight: '20px', fontWeight: 400 }}>
                  {sample.note}
                </span>
              </div>
              <span
                style={{
                  flexShrink: 0,
                  color: '#5C647A',
                  fontSize: '13px',
                  lineHeight: '20px',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                {sample.size}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 参数 */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h2 style={{ color: '#121736', fontSize: '20px', lineHeight: '26px', fontWeight: 600, margin: 0 }}>
          参数
        </h2>
        <div style={{ overflow: 'hidden', border: '1px solid #E5E5EA', borderRadius: '12px' }}>
          {toastParams.map((param, i) => (
            <div
              key={param.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px 24px',
                gap: '24px',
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
