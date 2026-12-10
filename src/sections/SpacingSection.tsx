import { spacingOverview, spacingRows } from '@/content/spacing';

/**
 * 间距规范表，1:1 复刻 Figma GEAK NAS DS_Mobile 设计稿
 */

/** 生成可直接在项目中引用的间距 CSS */
function buildSpacingCss() {
  const lines = [
    '/* Yinke UI system · 间距规范 */',
    '/* 由间距规范页导出，引入后可通过 var(--space-n) 引用 */',
    '',
    ':root {',
  ];
  spacingRows.forEach((row) => {
    lines.push(`  /* ${row.multiplier.replace(' ', '')} · ${row.usage} */`);
    lines.push(`  --space-${row.px / 4}: ${row.px}px;`);
  });
  lines.push('}');
  lines.push('');
  return lines.join('\n');
}

const spacingCss = buildSpacingCss();

export function SpacingSection() {
  return (
    <div style={{ padding: '56px 44px 64px', backgroundColor: '#FFFFFF', minHeight: '100vh' }}>
      {/* 概览区 */}
      <section
        style={{
          backgroundColor: 'var(--color-surface)',
          padding: '0 0 48px',
          borderRadius: '12px',
        }}
      >
        {/* 标题与描述 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '24px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h1
              style={{
                color: 'var(--color-spacing-text)',
                fontSize: '36px',
                lineHeight: '54px',
                fontWeight: 600,
                margin: 0,
              }}
            >
              {spacingOverview.title}
            </h1>
            <p
              style={{
                color: 'var(--color-spacing-text-muted)',
                fontSize: '18px',
                lineHeight: '27px',
                fontWeight: 400,
                margin: 0,
              }}
            >
              {spacingOverview.description}
            </p>
          </div>
          <a
            href={`data:text/css;charset=utf-8,${encodeURIComponent(spacingCss)}`}
            download="yinke-spacing.css"
            className="download-button"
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
            下载间距代码
          </a>
        </div>

        {/* 概览指标卡片 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '16px',
            marginTop: '24px',
          }}
        >
          {spacingOverview.metrics.map((m) => (
            <div
              key={m.label}
              style={{
                backgroundColor: 'var(--color-spacing-surface)',
                padding: '20px 24px',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <span
                style={{
                  color: 'var(--color-spacing-text-muted)',
                  fontSize: '12px',
                  lineHeight: '18px',
                  fontWeight: 400,
                }}
              >
                {m.label}
              </span>
              <span
                style={{
                  color: 'var(--color-spacing-text)',
                  fontSize: '16px',
                  lineHeight: '24px',
                  fontWeight: 500,
                }}
              >
                {m.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 参数表 */}
      <section
        style={{
          marginTop: '24px',
        }}
      >
        {/* 表头 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '240px 120px 120px 516px',
            gap: '16px',
            backgroundColor: 'var(--color-spacing-surface)',
            height: '54px',
            padding: '0 24px',
            alignItems: 'center',
          }}
        >
          <HeaderCell>间距示意</HeaderCell>
          <HeaderCell>间距值</HeaderCell>
          <HeaderCell>基础倍数</HeaderCell>
          <HeaderCell>使用场景</HeaderCell>
        </div>

        {/* 分组标题 */}
        <div
          style={{
            height: '72px',
            display: 'flex',
            alignItems: 'center',
            padding: '0 24px',
          }}
        >
          <span
            style={{
              color: 'var(--color-spacing-accent)',
              fontSize: '16px',
              lineHeight: '24px',
              fontWeight: 500,
            }}
          >
            01  常用间距 · Spacing
          </span>
        </div>

        {/* 数据行 */}
        {spacingRows.map((row) => (
          <div key={row.px}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '240px 120px 120px 516px',
                gap: '16px',
                height: '96px',
                padding: '0 24px',
                alignItems: 'center',
              }}
            >
              {/* 间距示意（间距条 + 数值） */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                }}
              >
                {/* 间距条容器 240×48 */}
                <div
                  style={{
                    width: '240px',
                    height: '48px',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '160px',
                      height: `${row.px}px`,
                      backgroundColor: 'var(--color-spacing-accent)',
                    }}
                  />
                </div>
              </div>
              {/* 间距值 */}
              <ValueCell>{row.px}px</ValueCell>
              {/* 基础倍数 */}
              <MutedCell>{row.multiplier}</MutedCell>
              {/* 使用场景 */}
              <MutedCell>{row.usage}</MutedCell>
            </div>
            {/* 分隔线 */}
            <div
              style={{
                height: '1px',
                backgroundColor: 'var(--color-spacing-divider)',
              }}
            />
          </div>
        ))}
      </section>
    </div>
  );
}

/** 表头单元格 — 灰色 12px Medium */
function HeaderCell({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        color: 'var(--color-spacing-text-muted)',
        fontSize: '12px',
        lineHeight: '18px',
        fontWeight: 500,
      }}
    >
      {children}
    </span>
  );
}

/** 深色值单元格 — 14px Medium */
function ValueCell({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        color: 'var(--color-spacing-text)',
        fontSize: '14px',
        lineHeight: '21px',
        fontWeight: 500,
      }}
    >
      {children}
    </span>
  );
}

/** 灰色说明单元格 — 14px Regular */
function MutedCell({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        color: 'var(--color-spacing-text-muted)',
        fontSize: '14px',
        lineHeight: '21px',
        fontWeight: 400,
      }}
    >
      {children}
    </span>
  );
}
