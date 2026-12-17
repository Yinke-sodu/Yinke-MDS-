import { Section } from '@/components/Section';
import { radiusTokens, shadowTokens } from '@/content/shape';
import { siteContent } from '@/content/site';
import { cssVar } from '@/lib/tokens';

/** 阴影取值与 tokens.css 保持一致 */
const shadowValues: Record<string, string> = {
  '--shadow-sm': '0 1px 2px rgb(18 23 54 / 0.05)',
  '--shadow-md': '0 8px 24px -12px rgb(18 23 54 / 0.08)',
  '--shadow-lg': '0 24px 48px -24px rgb(18 23 54 / 0.12)',
};

/** 生成可直接在项目中引用的圆角与阴影 CSS */
function buildShapeCss() {
  const lines = [
    '/* Yinke UI system · 圆角与阴影 */',
    '/* 由圆角与阴影规范页导出，引入后可通过 var(--radius-*) / var(--shadow-*) 引用 */',
    '',
    ':root {',
  ];
  radiusTokens.forEach((radius) => {
    lines.push(`  /* ${radius.description} */`);
    lines.push(`  ${radius.token}: ${radius.value};`);
  });
  shadowTokens.forEach((shadow) => {
    lines.push(`  /* ${shadow.description} */`);
    lines.push(`  ${shadow.token}: ${shadowValues[shadow.token]};`);
  });
  lines.push('}');
  lines.push('');
  return lines.join('\n');
}

const shapeCss = buildShapeCss();

/** 章节标题 — 28 / 35 Semibold */
function GroupTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3
      style={{
        color: '#121736',
        fontSize: '28px',
        lineHeight: '35px',
        fontWeight: 630,
        margin: 0,
      }}
    >
      {children}
    </h3>
  );
}

/** 形状区块，展示圆角与阴影 token 的实际效果 */
export function ShapeSection() {
  const copy = siteContent.sections.shape;

  return (
    <Section
      id="shape"
      title={copy.title}
      description={copy.description}
      download={{
        label: '下载形状代码',
        filename: 'yinke-shape.css',
        content: shapeCss,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '56px' }}>
        {/* 圆角规范 */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <GroupTitle>圆角规范</GroupTitle>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '12px',
            }}
          >
            {radiusTokens.map((radius) => {
              const size = parseFloat(radius.value);
              const marker = size * 2;
              return (
                <div
                  key={radius.token}
                  style={{
                    backgroundColor: '#F4F4F7',
                    borderRadius: '16px',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '28px',
                  }}
                >
                  {/* 圆角示例 + 虚线定位标记 */}
                  <div style={{ position: 'relative', width: '180px', height: '180px' }}>
                    <div
                      style={{
                        width: '180px',
                        height: '180px',
                        backgroundColor: '#FFFFFF',
                        borderRadius: cssVar(radius.token),
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: `${marker}px`,
                        height: `${marker}px`,
                        borderRadius: '50%',
                        backgroundColor: 'rgba(255, 0, 0, 0.11)',
                        border: '1px dashed #FF0000',
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ color: '#000000', fontSize: '18px', lineHeight: '24px', fontWeight: 600 }}>
                      {radius.name}
                    </span>
                    <span style={{ color: '#000000', fontSize: '14px', lineHeight: '20px', fontWeight: 400 }}>
                      {radius.description}
                    </span>
                    <span style={{ color: '#000000', fontSize: '14px', lineHeight: '20px', fontWeight: 400 }}>
                      {radius.token} · {radius.value}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 阴影规范 */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <GroupTitle>阴影规范</GroupTitle>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '12px',
            }}
          >
            {shadowTokens.map((shadow) => (
              <div
                key={shadow.token}
                style={{
                  backgroundColor: '#F4F4F7',
                  borderRadius: '16px',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  boxShadow: cssVar(shadow.token),
                }}
              >
                <span style={{ color: '#000000', fontSize: '18px', lineHeight: '24px', fontWeight: 600 }}>
                  {shadow.name}
                </span>
                <span style={{ color: '#000000', fontSize: '14px', lineHeight: '20px', fontWeight: 400 }}>
                  {shadow.description}
                </span>
                <span style={{ color: '#000000', fontSize: '14px', lineHeight: '20px', fontWeight: 400 }}>
                  {shadow.token} · {shadowValues[shadow.token]}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Section>
  );
}
