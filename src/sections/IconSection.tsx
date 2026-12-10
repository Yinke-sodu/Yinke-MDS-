'use client';

import { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bell,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileText,
  Filter,
  Folder,
  Heart,
  Home,
  Image,
  Info,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Menu,
  Minus,
  MoreHorizontal,
  Pencil,
  Phone,
  Play,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Share2,
  Star,
  Trash2,
  Unlock,
  Upload,
  User,
  Users,
  X,
  XCircle,
  type LucideIcon,
} from 'lucide-react';
import { iconFooter, iconGroups, iconsOverview } from '@/content/icons';

/** 图标名到 Lucide 组件的映射，数据里只存名称 */
const iconRegistry: Record<string, LucideIcon> = {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bell,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileText,
  Filter,
  Folder,
  Heart,
  Home,
  Image,
  Info,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Menu,
  Minus,
  MoreHorizontal,
  Pencil,
  Phone,
  Play,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Share2,
  Star,
  Trash2,
  Unlock,
  Upload,
  User,
  Users,
  X,
  XCircle,
};

/** 图标规范表，图标直接引用 Lucide 图标库 */
export function IconSection() {
  const [toast, setToast] = useState<string | null>(null);

  /** 点击卡片复制 import 语句 */
  const copyImport = async (name: string) => {
    const snippet = `import { ${name} } from 'lucide-react';`;
    try {
      await navigator.clipboard.writeText(snippet);
      setToast(`已复制 ${snippet}`);
      setTimeout(() => setToast(null), 1500);
    } catch {
      // ignore
    }
  };

  /** 下载图标代码，可直接在项目中引用 */
  const downloadIcons = () => {
    const all = iconGroups.flatMap((group) => group.items);
    const names = all.map((item) => item.name);
    const lines = [
      '/**',
      ' * Yinke UI system · 图标',
      ' * 由图标规范页导出，依赖 lucide-react：pnpm add lucide-react',
      ' */',
      '',
      `import { ${names.join(', ')} } from 'lucide-react';`,
      '',
      'export const iconRegistry = {',
      ...names.map((name) => `  ${name},`),
      '};',
      '',
      '/** 图标名称 → 中文含义 */',
      'export const iconLabels: Record<string, string> = {',
      ...all.map((item) => `  ${item.name}: '${item.label}',`),
      '};',
      '',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'yinke-icons.ts';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setToast('已下载 yinke-icons.ts');
    setTimeout(() => setToast(null), 1500);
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

      {/* 标题区 */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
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
                color: 'var(--color-app-text-primary)',
                fontSize: '36px',
                lineHeight: '54px',
                fontWeight: 600,
                margin: 0,
              }}
            >
              {iconsOverview.title}
            </h1>
            <p
              style={{
                color: 'var(--color-app-text-secondary)',
                fontSize: '18px',
                lineHeight: '27px',
                fontWeight: 400,
                margin: 0,
              }}
            >
              {iconsOverview.description}
            </p>
          </div>
          <button
            type="button"
            onClick={downloadIcons}
            className="download-button"
            style={{
              flexShrink: 0,
              padding: '10px 20px',
              color: '#FFFFFF',
              fontSize: '14px',
              lineHeight: '21px',
              fontWeight: 500,
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            下载图标代码
          </button>
        </div>

        {/* 概览指标卡片 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {iconsOverview.metrics.map((metric) => (
            <div
              key={metric.label}
              style={{
                backgroundColor: '#F4F4F7',
                borderRadius: '12px',
                padding: '20px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <span
                style={{
                  color: '#5D5C61',
                  fontSize: '12px',
                  lineHeight: '18px',
                  fontWeight: 400,
                }}
              >
                {metric.label}
              </span>
              <span
                style={{
                  color: '#181819',
                  fontSize: '16px',
                  lineHeight: '24px',
                  fontWeight: 500,
                }}
              >
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 图标分组 */}
      <section style={{ marginTop: '40px' }}>
        {iconGroups.map((group) => (
          <div key={group.index} style={{ marginBottom: '32px' }}>
            {/* 分组标题 */}
            <div
              style={{
                height: '48px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  color: '#3379FF',
                  fontSize: '16px',
                  lineHeight: '24px',
                  fontWeight: 500,
                }}
              >
                {group.index} &nbsp; {group.title}
              </span>
            </div>

            {/* 图标网格 */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
                gap: '12px',
              }}
            >
              {group.items.map((item) => {
                const Icon = iconRegistry[item.name];
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => copyImport(item.name)}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '16px 12px',
                      backgroundColor: '#F4F4F7',
                      border: 'none',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      transition: 'background-color 150ms',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#E6E6EB')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#F4F4F7')}
                  >
                    {Icon ? <Icon size={24} strokeWidth={1.5} color="#181819" aria-hidden /> : null}
                    <span
                      style={{
                        color: '#181819',
                        fontSize: '14px',
                        lineHeight: '21px',
                        fontWeight: 500,
                      }}
                    >
                      {item.label}
                    </span>
                    <span
                      style={{
                        color: '#5D5C61',
                        fontSize: '12px',
                        lineHeight: '18px',
                        fontWeight: 400,
                        fontFamily: 'ui-monospace, monospace',
                      }}
                    >
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      {/* 使用说明 */}
      <section
        style={{
          marginTop: '8px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <span
          style={{
            color: '#181819',
            fontSize: '16px',
            lineHeight: '24px',
            fontWeight: 500,
          }}
        >
          {iconFooter.title}
        </span>
        {iconFooter.lines.map((line, i) => (
          <span
            key={i}
            style={{
              color: '#5D5C61',
              fontSize: '14px',
              lineHeight: '21px',
              fontWeight: 400,
            }}
          >
            {line}
          </span>
        ))}
      </section>
    </div>
  );
}
