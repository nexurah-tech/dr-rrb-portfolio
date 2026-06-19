'use client';

import { useRef, useEffect, useCallback, useState } from 'react';
import {
  Bold, Italic, Underline, Strikethrough,
  AlignLeft, AlignCenter, AlignRight,
  List, ListOrdered, Eraser, ImagePlus, Link2, Loader2, Trash2,
} from 'lucide-react';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const normalizeHref = (url: string) =>
  /^(https?:|mailto:|tel:|\/|#)/i.test(url) ? url : `https://${url}`;

// Matches http(s) and bare www. URLs in plain text.
const URL_RE = /((?:https?:\/\/|www\.)[^\s<]+)/gi;

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  minHeight?: string;
  /** Returns the verified admin passkey for authorising uploads. */
  getPasskey?: () => string;
  /** Surface upload errors to the parent (e.g. toast). */
  onError?: (message: string) => void;
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = 'Write your blog content here...',
  minHeight = '280px',
  getPasskey,
  onError,
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const savedRange = useRef<Range | null>(null);
  const initialized = useRef(false);
  const [uploading, setUploading] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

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

  const requestClearAll = useCallback(() => {
    if (!editorRef.current?.innerHTML.trim()) return;
    setConfirmClear(true);
  }, []);

  const confirmClearAll = useCallback(() => {
    const editor = editorRef.current;
    setConfirmClear(false);
    if (!editor) return;
    editor.innerHTML = '';
    savedRange.current = null;
    onChange('');
    editor.focus();
  }, [onChange]);

  // Remember the caret position before focus leaves the editor (e.g. clicking a toolbar button or file dialog).
  const saveSelection = useCallback(() => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editorRef.current?.contains(sel.anchorNode)) {
      savedRange.current = sel.getRangeAt(0).cloneRange();
    }
  }, []);

  const insertHtmlAtCaret = useCallback(
    (html: string) => {
      const editor = editorRef.current;
      if (!editor) return;
      editor.focus();
      const sel = window.getSelection();
      if (savedRange.current && sel) {
        sel.removeAllRanges();
        sel.addRange(savedRange.current);
      }
      document.execCommand('insertHTML', false, html);
      onChange(editor.innerHTML);
    },
    [onChange]
  );

  const handleImageFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith('image/')) {
        onError?.('Please choose an image file.');
        return;
      }
      const passkey = getPasskey?.() || '';
      const formData = new FormData();
      formData.append('file', file);
      formData.append('passkey', passkey);
      setUploading(true);
      try {
        const res = await fetch('/api/blog/upload', { method: 'POST', body: formData });
        const data = await res.json();
        if (data.success && data.url) {
          // Wrap in a block and add a trailing empty paragraph so the caret lands below the image and typing can continue.
          insertHtmlAtCaret(
            `<p style="text-align:center;margin:1rem 0;"><img src="${data.url}" alt="" style="max-width:100%;height:auto;border-radius:0.75rem;" /></p><p><br/></p>`
          );
        } else {
          onError?.(data.error || 'Image upload failed.');
        }
      } catch {
        onError?.('Network error while uploading image.');
      } finally {
        setUploading(false);
      }
    },
    [getPasskey, insertHtmlAtCaret, onError]
  );

  const onFileSelected = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleImageFile(file);
      e.target.value = '';
    },
    [handleImageFile]
  );

  const insertLink = useCallback(() => {
    const url = window.prompt('Enter the URL');
    if (!url) return;
    const href = normalizeHref(url.trim());

    // If text is selected, use it as the anchor text; otherwise ask for one (defaulting to the URL).
    const selectedText = savedRange.current && !savedRange.current.collapsed
      ? savedRange.current.toString()
      : '';
    const text = selectedText || window.prompt('Link text (leave blank to use the URL)', '')?.trim() || href;

    insertHtmlAtCaret(
      `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text)}</a>`
    );
  }, [insertHtmlAtCaret]);

  // Keep pasted links clickable: linkify URLs in plain-text pastes instead of dropping them to text.
  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLDivElement>) => {
      const cd = e.clipboardData;
      if (!cd) return;
      // Rich HTML pastes already carry their <a> tags — let the browser keep them.
      if (cd.getData('text/html')) return;

      const text = cd.getData('text/plain');
      if (!text) return;

      URL_RE.lastIndex = 0;
      if (!URL_RE.test(text)) return; // no URLs — default plain paste is fine

      e.preventDefault();
      saveSelection();
      URL_RE.lastIndex = 0;
      let html = '';
      let last = 0;
      let m: RegExpExecArray | null;
      while ((m = URL_RE.exec(text)) !== null) {
        html += escapeHtml(text.slice(last, m.index));
        // Trim trailing punctuation that commonly hugs a URL in prose.
        const trailing = m[0].match(/[.,;:!?)\]}'"]+$/)?.[0] ?? '';
        const raw = m[0].slice(0, m[0].length - trailing.length);
        const href = normalizeHref(raw);
        html += `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(raw)}</a>${escapeHtml(trailing)}`;
        last = m.index + m[0].length;
      }
      html += escapeHtml(text.slice(last));
      html = html.replace(/\r?\n/g, '<br>');

      insertHtmlAtCaret(html);
    },
    [insertHtmlAtCaret, saveSelection]
  );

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
      {/* Clear-all confirmation */}
      {confirmClear && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-950/60 backdrop-blur-sm p-4"
          onMouseDown={() => setConfirmClear(false)}
        >
          <div
            className="bg-white rounded-3xl p-7 w-full max-w-sm shadow-[0_30px_60px_rgba(0,0,0,0.25)]"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-2xl bg-red-50 flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="text-brand-950 font-black text-base">Clear all content?</h3>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              This removes everything in the article body, including images. This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-5 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition-all"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmClearAll}
                className="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-red-600 hover:bg-red-700 transition-all shadow-lg shadow-red-500/20"
              >
                Clear all
              </button>
            </div>
          </div>
        </div>
      )}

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

        {/* Insert link */}
        <button
          type="button"
          title="Insert Link"
          onMouseDown={(e) => {
            e.preventDefault();
            saveSelection();
          }}
          onClick={insertLink}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-600 hover:text-brand-700 transition-all"
        >
          <Link2 className="w-3.5 h-3.5" />
        </button>

        {/* Insert image */}
        <button
          type="button"
          title="Add Image"
          disabled={uploading}
          onMouseDown={(e) => {
            e.preventDefault();
            saveSelection();
          }}
          onClick={() => fileInputRef.current?.click()}
          className="h-8 px-2 flex items-center gap-1.5 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-brand-700 transition-all disabled:opacity-50 disabled:cursor-wait"
        >
          {uploading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <ImagePlus className="w-3.5 h-3.5" />
          )}
          <span className="text-[11px] font-semibold">
            {uploading ? 'Uploading…' : 'Image'}
          </span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onFileSelected}
        />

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

        {/* Clear All Content */}
        <button
          type="button"
          title="Clear All Content"
          onMouseDown={(e) => {
            e.preventDefault();
            requestClearAll();
          }}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-slate-600 hover:text-red-600 transition-all"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Editable area */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        onPaste={handlePaste}
        onKeyUp={saveSelection}
        onMouseUp={saveSelection}
        onBlur={saveSelection}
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
        [contenteditable] img { max-width: 100%; height: auto; border-radius: 0.75rem; margin: 1rem 0; }
        [contenteditable] a { color: #0F52BA; text-decoration: underline; }
      `}</style>
    </div>
  );
}
