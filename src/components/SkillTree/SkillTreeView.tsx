import { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { SkillTree, SkillTreeNode } from '../../types';
import { MetaLine } from '../Cards/SharedUI';

interface SkillTreeViewProps {
  trees: SkillTree[];
  onInspectSkill?: (skillId: string) => void;
}

export function SkillTreeView({ trees, onInspectSkill }: SkillTreeViewProps) {
  const [activeTreeId, setActiveTreeId] = useState(trees[0].id);
  const activeTree = trees.find((t) => t.id === activeTreeId) ?? trees[0];
  const [selectedNodeId, setSelectedNodeId] = useState<string>(activeTree.nodes[0].id);

  const selectedNode: SkillTreeNode =
    activeTree.nodes.find((n) => n.id === selectedNodeId) ?? activeTree.nodes[0];

  const handleTreeChange = (id: string) => {
    setActiveTreeId(id);
    const nextTree = trees.find((t) => t.id === id);
    if (nextTree) setSelectedNodeId(nextTree.nodes[0].id);
  };

  return (
    <section className="print-surface rounded-2xl border border-[#292F39] bg-[#10141A] p-5 sm:p-7">
      <div className="flex flex-col gap-4 border-b border-[#292F39] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[#F2C14E] print-accent">Interactive Skill Trees</p>
          <h2 className="mt-1 text-xl font-semibold text-[#F4F5F7] sm:text-2xl print-text-dark">
            See how foundational skills unlock advanced work
          </h2>
          <p className="mt-1 text-sm text-[#A5ACB8] print-text-muted">{activeTree.subtitle}</p>
        </div>

        <div className="no-print flex flex-wrap gap-2">
          {trees.map((tree) => {
            const active = tree.id === activeTree.id;
            return (
              <button
                key={tree.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleTreeChange(tree.id)}
                className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#F2C14E] bg-[#F2C14E] text-[#090B0F]'
                    : 'border-[#292F39] bg-[#141922] text-[#A5ACB8] hover:border-[#F2C14E]/50 hover:text-[#F4F5F7]'
                }`}
              >
                {tree.title.replace(' Path', '')}
              </button>
            );
          })}
        </div>
      </div>

      {/* Connected Node Diagram (horizontal wrap on desktop, vertical chain on mobile) */}
      <div className="mt-6 flex flex-col items-stretch gap-2 lg:flex-row lg:items-center lg:gap-1.5">
        {activeTree.nodes.map((node, index) => {
          const isSelected = node.id === selectedNode.id;
          return (
            <div key={node.id} className="flex flex-1 flex-col items-center lg:flex-row">
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedNodeId(node.id)}
                className={`flex w-full min-h-[76px] flex-col justify-center rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#F2C14E] bg-[#F2C14E]/12 text-[#FFD76A]'
                    : 'border-[#292F39] bg-[#141922] text-[#F4F5F7] hover:border-[#F2C14E]/50'
                }`}
              >
                <span className="text-[11px] font-medium tabular-nums text-[#F2C14E] print-accent">
                  {String(index + 1).padStart(2, '0')} · {node.stage}
                </span>
                <span className="mt-1 text-sm font-semibold leading-snug print-text-dark">
                  {node.label}
                </span>
              </button>

              {index < activeTree.nodes.length - 1 && (
                <>
                  <ArrowDown
                    aria-hidden="true"
                    className="my-1 h-4 w-4 shrink-0 text-[#F2C14E]/60 lg:hidden"
                  />
                  <ArrowRight
                    aria-hidden="true"
                    className="mx-1 hidden h-4 w-4 shrink-0 text-[#F2C14E]/60 lg:block"
                  />
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Node Detail Inspector */}
      <div className="mt-6 rounded-xl border border-[#292F39] bg-[#141922] p-5 sm:p-6 print-surface">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <MetaLine items={[activeTree.title, selectedNode.stage]} />
            <h3 className="mt-1.5 text-lg font-semibold text-[#F4F5F7] print-text-dark">
              {selectedNode.label}
            </h3>
            <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[#A5ACB8] print-text-dark">
              {selectedNode.summary}
            </p>
          </div>

          {selectedNode.skillRefId && onInspectSkill && (
            <button
              type="button"
              onClick={() => onInspectSkill(selectedNode.skillRefId!)}
              className="no-print inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-[#F2C14E]/40 bg-[#F2C14E]/10 px-3.5 py-1.5 text-xs font-medium text-[#FFD76A] transition-colors hover:bg-[#F2C14E]/20 cursor-pointer whitespace-nowrap"
            >
              <span>Inspect full skill card</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 border-t border-[#292F39] pt-4 text-sm sm:grid-cols-2">
          <div>
            <h4 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
              Prerequisites
            </h4>
            <ul className="mt-1.5 space-y-1 text-[#A5ACB8] print-text-muted">
              {selectedNode.prerequisites.map((p) => (
                <li key={p}>• {p}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-wide text-[#F2C14E] print-accent">
              Key Focus Areas
            </h4>
            <ul className="mt-1.5 space-y-1 text-[#A5ACB8] print-text-muted">
              {selectedNode.keyFocus.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
