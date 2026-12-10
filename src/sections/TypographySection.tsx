'use client';

import { useState } from 'react';
import { typographyOverview, typeGroups, type TypeStyle } from '@/content/typography';

/** 生成单个字体样式的 CSS 规则 */
function buildStyleRule(style: TypeStyle) {
  const className = style.name.split('/').pop()?.toLowerCase() ?? style.name;
  return [
    `.type-${className} {`,
    '  font-family: var(--font-sans);',
    `  font-size: ${style.fontSize}px;`,
    `  line-height: ${style.lineHeight}px;`,
    `  font-weight: ${fontWeightValue(style.fontWeight)};`,
    `  letter-spacing: ${style.letterSpacing === '0%' ? '0' : style.letterSpacing};`,
    '}',
  ].join('\n');
}

/** 生成可直接在项目中引用的字体样式 CSS */
function buildTypographyCss() {
  const lines = [
    '/* Yinke UI system · 字体规范 */',
    '/* 由字体规范页导出，引入后可直接使用 .type-* 类 */',
    '',
    ':root {',
    '  --font-sans: "MiSans VF", "MiSans", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif;',
    '  --font-mono: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;',
    '  --font-weight-normal: 400;',
    '  --font-weight-medium: 500;',
    '  --font-weight-semibold: 600;',
    '}',
    '',
  ];

  typeGroups.forEach((group) => {
    lines.push(`/* ${group.index} ${group.label} · ${group.englishLabel} */`);
    group.styles.forEach((style) => {
      lines.push(buildStyleRule(style));
      lines.push('');
    });
  });

  return lines.join('\n');
}

const typographyCss = buildTypographyCss();

