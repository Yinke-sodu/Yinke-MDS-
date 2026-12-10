import type { ReactNode } from 'react';
import { Container } from '@/components/Container';

export interface SectionProps {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
  /** 可选：标题右侧的代码下载入口 */
  download?: {
    label: string;
    filename: string;
    content: string;
  };
}

/** 页面区块容器，统一标题层级与区块间距 */
export function Section({
  id,
  title,
  description,
  children,
  className,
  download,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-14 border-t border-border py-12 ${className ?? ''}`}
    >
      <Container>
        <div className="flex items-start justify-between gap-6">
          <header className="max-w-2xl">
            <div className="flex flex-col gap-2">
              <h2
                style={{
                  color: 'var(--color-app-text-primary)',
                  fontSize: '36px',
                  lineHeight: '54px',
                  fontWeight: 600,
                  margin: 0,
                }}
              >
                {title}
              </h2>
              <p
                style={{
                  color: 'var(--color-app-text-secondary)',
                  fontSize: '18px',
                  lineHeight: '27px',
                  fontWeight: 400,
                  margin: 0,
                }}
              >
                {description}
              </p>
            </div>
          </header>
          {download && (
            <a
              href={`data:text/css;charset=utf-8,${encodeURIComponent(download.content)}`}
              download={download.filename}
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
              {download.label}
            </a>
          )}
        </div>
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}
