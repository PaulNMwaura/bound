
"use client";

import { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import CharacterCount from "@tiptap/extension-character-count";

export default function RichTextEditor({ value, onChange }) {

  const editor = useEditor({
    immediatelyRender: false,

    extensions: [
      StarterKit.configure({
        link: false,
      }),

      Link.configure({
        openOnClick: false,
        autolink: true,
        linkOnPaste: true,
      }),

      CharacterCount.configure({
        limit: 500,
      }),
    ],

    content: value || "",

    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  // Keep editor synchronized with externally loaded data
  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "");
    }
  }, [value, editor]);

  if (!editor) return null;

  const addLink = () => {
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Enter URL:", previousUrl || "https://");

    if (url === null) return;

    if (url === "") {
      editor.chain().focus().unsetLink().run();
      return;
    }

    editor.chain().focus().setLink({ href: url }).run();
  };

  const characterCount = editor.storage.characterCount.characters();

  return (
    <div className="w-full border border-black rounded-lg overflow-hidden">

      {/* Formatting toolbar */}
      <div className="flex flex-wrap items-center gap-2 p-2 border-b bg-gray-50">

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`px-3 py-1 rounded font-bold ${
            editor.isActive("bold")
              ? "bg-gray-300"
              : "hover:bg-gray-200"
          }`}
          title="Bold"
        >
          B
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`px-3 py-1 rounded italic ${
            editor.isActive("italic")
              ? "bg-gray-300"
              : "hover:bg-gray-200"
          }`}
          title="Italic"
        >
          I
        </button>

        <button
          type="button"
          onClick={addLink}
          className={`px-3 py-1 rounded underline ${
            editor.isActive("link")
              ? "bg-gray-300"
              : "hover:bg-gray-200"
          }`}
          title="Add hyperlink"
        >
          Link
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().unsetLink().run()}
          className="px-3 py-1 rounded hover:bg-gray-200"
          title="Remove hyperlink"
        >
          Unlink
        </button>

      </div>

      {/* Editable content */}
      <div
        className="p-3 min-h-80 cursor-text bg-gray-400"
        onClick={() => editor.commands.focus()}
      >
        <EditorContent editor={editor} />
      </div>

      {/* Character counter */}
      <div className="text-sm text-gray-500 text-right p-2 border-t">
        {characterCount}/500 Characters
      </div>

    </div>
  );
}