/** 字体规范表，1:1 复刻 Figma GEAK NAS DS_Mobile 设计稿 */
export function TypographySection() {
  const [toast, setToast] = useState<string | null>(null);

  /** 点击样式行复制对应 CSS */
  const copyStyle = async (style: TypeStyle) => {
    const className = style.name.split('/').pop()?.toLowerCase() ?? style.name;
    try {
      await navigator.clipboard.writeText(buildStyleRule(style));
      setToast(`已复制 .type-${className}`);
      setTimeout(() => setToast(null), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div style={{ padding: '56px 44px 64px', backgroundColor: '#FFFFFF', minHeight: '100vh' }}>
      {/* 复制成功提示 */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            top: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#181819',
            color: '#FFFFFF',
            fontSize: '13px',
            lineHeight: '20px',
            padding: '8px 16px',
            borderRadius: '8px',
            zIndex: 1000,
            pointerEvents: 'none',
          }}
        >
          {toast}
        </div>
      )}
      {/* 主标题区 */}
      <div className="mb-8 flex items-start justify-between gap-6">
        <div>
          <h1
            style={{
              color: 'var(--color-typo-text)',
              fontSize: '36px',
              lineHeight: '54px',
              fontWeight: 600,
            }}
          >
            字体规范表
          </h1>
          <p
            className="mt-2"
            style={{
              color: 'var(--color-typo-text-muted)',
              fontSize: '18px',
              lineHeight: '27px',
              fontWeight: 400,
            }}
          >
            {typographyOverview.sourceNote}
          </p>
        </div>
        <a
          href={`data:text/css;charset=utf-8,${encodeURIComponent(typographyCss)}`}
          download="yinke-typography.css"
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
          下载字体代码
        </a>
      </div>

      {/* 概览指标卡片组 — 3 张，间距 16px */}
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:gap-4">
        <OverviewCard
          label="原字体家族"
          value={typographyOverview.fontFamily}
        />
        <OverviewCard
          label="样式总数"
          value={typographyOverview.styleCount}
        />
        <OverviewCard
          label="原字重范围"
          value={typographyOverview.weightRange}
        />
      </div>

      {/* 样式参数表 — 精确复刻 Figma 列宽 */}
      <div>
        {/* 表头 — 浅灰背景，54px 高，垂直居中 */}
        <div
          className="grid items-center"
          style={{
            gridTemplateColumns: '420px 220px 140px 120px 1fr',
            gap: '16px',
            backgroundColor: 'var(--color-typo-surface)',
            height: '54px',
            padding: '0 24px',
          }}
        >
          <HeaderCell>替代字体预览</HeaderCell>
          <HeaderCell>原字体</HeaderCell>
          <HeaderCell>原字重</HeaderCell>
          <HeaderCell>字号</HeaderCell>
          <HeaderCell align="right">行高</HeaderCell>
        </div>

        {/* 分组 + 样式行 */}
        {typeGroups.map((group) => (
          <div key={group.index}>
            {/* 分组标题行 — 蓝色文字，72px 高，垂直居中 */}
            <div
              style={{
                height: '72px',
                display: 'flex',
                alignItems: 'center',
                padding: '0 24px',
              }}
            >
              <p
                style={{
                  color: 'var(--color-typo-accent)',
                  fontSize: '16px',
                  lineHeight: '24px',
                  fontWeight: 500,
                }}
              >
                {group.index} &nbsp; {group.label} &nbsp;·&nbsp;{' '}
                {group.englishLabel}
              </p>
            </div>

            {/* 分隔线 */}
            <div
              style={{
                height: '1px',
                backgroundColor: 'var(--color-typo-divider)',
              }}
            />

            {/* 样式数据行 — 96px 高 */}
            {group.styles.map((style) => (
              <div key={style.name}>
                <div
                  className="grid items-center"
                  onClick={() => copyStyle(style)}
                  style={{
                    gridTemplateColumns: '420px 220px 140px 120px 1fr',
                    gap: '16px',
                    height: '96px',
                    padding: '0 24px',
                    cursor: 'pointer',
                    transition: 'background-color 150ms',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F9F9FB')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  {/* 替代字体预览 — 使用精确字号、行高、字重 */}
                  <span
                    style={{
                      color: 'var(--color-typo-text)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: `${style.fontSize}px`,
                      lineHeight: `${style.lineHeight}px`,
                      fontWeight: fontWeightValue(style.fontWeight),
                    }}
                  >
                    {style.sample}
                  </span>

                  {/* 原字体 — 灰色 14px */}
                  <DataCell muted>{style.fontFamily}</DataCell>
                  {/* 原字重 — 灰色 14px */}
                  <DataCell muted>{style.fontWeight}</DataCell>
                  {/* 字号 — 深色 14px */}
                  <DataCell>{style.fontSize} px</DataCell>
                  {/* 行高 — 深色 14px，右对齐 */}
                  <DataCell align="right">{style.lineHeight} px</DataCell>
                </div>

                {/* 行间分隔线 */}
                <div
                  style={{
                    height: '1px',
                    backgroundColor: 'var(--color-typo-divider)',
                  }}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** 概览指标卡片 — Figma 精确尺寸：480px 宽、92px 高、圆角 13px、padding 20/24px */
function OverviewCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div
      className="flex-1"
      style={{
        backgroundColor: 'var(--color-typo-surface)',
        borderRadius: 'var(--color-typo-radius)',
        padding: '20px 24px',
      }}
    >
      <p
        style={{
          color: 'var(--color-typo-text-muted)',
          fontSize: '12px',
          lineHeight: '18px',
          fontWeight: 400,
        }}
      >
        {label}
      </p>
      <p
        className="mt-[10px]"
        style={{
          color: 'var(--color-typo-text)',
          fontSize: '16px',
          lineHeight: '24px',
          fontWeight: 500,
        }}
      >
        {value}
      </p>
    </div>
  );
}

/** 表头单元格 — 灰色 12px Medium，可选右对齐 */
function HeaderCell({
  children,
  align,
}: {
  children: React.ReactNode;
  align?: 'right';
}) {
  return (
    <span
      style={{
        color: 'var(--color-typo-text-muted)',
        fontSize: '12px',
        lineHeight: '18px',
        fontWeight: 500,
        textAlign: align,
        display: align ? 'block' : undefined,
      }}
    >
      {children}
    </span>
  );
}

/** 数据单元格 — 14px Regular，可选灰色和右对齐 */
function DataCell({
  children,
  muted,
  align,
}: {
  children: React.ReactNode;
  muted?: boolean;
  align?: 'right';
}) {
  return (
    <span
      style={{
        color: muted
          ? 'var(--color-typo-text-muted)'
          : 'var(--color-typo-text)',
        fontSize: '14px',
        lineHeight: '21px',
        fontWeight: 400,
        textAlign: align,
        display: align ? 'block' : undefined,
      }}
    >
      {children}
    </span>
  );
}

/** Figma 字重英文名 → CSS font-weight 数值 */
function fontWeightValue(
  weight: 'Regular' | 'Medium' | 'Semibold',
): number {
  switch (weight) {
    case 'Regular':
      return 400;
    case 'Medium':
      return 500;
    case 'Semibold':
      return 600;
  }
}
