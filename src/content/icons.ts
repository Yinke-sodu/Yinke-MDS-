/**
 * 图标规范数据。
 * 图标直接引用 Lucide（lucide-react），按使用场景分组，名称与 Lucide 官网保持一致。
 */

export interface IconItem {
  /** Lucide 组件名，如 ChevronLeft */
  name: string;
  /** 中文含义 */
  label: string;
}

export interface IconGroup {
  /** 分组编号 */
  index: string;
  /** 分组标题 */
  title: string;
  /** 图标列表 */
  items: IconItem[];
}

export const iconsOverview = {
  title: '图标规范',
  description:
    '图标统一引用 Lucide 图标库，24 × 24 尺寸、1.5 描边，颜色跟随当前文字颜色。',
  metrics: [
    { label: '图标来源', value: 'Lucide' },
    { label: '默认尺寸', value: '24 × 24' },
    { label: '描边宽度', value: '1.5 px' },
  ],
};

export const iconGroups: IconGroup[] = [
  {
    index: '01',
    title: '导航 · Navigation',
    items: [
      { name: 'ChevronLeft', label: '返回' },
      { name: 'ChevronRight', label: '进入' },
      { name: 'ChevronDown', label: '展开' },
      { name: 'ChevronUp', label: '收起' },
      { name: 'ArrowLeft', label: '左移' },
      { name: 'ArrowRight', label: '右移' },
      { name: 'X', label: '关闭' },
      { name: 'Menu', label: '菜单' },
      { name: 'MoreHorizontal', label: '更多' },
      { name: 'Home', label: '首页' },
    ],
  },
  {
    index: '02',
    title: '操作 · Action',
    items: [
      { name: 'Plus', label: '添加' },
      { name: 'Minus', label: '减少' },
      { name: 'Search', label: '搜索' },
      { name: 'Pencil', label: '编辑' },
      { name: 'Trash2', label: '删除' },
      { name: 'Copy', label: '复制' },
      { name: 'Download', label: '下载' },
      { name: 'Upload', label: '上传' },
      { name: 'Share2', label: '分享' },
      { name: 'Filter', label: '筛选' },
      { name: 'Settings', label: '设置' },
      { name: 'RefreshCw', label: '刷新' },
    ],
  },
  {
    index: '03',
    title: '状态 · Status',
    items: [
      { name: 'Check', label: '完成' },
      { name: 'CheckCircle2', label: '成功' },
      { name: 'AlertCircle', label: '提示' },
      { name: 'AlertTriangle', label: '警告' },
      { name: 'Info', label: '信息' },
      { name: 'XCircle', label: '错误' },
      { name: 'Loader2', label: '加载中' },
      { name: 'Clock', label: '等待' },
      { name: 'Eye', label: '显示' },
      { name: 'EyeOff', label: '隐藏' },
    ],
  },
  {
    index: '04',
    title: '内容 · Content',
    items: [
      { name: 'User', label: '用户' },
      { name: 'Users', label: '成员' },
      { name: 'Bell', label: '通知' },
      { name: 'Calendar', label: '日历' },
      { name: 'Camera', label: '拍照' },
      { name: 'Image', label: '图片' },
      { name: 'FileText', label: '文档' },
      { name: 'Folder', label: '文件夹' },
      { name: 'Lock', label: '锁定' },
      { name: 'Unlock', label: '解锁' },
      { name: 'Heart', label: '收藏' },
      { name: 'Star', label: '星标' },
      { name: 'Play', label: '播放' },
      { name: 'Phone', label: '通话' },
      { name: 'Mail', label: '邮件' },
      { name: 'MapPin', label: '位置' },
    ],
  },
];

export const iconFooter = {
  title: '使用说明',
  lines: [
    '引入方式：import { Search } from "lucide-react"，按需加载，不额外下载图标资源。',
    '默认尺寸 24 × 24、描边 1.5，颜色使用 currentColor 继承父级文字颜色。',
    '点击图标卡片可复制对应的 import 语句；图标名称与 Lucide 官网保持一致。',
  ],
};
