'use client';

import { useState } from 'react';

/** 控件说明 · 命令 — 1:1 复刻 Figma 1007:7066 */

type ButtonRow = {
  /** 第 3 列：实际尺寸 */
  size: string;
  /** 第 2 列：尺寸分组 */
  group: string;
  /** 第 2 列：状态 */
  status: string;
  /** 第 4 列：实测规格（逐行） */
  spec: string[];
  /** 第 1 列：原样按钮 */
  button: {
    label: string;
    width: number;
    height: number;
    background: string;
    color: string;
    fontSize: number;
    fontWeight: number;
    lineHeight: string;
    /** 禁用态：白 70% 叠加在底色上 */
    overlay?: boolean;
    /** 禁用态不响应悬浮 / 按下反馈 */
    disabled?: boolean;
  };
};

const buttonRows: ButtonRow[] = [
  {
    size: '343 × 52',
    group: '全宽',
    status: '可点击',
    spec: ['343 × 52', 'Semibold 18 / 行高 AUTO · 白字', '容器水平、垂直居中'],
    button: {
      label: '可点击',
      width: 343,
      height: 52,
      background: '#3379FF',
      color: '#FFFFFF',
      fontSize: 18,
      fontWeight: 600,
      lineHeight: '25.2px',
    },
  },
  {
    size: '343 × 52',
    group: '全宽',
    status: '禁用',
    spec: ['343 × 52', 'Semibold 18 / 行高 AUTO · 白字', '容器水平、垂直居中'],
    button: {
      label: '置灰',
      width: 343,
      height: 52,
      background: '#3379FF',
      color: '#FFFFFF',
      fontSize: 18,
      fontWeight: 600,
      lineHeight: '25.2px',
      overlay: true,
      disabled: true,
    },
  },
  {
    size: '298 × 44',
    group: '大按钮',
    status: '主',
    spec: ['298 × 44', 'Medium 16 / 行高 22 · 白字', '文字居中 · 文字框上下距 11'],
    button: {
      label: '授权提交',
      width: 298,
      height: 44,
      background: '#3379FF',
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 500,
      lineHeight: '22px',
    },
  },
  {
    size: '298 × 44',
    group: '大按钮',
    status: '禁用',
    spec: ['298 × 44', 'Medium 16 / 行高 22 · 白字', '文字居中 · 文字框上下距 11'],
    button: {
      label: '授权提交',
      width: 298,
      height: 44,
      background: '#3379FF',
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 500,
      lineHeight: '22px',
      overlay: true,
      disabled: true,
    },
  },
  {
    size: '135 × 44',
    group: '中按钮',
    status: '主',
    spec: [
      '135 × 44 · Medium 16 / 行高 22 · 居中',
      '主：#3379FF 底 / #FFFFFF 字',
      '次：#F4F4F7 底 / #5D5C61 字',
    ],
    button: {
      label: '管理外链',
      width: 135,
      height: 44,
      background: '#3379FF',
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 500,
      lineHeight: '22px',
    },
  },
  {
    size: '135 × 44',
    group: '中按钮',
    status: '次 · 非禁用',
    spec: [
      '135 × 44 · Medium 16 / 行高 22 · 居中',
      '主：#3379FF 底 / #FFFFFF 字',
      '次：#F4F4F7 底 / #5D5C61 字',
    ],
    button: {
      label: '查看会员',
      width: 135,
      height: 44,
      background: '#FFFFFF',
      color: '#5D5C61',
      fontSize: 16,
      fontWeight: 500,
      lineHeight: '22px',
    },
  },
  {
    size: '80 × 32',
    group: '小按钮',
    status: '主 · 蓝底白字',
    spec: [
      '80 × 32 · Regular 12 / 行高 16 · 居中',
      '当前四字标签：左右 16 / 上下 8',
      '禁用：#F4F4F7 底 / #5D5C61 字',
    ],
    button: {
      label: '授权提交',
      width: 80,
      height: 32,
      background: '#3379FF',
      color: '#FFFFFF',
      fontSize: 12,
      fontWeight: 400,
      lineHeight: '16px',
    },
  },
  {
    size: '80 × 32',
    group: '小按钮',
    status: '禁用 · 非次操作',
    spec: [
      '80 × 32 · Regular 12 / 行高 16 · 居中',
      '当前四字标签：左右 16 / 上下 8',
      '禁用：#F4F4F7 底 / #5D5C61 字',
    ],
    button: {
      label: '授权提交',
      width: 80,
      height: 32,
      background: '#F4F4F7',
      color: '#5D5C61',
      fontSize: 12,
      fontWeight: 400,
      lineHeight: '16px',
      disabled: true,
    },
  },
  {
    size: '72 × 28',
    group: '紧凑',
    status: '轻量样式 · 语义待确认',
    spec: [
      '72 × 28 · Regular 12 / 行高 16 · 居中',
      '当前四字标签：左右 12 / 上下 6',
      '#3379FF 字；同色 10% 填充叠于白底',
    ],
    button: {
      label: '更换令牌',
      width: 72,
      height: 28,
      background: 'rgba(51, 121, 255, 0.1)',
      color: '#3379FF',
      fontSize: 12,
      fontWeight: 400,
      lineHeight: '16px',
    },
  },
];

