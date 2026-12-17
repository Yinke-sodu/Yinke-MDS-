/** Toast / 轻提示设计规范 — Figma 900:3702 */

export const toastOverview = {
  title: 'Toast/轻提示',
  description: '轻量反馈操作结果或状态，不打断用户操作。',
};

export type ToastKind = 'fail' | 'success' | 'loading' | 'text' | 'text-multiline' | 'long';

export interface ToastSample {
  kind: ToastKind;
  title: string;
  text: string;
  size: string;
  note: string;
}

/** 示例 — 单行 4 种状态 + 长文案 2 种处理 */
export const toastSamples: ToastSample[] = [
  { kind: 'fail', title: '失败提示', text: '已添加到下载任务', size: '116 × 36', note: '图标 + 文字，单行' },
  { kind: 'success', title: '成功提示', text: '已添加到下载任务', size: '116 × 36', note: '图标 + 文字，单行' },
  { kind: 'loading', title: '加载中', text: '已添加到下载任务', size: '116 × 36', note: '静态示例，实际需转圈' },
  { kind: 'text', title: '纯文本提示', text: '已添加到下载任务', size: '94 × 36', note: '无图标' },
  {
    kind: 'text-multiline',
    title: '纯文本长文案',
    text: '文案建议控制在 18 字以内；纯文本超长折行，带图标超长单行省略。',
    size: '263 × 56',
    note: '折行居中，容器随行数增高',
  },
  {
    kind: 'long',
    title: '带图标长文案',
    text: '文案建议控制在 18 字以内超长单行省略示例',
    size: '254 × 36',
    note: '单行省略，不换行',
  },
];

/** 参数表 */
export const toastParams = [
  { name: '位置', value: '屏幕垂直居中 · 最高层级' },
  { name: '展示时长', value: '3 秒；加载态不限' },
  { name: '容器圆角', value: '8px' },
  { name: '容器背景', value: 'rgba(0, 0, 0, 0.6)' },
  { name: '文字', value: '14px / 20px · #FFFFFF' },
  { name: '内边距', value: '左右 12px · 上下 8px' },
  { name: '图标', value: '18 × 18px · 与文字间距 4px' },
  { name: '长文案', value: '纯文本折行居中；带图标单行省略' },
];
