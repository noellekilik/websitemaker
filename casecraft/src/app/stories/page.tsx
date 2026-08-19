"use client";

import { useState } from "react";
import HydrationGate from "@/components/HydrationGate";
import { useStore, newId } from "@/lib/store";
import { BehavioralStory } from "@/lib/types";

const PROMPTS = [
  "Tell Me About Yourself",
  "Why Consulting?",
  "Why This Firm?",
  "Leadership",
  "Conflict",
  "Failure",
  "Initiative",
  "Teamwork",
  "Influence",
  "Feedback",
  "Strengths",
  "Weaknesses",
];

const BLANK: Omit<BehavioralStory, "id"> = { prompt: PROMPTS[0], situation: "", task: "", action: "", result: "", reflection: "" };

function StoriesContent() {
  const stories = useStore((s) => s.progress.behavioralStories);
  const saveBehavioralStory = useStore((s) => s.saveBehavioralStory);
  const deleteBehavioralStory = useStore((s) => s.deleteBehavioralStory);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Omit<BehavioralStory, "id">>(BLANK);

  function startNew() {
    setDraft(BLANK);
    setEditingId("new");
  }

  function startEdit(story: BehavioralStory) {
    setDraft(story);
    setEditingId(story.id);
  }

  function save() {
    saveBehavioralStory({ id: editingId === "new" ? newId() : editingId!, ...draft });
    setEditingId(null);
  }

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-8 flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Story Bank</h1>
          <p className="text-slate-500 text-sm mt-1">STAR+ stories for behavioral / fit questions, saved locally.</p>
        </div>
        <button onClick={startNew} className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">
          + New Story
        </button>
      </div>

      {editingId && (
        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5 flex flex-col gap-3">
          <select
            value={draft.prompt}
            onChange={(e) => setDraft({ ...draft, prompt: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm self-start"
          >
            {PROMPTS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          {(["situation", "task", "action", "result", "reflection"] as const).map((field) => (
            <div key={field}>
              <label className="text-xs font-semibold uppercase text-slate-500">{field}</label>
              <textarea
                value={draft[field]}
                onChange={(e) => setDraft({ ...draft, [field]: e.target.value })}
                rows={2}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
          ))}
          <div className="flex gap-2">
            <button onClick={save} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
              Save Story
            </button>
            <button onClick={() => setEditingId(null)} className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-200">
              Cancel
            </button>
          </div>
        </div>
      )}

      {stories.length === 0 && !editingId && (
        <p className="text-sm text-slate-500 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          No stories saved yet. Add your first one.
        </p>
      )}

      <div className="flex flex-col gap-3">
        {stories.map((s) => (
          <div key={s.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold uppercase tracking-wide text-blue-600 bg-blue-50 rounded-full px-2.5 py-1">{s.prompt}</span>
              <div className="flex gap-3">
                <button onClick={() => startEdit(s)} className="text-xs text-blue-600 hover:underline">
                  Edit
                </button>
                <button onClick={() => deleteBehavioralStory(s.id)} className="text-xs text-red-500 hover:underline">
                  Delete
                </button>
              </div>
            </div>
            <p className="text-sm text-slate-700 line-clamp-2">{s.situation}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function StoriesPage() {
  return (
    <HydrationGate>
      <StoriesContent />
    </HydrationGate>
  );
}