type SwitchRow = {
  title: string;
  size: string;
  detail: string;
  on: boolean;
};

const smallSwitchRows: SwitchRow[] = [
  {
    title: '小尺寸开启外观\nComponent 14',
    size: '32 × 20',
    detail: '开启轨道 #3379FF\n滑块在右侧，x = 14',
    on: true,
  },
  {
    title: '小尺寸关闭外观\nComponent 14',
    size: '32 × 20',
    detail: '关闭轨道 #181819 · 轨道图层透明度 10%\n滑块在左侧，x = 2',
    on: false,
  },
];

const standardSwitchRows: SwitchRow[] = [
  {
    title: '标准尺寸开启外观\nComponent 15',
    size: '40 × 24',
    detail: '开启轨道 #3379FF\n滑块在右侧，x = 18',
    on: true,
  },
  {
    title: '标准尺寸关闭外观\nComponent 15',
    size: '40 × 24',
    detail: '关闭轨道 #181819 · 轨道图层透明度 10%\n滑块在左侧，x = 2',
    on: false,
  },
];

/** 按 Figma 实例还原按钮外观 */
function SpecButton({ button }: { button: ButtonRow['button'] }) {
  return (
    <div
      className={button.disabled ? undefined : 'spec-button'}
      style={{
        position: 'relative',
        width: button.width,
        height: button.height,
        backgroundColor: button.background,
        borderRadius: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {button.overlay && (
        <span
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
          }}
        />
      )}
      <span
        style={{
          position: 'relative',
          color: button.color,
          fontSize: button.fontSize,
          lineHeight: button.lineHeight,
          fontWeight: button.fontWeight,
        }}
      >
        {button.label}
      </span>
    </div>
  );
}

/** 按 Figma 实例还原开关外观；可点击切换，刷新后回到默认状态 */
function SpecSwitch({ width, height, on }: { width: number; height: number; on: boolean }) {
  const [checked, setChecked] = useState(on);
  const knob = height - 4;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => setChecked((prev) => !prev)}
      style={{
        position: 'relative',
        width,
        height,
        padding: 0,
        border: 'none',
        borderRadius: 999,
        backgroundColor: checked ? '#3379FF' : 'rgba(24, 24, 25, 0.1)',
        cursor: 'pointer',
        transition: 'background-color 150ms ease',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 2,
          left: checked ? width - knob - 2 : 2,
          width: knob,
          height: knob,
          borderRadius: '50%',
          backgroundColor: '#FFFFFF',
          boxShadow: '0 1px 2px rgba(0, 0, 0, 0.15)',
          transition: 'left 150ms ease',
        }}
      />
    </button>
  );
}

