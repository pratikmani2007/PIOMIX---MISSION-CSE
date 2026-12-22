import { ReactNode } from 'react';
import { Download, Printer } from 'lucide-react';
import { printCurrentView } from '../../utils/print';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  onDownload?: () => void;
  downloadLabel?: string;
  showPrint?: boolean;
  children?: ReactNode;
}

export function PageHeader({
  kicker,
  title,
  description,
  onDownload,
  downloadLabel = 'Download Guide',
  showPrint = true,
  children,
}: PageHeaderProps) {
  return (
    <div className="mb-10 border-b border-[#292F39] pb-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="mb-2.5 text-sm font-medium text-[#F2C14E] print-accent">{kicker}</p>
          <h1 className="text-3xl font-semibold tracking-tight text-[#F4F5F7] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] print-text-dark">
            {title}
          </h1>
          <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-[#A5ACB8] print-text-muted">
            {description}
          </p>
        </div>

        {(showPrint || onDownload) && (
          <div className="no-print flex flex-wrap items-center gap-3 shrink-0">
            {showPrint && (
              <button
                type="button"
                onClick={printCurrentView}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#292F39] bg-[#141922] px-4 py-2 text-sm font-medium text-[#F4F5F7] transition-colors hover:border-[#F2C14E]/50 hover:text-[#FFD76A] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="h-4 w-4 text-[#F2C14E]" aria-hidden="true" />
                <span>Print View</span>
              </button>
            )}
            {onDownload && (
              <button
                type="button"
                onClick={onDownload}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#F2C14E]/40 bg-[#F2C14E]/10 px-4 py-2 text-sm font-medium text-[#FFD76A] transition-colors hover:bg-[#F2C14E]/18 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{downloadLabel}</span>
              </button>
            )}
          </div>
        )}
      </div>
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}

interface MetaLineProps {
  items: (string | undefined | null | false)[];
  className?: string;
}

/** Quiet unboxed metadata separated cleanly by middle dots (zero pill badges). */
export function MetaLine({ items, className = '' }: MetaLineProps) {
  const valid = items.filter((item): item is string => Boolean(item));
  return (
    <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#A5ACB8] print-text-muted ${className}`}>
      {valid.map((item, idx) => (
        <span key={`${item}-${idx}`} className="inline-flex items-center gap-2.5">
          {idx > 0 && (
            <span aria-hidden="true" className="text-[#4B5563]">
              ·
            </span>
          )}
          <span>{item}</span>
        </span>
      ))}
    </div>
  );
}

interface DisclaimerNoteProps {
  text: string;
}

export function DisclaimerNote({ text }: DisclaimerNoteProps) {
  return (
    <div className="print-surface rounded-xl border border-[#292F39] bg-[#10141A] px-5 py-4 text-sm leading-relaxed text-[#A5ACB8] print-text-muted">
      <strong className="font-semibold text-[#F4F5F7] print-text-dark">Academic Note: </strong>
      {text}
    </div>
  );
}
