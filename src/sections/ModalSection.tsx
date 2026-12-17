/** 浮层规范 — 1:1 复刻 Figma 1007:6748 */

const TITLE_TEXT = '主标题居中最多俩行';
const SUBTITLE_TEXT = '若超过三行时文字非居中展示，需左对齐展示，两行时居中对齐';
const LONG_TITLE_TEXT =
  '主标题居中最多俩行主标题居中最多俩行主标题居中最多俩行';

/** 章节容器 */
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <h2
        style={{
          color: '#121736',
          fontSize: '28px',
          lineHeight: '35px',
          fontWeight: 520,
          margin: 0,
        }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

/** 示例卡片：灰底 + 1px 描边，标题在左上 */
function ShowcaseCard({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: '#F4F4F7',
        border: '1px solid #E2E7F0',
        borderRadius: '20px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <span style={{ color: '#121736', fontSize: '18px', lineHeight: '24px', fontWeight: 450 }}>
        {label}
      </span>
      {children}
    </div>
  );
}

/** 主行动按钮 */
function PrimaryButton({ label, width }: { label: string; width: number | string }) {
  return (
    <div
      style={{
        width,
        height: '44px',
        backgroundColor: '#3379FF',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFFFFF',
        fontSize: '16px',
        lineHeight: '22px',
        fontWeight: 500,
      }}
    >
      {label}
    </div>
  );
}

/** 次行动按钮 */
function SecondaryButton({ label, width }: { label: string; width: number | string }) {
  return (
    <div
      style={{
        width,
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
      {label}
    </div>
  );
}

/** 关闭图标 — 20 × 20 */
function CloseIcon() {
  return (
    <span
      style={{
        position: 'absolute',
        top: '-8px',
        right: '-8px',
        width: '20px',
        height: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#C8C9CC',
        fontSize: '16px',
        lineHeight: '16px',
        cursor: 'pointer',
      }}
    >
      ✕
    </span>
  );
}

/** 强调主按钮弹窗 */
function EmphasizedDialog({
  title,
  subtitle,
  body,
  variant,
  close,
}: {
  title?: string;
  subtitle?: string;
  body?: string;
  variant: 'single' | 'double';
  close?: boolean;
}) {
  return (
    <div
      style={{
        width: '330px',
        backgroundColor: '#FFFFFF',
        borderRadius: '16px',
        padding: '24px',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '282px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {title && (
            <p
              style={{
                color: '#181819',
                fontSize: '18px',
                lineHeight: '24px',
                fontWeight: 600,
                margin: 0,
                textAlign: 'center',
              }}
            >
              {title}
            </p>
          )}
          {subtitle && (
            <p
              style={{
                color: '#5D5C61',
                fontSize: '14px',
                lineHeight: '20px',
                fontWeight: 400,
                margin: 0,
                textAlign: 'center',
              }}
            >
              {subtitle}
            </p>
          )}
          {body && (
            <p
              style={{
                color: '#181819',
                fontSize: '16px',
                lineHeight: '22px',
                fontWeight: 500,
                margin: 0,
                textAlign: 'center',
              }}
            >
              {body}
            </p>
          )}
        </div>

        {variant === 'single' ? (
          <PrimaryButton label="主按钮最多八个字" width="100%" />
        ) : (
          <div style={{ display: 'flex', gap: '12px', width: '282px', height: '44px' }}>
            <SecondaryButton label="取消" width="135px" />
            <PrimaryButton label="确定" width="135px" />
          </div>
        )}

        {close && <CloseIcon />}
      </div>
    </div>
  );
}

/** 确认弹窗 — 底部分割线文字按钮 */
function ConfirmDialog({
  title,
  description,
  titleSize = 18,
  center,
}: {
  title: string;
  description?: string;
  titleSize?: number;
  center?: boolean;
}) {
  const cell: React.CSSProperties = {
    flex: 1,
    height: '48px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    lineHeight: '22px',
    fontWeight: 400,
  };

  return (
    <div
      style={{
        width: '330px',
        backgroundColor: '#FFFFFF',
        borderRadius: '16px',
        overflow: 'hidden',
      }}
    >
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <p
          style={{
            color: '#181819',
            fontSize: `${titleSize}px`,
            lineHeight: titleSize === 18 ? '24px' : '20px',
            fontWeight: 600,
            margin: 0,
            textAlign: center ? 'center' : 'left',
          }}
        >
          {title}
        </p>
        {description && (
          <p
            style={{
              color: '#9B99AA',
              fontSize: '14px',
              lineHeight: '20px',
              fontWeight: 400,
              margin: 0,
            }}
          >
            {description}
          </p>
        )}
      </div>

      <div style={{ height: '1px', backgroundColor: '#F4F4F7' }} />

      <div style={{ display: 'flex', height: '48px' }}>
        <div style={{ ...cell, color: '#191919' }}>取消</div>
        <div style={{ width: '1px', backgroundColor: '#F4F4F7' }} />
        <div style={{ ...cell, color: '#3379FF' }}>确定</div>
      </div>
    </div>
  );
}

const PIN_TEXT =
  '管理员已开启 PIN 码验证，通过 GEAK Link 发起远程连接时，需输入连接的 PIN 码。\n' +
  '⚠ 不知道 PIN 码\n' +
  '若您不清楚当前 PIN 码，将无法通过 GEAK Link 发起远程连接。\n' +
  '✏ 获取 PIN 码\n' +
  '方式一：局域网连接设备后，进入"网络服务 → GEAK LINK 远程连接"页面查看。\n' +
  '方式二：联系设备管理员，获取当前配置的 PIN 码。';

/** 底部浮层 — 375 宽，带 home 指示条 */
function BottomSheet({ variant }: { variant: 'double' | 'single' }) {
  return (
    <div style={{ width: '375px', backgroundColor: '#FFFFFF' }}>
      {/* 标题栏 */}
      <div
        style={{
          position: 'relative',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          padding: '0 56px',
        }}
      >
        <span style={{ color: '#181819', fontSize: '18px', lineHeight: '24px', fontWeight: 600 }}>
          关于 PIN 码验证
        </span>
        <span
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '20px',
            height: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#C8C9CC',
            fontSize: '16px',
            lineHeight: '16px',
          }}
        >
          ✕
        </span>
      </div>

      {/* 描述文案 */}
      <p
        style={{
          width: '343px',
          minHeight: '220px',
          margin: '0 16px',
          color: '#5D5C61',
          fontSize: '14px',
          lineHeight: '20px',
          fontWeight: 400,
          whiteSpace: 'pre-line',
        }}
      >
        {PIN_TEXT}
      </p>

      {/* 操作区 */}
      {variant === 'double' ? (
        <div style={{ paddingTop: '20px' }}>
          <div style={{ display: 'flex', gap: '12px', padding: '0 16px' }}>
            <SecondaryButton label="取消" width="165px" />
            <PrimaryButton label="确定" width="166px" />
          </div>
          <HomeIndicator />
        </div>
      ) : (
        <div style={{ paddingTop: '20px' }}>
          <div style={{ padding: '0 16px' }}>
            <div
              style={{
                width: '343px',
                height: '52px',
                backgroundColor: '#3379FF',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontSize: '18px',
                lineHeight: '25.2px',
                fontWeight: 600,
              }}
            >
              确定
            </div>
          </div>
          <HomeIndicator />
        </div>
      )}
    </div>
  );
}

/** iPhone home 指示条 — 375 × 34，中间 135 × 5 黑色圆角条 */
function HomeIndicator() {
  return (
    <div
      style={{
        width: '375px',
        height: '34px',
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

/** 浮层规范页 */
export function ModalSection() {
  return (
    <div
      style={{
        padding: '56px 44px 88px',
        backgroundColor: '#FFFFFF',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        gap: '56px',
      }}
    >
      {/* 文档标题区 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h1
          style={{
            color: '#181819',
            fontSize: '36px',
            lineHeight: '54px',
            fontWeight: 700,
            margin: 0,
          }}
        >
          浮层
        </h1>
        <p
          style={{
            color: '#5C647A',
            fontSize: '18px',
            lineHeight: '29.7px',
            fontWeight: 330,
            margin: 0,
          }}
        >
          维护人 @设计师 | 用于确认操作、信息提示、回收站清空等通用弹窗场景
        </p>
      </div>

      {/* 1. 带强调主按钮的弹窗样式 */}
      <Section title="1. 带强调主按钮的弹窗样式">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <ShowcaseCard label="A · 主标题+副标题（单按钮）">
            <EmphasizedDialog
              title={TITLE_TEXT}
              subtitle={SUBTITLE_TEXT}
              variant="single"
            />
          </ShowcaseCard>
          <ShowcaseCard label="B · 仅主标题·多行左对齐（单按钮）">
            <EmphasizedDialog title={LONG_TITLE_TEXT} variant="single" />
          </ShowcaseCard>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
          <ShowcaseCard label="C · 主标题+副标题（双按钮）">
            <EmphasizedDialog title={TITLE_TEXT} subtitle={SUBTITLE_TEXT} variant="double" />
          </ShowcaseCard>
          <ShowcaseCard label="D · 无主标题（双按钮·正文16px Medium）">
            <EmphasizedDialog body={SUBTITLE_TEXT} variant="double" />
          </ShowcaseCard>
          <ShowcaseCard label="E · 特殊带关闭按钮（双按钮）">
            <EmphasizedDialog title={TITLE_TEXT} subtitle={SUBTITLE_TEXT} variant="double" close />
          </ShowcaseCard>
        </div>
      </Section>

      {/* 2. 确认弹窗样式 */}
      <Section title="2. 确认弹窗样式（底部分割线文字按钮）">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <ShowcaseCard label="A · 主标题+描述文案（文字按钮）">
            <ConfirmDialog
              title="清空回收站"
              description="此操作不可撤销，文件将被永久删除。此操作不可撤销，文件将被永久删除。"
            />
          </ShowcaseCard>
          <ShowcaseCard label="B · 仅标题（文字按钮）">
            <ConfirmDialog title="确认删除所有历史记录吗？" titleSize={16} center />
          </ShowcaseCard>
        </div>
      </Section>

      {/* 3. 底部浮层样式 */}
      <Section title="3.底部浮层样式">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <ShowcaseCard label="A · 主标题+描述文案（文字按钮）">
            <BottomSheet variant="double" />
          </ShowcaseCard>
          <ShowcaseCard label="B · 仅标题（文字按钮）">
            <BottomSheet variant="single" />
          </ShowcaseCard>
        </div>
      </Section>
    </div>
  );
}
