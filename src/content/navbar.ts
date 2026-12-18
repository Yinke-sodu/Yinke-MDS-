/** 导航栏控件规范说明 — Figma 1007:6805 */

export interface NavBarExample {
  key: string;
  title: string;
  size: string;
  useCase: string;
  height: number;
  titleText: string;
  hasBack?: boolean;
  rightAction?:
    | { type: 'circle-plus' }
    | { type: 'text-close' }
    | { type: 'capsule' }
    | { type: 'text-save-cancel' }
    | { type: 'icon-group' }
    | { type: 'icon-close' };
}

export const navBarOverview = {
  title: '控件规范说明',
  description: '六种导航栏实例的尺寸与参数，供组件库实现对照。',
};

/** 6 种导航栏，两两成对 */
export const navBarPairs: NavBarExample[][] = [
  [
    {
      key: 'A',
      title: '返回＋圆形加号',
      size: '375 × 44',
      useCase: '含快捷操作的二级页。',
      height: 44,
      titleText: '导航标题',
      hasBack: true,
      rightAction: { type: 'circle-plus' },
    },
    {
      key: 'B',
      title: '返回＋文字关闭',
      size: '375 × 44',
      useCase: '兼需逐级返回与退出的流程。',
      height: 44,
      titleText: '导航标题',
      hasBack: true,
      rightAction: { type: 'text-close' },
    },
  ],
  [
    {
      key: 'C',
      title: '返回＋右侧胶囊',
      size: '375 × 44',
      useCase: '含宿主入口的页面。',
      height: 44,
      titleText: '导航标题',
      hasBack: true,
      rightAction: { type: 'capsule' },
    },
    {
      key: 'D',
      title: '取消／保存',
      size: '375 × 44',
      useCase: '表单编辑与内容提交。',
      height: 44,
      titleText: '导航标题',
      rightAction: { type: 'text-save-cancel' },
    },
  ],
  [
    {
      key: 'E',
      title: '基础返回型',
      size: '375 × 44',
      useCase: '仅需逐级返回的详情页。',
      height: 44,
      titleText: '设备信息',
      hasBack: true,
      rightAction: { type: 'icon-group' },
    },
    {
      key: 'F',
      title: '浮层标题栏',
      size: '375 × 60',
      useCase: '浮层标题与独立关闭。',
      height: 60,
      titleText: '文件夹详情',
      rightAction: { type: 'icon-close' },
    },
  ],
];

/** 变体差异表 */
export const navBarVariants = [
  { name: '返回＋圆形加号', size: '375 × 44', left: '返回图标 24 × 24', right: '圆形加号 24 × 24', useCase: '快捷操作' },
  { name: '返回＋文字关闭', size: '375 × 44', left: '返回图标 24 × 24', right: '关闭文字 14 / 20', useCase: '返回并退出' },
  { name: '返回＋右侧胶囊', size: '375 × 44', left: '返回图标 24 × 24', right: '胶囊 43 × 32', useCase: '宿主入口' },
  { name: '取消／保存', size: '375 × 44', left: '取消文字 14 / 20', right: '保存文字 14 / 20', useCase: '表单编辑' },
  { name: '基础返回型', size: '375 × 44', left: '返回图标 24 × 24', right: '业务图标 24 × 24', useCase: '详情页' },
  { name: '浮层标题栏', size: '375 × 60', left: '—', right: '关闭图标 20 × 20', useCase: '浮层标题' },
];

/** 通用参数表 */
export const navBarParams = [
  { name: '栏高', value: '44px（浮层标题栏 60px）' },
  { name: '左右内边距', value: '16px' },
  { name: '标题', value: '18px / 24px · Medium · #191919' },
  { name: '浮层标题', value: '18px / 24px · Semibold · #323233' },
  { name: '标题对齐', value: '相对整栏居中，单行超长省略' },
  { name: '图标', value: '24 × 24px · 线宽 1.5' },
  { name: '文字操作', value: '14px / 20px · Regular · 右距 15px' },
  { name: '关闭文字 / 取消', value: '#A4A3AA；保存为 #3379FF' },
  { name: '点击热区', value: '≥ 44 × 44px' },
];
