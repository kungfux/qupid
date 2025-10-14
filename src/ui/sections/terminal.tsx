import type { TerminalSection } from '@/configuration/types/sections/terminal-section';
import { Markdown } from '@/ui/components/markdown';
import { SectionTitle } from '@/ui/components/section-title';

export default function Terminal({ id, title, subtitle, window }: TerminalSection) {
  const { title: window_title, code, prompt = false } = window;

  return (
    <section
      id={id}
      className="flex flex-col gap-3 items-center bg-background text-foreground py-4"
    >
      <SectionTitle title={title} subtitle={subtitle} />
      <div className="w-3/4 max-w-5xl mx-auto">
        <div className="rounded-lg shadow-[0_4px_10px_rgba(0,0,0,0.5)] overflow-hidden font-mono w-full flex flex-col">
          <div className="flex justify-center text-center gap-2 px-3 py-2 h-10 text-[0.9em] rounded-t-lg bg-[#dedede] text-[#454649] ">
            <span className="h-4 w-4 min-w-4 rounded-full border border-[#9d252b] bg-[#ff3b47] relative top-1 left-1 inline-block"></span>
            <span className="h-4 w-4 min-w-4 rounded-full border border-[#9d802c] bg-[#ffc100] relative top-1 left-1 inline-block"></span>
            <span className="h-4 w-4 min-w-4 rounded-full border border-[#049931] bg-[#00d742] relative top-1 left-1 inline-block"></span>
            <span className="flex-grow px-4 pt-[3px] text-sm font-bold overflow-hidden overflow-ellipsis whitespace-nowrap">
              {window_title}
            </span>
          </div>
          <div className="flex-grow p-4 overflow-y-auto overflow-x-clip bg-[#1e1e1e]">
            <div className="mb-1 leading-[1.4] max-h-[75svh] overflow-y-auto text-[0.8em] md:text-[0.9em] lg:text-[1em]">
              <Markdown content={code} />
            </div>
            {!!prompt && (
              <div className="mb-1 text-white">
                <span>$</span>
                <span className="pl-2 animate-caret-blink">█</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
