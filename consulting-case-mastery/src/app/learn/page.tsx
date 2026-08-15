import { SkillMap } from "@/components/skills/SkillMap";

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">Skill Map</h1>
        <p className="mt-1 text-slate-500">20 modules, 130+ skills. Click any skill to open its lesson.</p>
      </div>
      <SkillMap />
    </div>
  );
}
