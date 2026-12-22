import { ReactNode, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionItemProps {
  id: string;
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function AccordionItem({
  id,
  title,
  subtitle,
  defaultOpen = false,
  children,
}: AccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="print-surface print-break-inside-avoid rounded-xl border border-[#292F39] bg-[#141922] transition-colors hover:border-[#373F4D]">
      <button
        type="button"
        id={`trigger-${id}`}
        aria-expanded={open}
        aria-controls={`panel-${id}`}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full min-h-[56px] items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
      >
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-[#F4F5F7] print-text-dark sm:text-lg">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-0.5 text-sm text-[#A5ACB8] print-text-muted">{subtitle}</p>
          )}
        </div>
        <ChevronDown
          aria-hidden="true"
          className={`no-print h-5 w-5 shrink-0 text-[#F2C14E] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        id={`panel-${id}`}
        role="region"
        aria-labelledby={`trigger-${id}`}
        data-open={open}
        className="accordion-content"
      >
        <div className="accordion-inner">
          <div className="border-t border-[#292F39] px-5 py-5 text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
