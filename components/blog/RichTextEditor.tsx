'use client';

import { useRef, useEffect, useCallback } from 'react';
import {
  Bold, Italic, Underline, Strikethrough,
  AlignLeft, AlignCenter, AlignRight,
  List, ListOrdered, Eraser,
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  minHeight?: string;
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = 'Write your blog content here...',
  minHeight = '280px',
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (editorRef.current && !initialized.current) {
      editorRef.current.innerHTML = value || '';
      initialized.current = true;
    }
  }, [value]);

  const execCmd = useCallback(
    (cmd: string, val?: string) => {
      document.execCommand(cmd, false, val);
      if (editorRef.current) onChange(editorRef.current.innerHTML);
      editorRef.current?.focus();
    },
    [onChange]
  );

  const handleInput = useCallback(() => {
    if (editorRef.current) onChange(editorRef.current.innerHTML);
  }, [onChange]);

  const formatTools = [
    { cmd: 'bold', Icon: Bold, title: 'Bold' },
    { cmd: 'italic', Icon: Italic, title: 'Italic' },
    { cmd: 'underline', Icon: Underline, title: 'Underline' },
    { cmd: 'strikeThrough', Icon: Strikethrough, title: 'Strikethrough' },
  ];

  const alignTools = [
    { cmd: 'justifyLeft', Icon: AlignLeft, title: 'Align Left' },
    { cmd: 'justifyCenter', Icon: AlignCenter, title: 'Center' },
    { cmd: 'justifyRight', Icon: AlignRight, title: 'Align Right' },
  ];

  const listTools = [
    { cmd: 'insertUnorderedList', Icon: List, title: 'Bullet List' },
    { cmd: 'insertOrderedList', Icon: ListOrdered, title: 'Numbered List' },
  ];

  const Divider = () => <div className="w-px h-6 bg-slate-200 mx-0.5" />;

  const ToolBtn = ({
    cmd,
    Icon,
    title,
    val,
  }: {
    cmd: string;
    Icon: React.ElementType;
    title: string;
    val?: string;
  }) => (
    <button
      type="button"
      title={title}
      onMouseDown={(e) => {
        e.preventDefault();
        execCmd(cmd, val);
      }}
      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-600 hover:text-brand-700 transition-all duration-150"
    >
      <Icon className="w-3.5 h-3.5" />
    </button>
  );

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm">
      {/* Toolbar */}
      <div className="bg-slate-50 border-b border-slate-200 px-3 py-2 flex flex-wrap gap-1 items-center">
        {/* Heading select */}
        <select
          defaultValue=""
          onChange={(e) => {
            if (e.target.value) {
              document.execCommand('formatBlock', false, e.target.value);
              if (editorRef.current) onChange(editorRef.current.innerHTML);
            }
          }}
          className="h-8 px-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-700 cursor-pointer focus:outline-none focus:ring-1 focus:ring-brand-500"
        >
          <option value="">Paragraph</option>
          <option value="h1">Heading 1</option>
          <option value="h2">Heading 2</option>
          <option value="h3">Heading 3</option>
          <option value="blockquote">Blockquote</option>
        </select>

        {/* Font size select */}
        <select
          defaultValue="3"
          onChange={(e) => execCmd('fontSize', e.target.value)}
          className="h-8 px-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-700 cursor-pointer focus:outline-none focus:ring-1 focus:ring-brand-500"
        >
          <option value="1">XS</option>
          <option value="2">Small</option>
          <option value="3">Normal</option>
          <option value="4">Large</option>
          <option value="5">XL</option>
          <option value="6">XXL</option>
          <option value="7">Huge</option>
        </select>

        <Divider />

        {formatTools.map(({ cmd, Icon, title }) => (
          <ToolBtn key={cmd} cmd={cmd} Icon={Icon} title={title} />
        ))}

        <Divider />

        {alignTools.map(({ cmd, Icon, title }) => (
          <ToolBtn key={cmd} cmd={cmd} Icon={Icon} title={title} />
        ))}

        <Divider />

        {listTools.map(({ cmd, Icon, title }) => (
          <ToolBtn key={cmd} cmd={cmd} Icon={Icon} title={title} />
        ))}

        <Divider />

        {/* Text Color */}
        <label
          title="Text Color"
          className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 cursor-pointer transition-all"
        >
          <span className="text-[10px] font-black text-slate-700 leading-none select-none">
            A
          </span>
          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-red-500" />
          <input
            type="color"
            className="absolute opacity-0 w-0 h-0"
            onChange={(e) => execCmd('foreColor', e.target.value)}
          />
        </label>

        {/* Highlight Color */}
        <label
          title="Highlight Color"
          className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 cursor-pointer transition-all"
        >
          <span className="w-4 h-4 rounded bg-yellow-400/80 border border-slate-300" />
          <input
            type="color"
            defaultValue="#fde047"
            className="absolute opacity-0 w-0 h-0"
            onChange={(e) => execCmd('hiliteColor', e.target.value)}
          />
        </label>

        <Divider />

        {/* Clear Formatting */}
        <button
          type="button"
          title="Clear Formatting"
          onMouseDown={(e) => {
            e.preventDefault();
            execCmd('removeFormat');
          }}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-600 hover:text-brand-700 transition-all"
        >
          <Eraser className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Editable area */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        data-placeholder={placeholder}
        className="p-4 text-slate-800 focus:outline-none leading-relaxed text-sm"
        style={{ minHeight, direction: 'ltr' }}
      />

      <style>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #94a3b8;
          pointer-events: none;
        }
        [contenteditable] h1 { font-size: 1.75rem; font-weight: 800; margin: 0.75rem 0 0.5rem; color: #0f172a; }
        [contenteditable] h2 { font-size: 1.35rem; font-weight: 700; margin: 0.65rem 0 0.4rem; color: #0f172a; }
        [contenteditable] h3 { font-size: 1.1rem; font-weight: 600; margin: 0.5rem 0 0.3rem; color: #0f172a; }
        [contenteditable] p { margin: 0.4rem 0; }
        [contenteditable] ul { list-style: disc; padding-left: 1.5rem; margin: 0.4rem 0; }
        [contenteditable] ol { list-style: decimal; padding-left: 1.5rem; margin: 0.4rem 0; }
        [contenteditable] blockquote { border-left: 3px solid #0F52BA; padding-left: 1rem; margin: 0.5rem 0; color: #64748b; font-style: italic; }
      `}</style>
    </div>
  );
}