function SwitchTable({
  title,
  rows,
  width,
  height,
}: {
  title: string;
  rows: SwitchRow[];
  width: number;
  height: number;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '17px' }}>
      <div style={{ color: '#121736', fontSize: '18px', lineHeight: '24px', fontWeight: 600 }}>
        {title}
      </div>
      <div style={{ backgroundColor: '#F4F4F7', borderRadius: '16px', overflow: 'hidden' }}>
        {/* 表头 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            height: '44px',
            padding: '0 24px',
            gap: '20px',
            color: '#5C647A',
            fontSize: '16px',
            lineHeight: '24px',
            fontWeight: 400,
          }}
        >
          <span style={{ width: '220px', flexShrink: 0 }}>原样示例 · 1:1</span>
          <span style={{ width: '280px', flexShrink: 0 }}>说明名称 · 来源</span>
          <span style={{ width: '180px', flexShrink: 0 }}>实际尺寸（px）</span>
          <span style={{ flex: 1 }}>外观 · 已知状态</span>
        </div>
        {/* 数据行 */}
        {rows.map((row) => (
          <div
            key={row.title}
            style={{
              display: 'flex',
              alignItems: 'center',
              minHeight: '96px',
              padding: '0 24px',
              gap: '20px',
            }}
          >
            <span style={{ width: '220px', flexShrink: 0, display: 'flex' }}>
              <SpecSwitch width={width} height={height} on={row.on} />
            </span>
            <span
              style={{
                width: '280px',
                flexShrink: 0,
                color: '#000000',
                fontSize: '16px',
                lineHeight: '24px',
                fontWeight: 400,
                whiteSpace: 'pre-line',
              }}
            >
              {row.title}
            </span>
            <span
              style={{
                width: '180px',
                flexShrink: 0,
                color: '#000000',
                fontSize: '16px',
                lineHeight: '24px',
                fontWeight: 400,
              }}
            >
              {row.size}
            </span>
            <span
              style={{
                flex: 1,
                color: '#000000',
                fontSize: '16px',
                lineHeight: '24px',
                fontWeight: 400,
                whiteSpace: 'pre-line',
              }}
            >
              {row.detail}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 控件说明 · 命令 — 1:1 复刻 Figma 1007:7066 */
export function BottomButtonSection() {
  return (
    <div
      style={{
        padding: '56px 44px 88px',
        backgroundColor: '#FFFFFF',
        minHeight: '100vh',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '56px' }}>
        {/* 文档标题 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h1
            style={{
              color: '#181819',
              fontSize: '32px',
              lineHeight: '40px',
              fontWeight: 600,
              margin: 0,
            }}
          >
            命令
          </h1>
          <p
            style={{
              color: '#5D5C61',
              fontSize: '16px',
              lineHeight: '24px',
              fontWeight: 400,
              margin: 0,
            }}
          >
            实例实测 · 单位 px · 宽度仅代表当前实例，非全场景固定值 · 全部视觉圆角 8
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '52px' }}>
          {/* 按钮尺寸与状态 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ color: '#181819', fontSize: '24px', lineHeight: '32px', fontWeight: 600 }}>
                按钮
              </div>
            </div>

            <div style={{ backgroundColor: '#F4F4F7', borderRadius: '20px', overflow: 'hidden' }}>
              {/* 表头 */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  height: '42px',
                  padding: '0 24px',
                  color: '#5D5C61',
                  fontSize: '14px',
                  lineHeight: '20px',
                  fontWeight: 400,
                }}
              >
                <span style={{ width: '360px' }}>原样示例 · 1:1</span>
                <span style={{ width: '180px' }}>尺寸分组 / 状态</span>
                <span style={{ width: '112px' }}>实际尺寸（px）</span>
                <span style={{ width: '300px' }}>实测规格 · PingFang SC</span>
              </div>

              {/* 9 个原样实例 */}
              {buttonRows.map((row) => (
                <div
                  key={`${row.group}-${row.status}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    height: '112px',
                    padding: '0 24px',
                    borderTop: '1px solid #E5E5ED',
                  }}
                >
                  <span style={{ width: '360px', display: 'flex' }}>
                    <SpecButton button={row.button} />
                  </span>
                  <span
                    style={{
                      width: '180px',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <span style={{ color: '#181819', fontSize: '18px', lineHeight: '24px', fontWeight: 600 }}>
                      {row.group}
                    </span>
                    <span style={{ color: '#5D5C61', fontSize: '14px', lineHeight: '20px', fontWeight: 400 }}>
                      {row.status}
                    </span>
                  </span>
                  <span style={{ width: '112px', color: '#181819', fontSize: '14px', lineHeight: '20px', fontWeight: 400 }}>
                    {row.size}
                  </span>
                  <span
                    style={{
                      width: '300px',
                      color: '#181819',
                      fontSize: '14px',
                      lineHeight: '20px',
                      fontWeight: 400,
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {row.spec.join('\n')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 置底按钮 */}
          <BottomButtonSpecBlock />

          {/* 开关 Switch */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h2
                style={{
                  color: '#000000',
                  fontSize: '32px',
                  lineHeight: '40px',
                  fontWeight: 600,
                  margin: 0,
                }}
              >
                开关 Switch
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
              <SwitchTable title="小尺寸 · 32 × 20" rows={smallSwitchRows} width={32} height={20} />
              <SwitchTable title="标准尺寸 · 40 × 24" rows={standardSwitchRows} width={40} height={24} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 手机底部指示条 — 375 × 34，白色底 + 135 × 5 黑色圆角条 */
function PhoneHomeBar() {
  return (
    <div
      style={{
        width: '375px',
        height: '34px',
        backgroundColor: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <span
        style={{ width: '135px', height: '5px', borderRadius: '100px', backgroundColor: '#000000' }}
      />
    </div>
  );
}

/** 置底按钮规范 — 1:1 复刻 Figma 1031:8375 */
function BottomButtonSpecBlock() {
  const sectionTitle = {
    color: '#121736',
    fontSize: '24px',
    lineHeight: '32px',
    fontWeight: 600,
    margin: 0,
  } as const;
  const cardTitle = {
    color: '#121736',
    fontSize: '18px',
    lineHeight: '24px',
    fontWeight: 600,
  } as const;
  const cardDesc = {
    color: '#5C647A',
    fontSize: '14px',
    lineHeight: '20px',
    fontWeight: 400,
  } as const;
  const primaryButton = {
    height: '44px',
    backgroundColor: '#3379FF',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  } as const;
  const buttonText = {
    color: '#FFFFFF',
    fontSize: '16px',
    lineHeight: '22px',
    fontWeight: 500,
  } as const;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
      {/* 文档标题 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h2
          style={{
            color: '#181819',
            fontSize: '32px',
            lineHeight: '40px',
            fontWeight: 600,
            margin: 0,
          }}
        >
          置底按钮
        </h2>
        <p
          style={{
            color: '#5C647A',
            fontSize: '16px',
            lineHeight: '24px',
            fontWeight: 400,
            margin: 0,
          }}
        >
          用于承载页面底部关键操作，并在滚动、信息扩展及全面屏环境中保持行动可见、层级明确与触达安全。
        </p>
      </div>

      {/* 类型与组合 */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <h3 style={sectionTitle}>类型与组合</h3>
        <div style={{ backgroundColor: '#F4F4F7', borderRadius: '20px', display: 'flex' }}>
          <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={cardTitle}>A · 单主按钮</div>
            <div style={cardDesc}>页面仅有一个明确的主要行动。</div>
            <div style={{ width: '375px', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div
                style={{
                  width: '343px',
                  height: '52px',
                  backgroundColor: '#3379FF',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ color: '#FFFFFF', fontSize: '18px', lineHeight: '25.2px', fontWeight: 600 }}>
                  主按钮
                </span>
              </div>
              <PhoneHomeBar />
            </div>
          </div>
          <div
            style={{
              flex: 1,
              padding: '24px',
              borderLeft: '1px solid #E5E5EA',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div style={cardTitle}>B · 主次双按钮横排</div>
            <div style={cardDesc}>两个短文案操作并列，主操作置于右侧。</div>
            <div style={{ width: '375px', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', gap: '44px' }}>
                <div
                  style={{
                    width: '165px',
                    height: '44px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#5D5C61',
                    fontSize: '16px',
                    lineHeight: '22px',
                    fontWeight: 500,
                  }}
                >
                  次要按钮
                </div>
                <div style={{ ...primaryButton, width: '166px' }}>
                  <span style={buttonText}>主按钮</span>
                </div>
              </div>
              <PhoneHomeBar />
            </div>
          </div>
        </div>
      </section>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
        {/* 扩展内容 */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <h3 style={sectionTitle}>扩展内容</h3>
          <div style={{ backgroundColor: '#F4F4F7', borderRadius: '20px', display: 'flex' }}>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  padding: '24px',
                  borderBottom: '1px solid #E5E5EA',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <div style={cardTitle}>1. 推荐内容</div>
                <div style={{ ...cardDesc, color: '#121736' }}>
                  可展示“已选择 全部/N 项”、总价、协议提示或当前状态；信息应服务于按钮决策。
                </div>
              </div>
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={cardTitle}>2. 保持操作聚焦</div>
                <div style={{ ...cardDesc, color: '#121736' }}>
                  扩展内容置于按钮上方，并与操作区保持清晰分组；避免放入复杂表单或可滚动长内容。
                </div>
              </div>
            </div>
            <div style={{ width: '455px', padding: '24px', display: 'flex', alignItems: 'center' }}>
              <div style={{ width: '375px', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ width: '343px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span
                    style={{
                      color: '#181819',
                      fontSize: '12px',
                      lineHeight: '16px',
                      fontWeight: 400,
                      textAlign: 'right',
                    }}
                  >
                    已选择 全部/N 项
                  </span>
                  <div style={{ ...primaryButton, height: '52px' }}>
                    <span style={{ color: '#FFFFFF', fontSize: '18px', lineHeight: '25.2px', fontWeight: 600 }}>
                      确定
                    </span>
                  </div>
                </div>
                <PhoneHomeBar />
              </div>
            </div>
          </div>
        </section>

        {/* 特殊组合 */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <h3 style={sectionTitle}>特殊组合</h3>
          <div style={{ backgroundColor: '#F4F4F7', borderRadius: '20px', padding: '24px' }}>
            <div style={{ width: '375px', backgroundColor: '#FFFFFF' }}>
              <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ ...primaryButton, width: '343px' }}>
                  <span style={buttonText}>Trust and Continue</span>
                </div>
                <div
                  style={{
                    width: '343px',
                    height: '44px',
                    backgroundColor: '#F4F4F7',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#5D5C61',
                    fontSize: '16px',
                    lineHeight: '22px',
                    fontWeight: 500,
                  }}
                >
                  Cancel
                </div>
              </div>
              <PhoneHomeBar />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
