"use client";

import { useState, useTransition } from "react";
import { editMember, removeMember, addMember, type MemberEditInput } from "@/app/admin/actions";

interface Member {
  id: string;
  name: string;
  college: string;
  collegeEmail: string;
  phone: string | null;
  isCaptain: boolean;
}

const fieldClass =
  "w-full border border-static-grey/30 bg-[#050505] px-2.5 py-1.5 font-[var(--font-data)] text-xs text-signal-white focus:border-signal-green focus:outline-none transition-colors";

const EMPTY: MemberEditInput = { name: "", college: "", collegeEmail: "", phone: "" };

export function MemberEditor({ teamId, members }: { teamId: string; members: Member[] }) {
  return (
    <div className="space-y-3">
      {members.map((m) => (
        <MemberRow key={m.id} member={m} />
      ))}
      {members.length < 3 && <AddMemberForm teamId={teamId} />}
    </div>
  );
}

function MemberRow({ member }: { member: Member }) {
  const [editing, setEditing] = useState(false);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false);
  const [form, setForm] = useState<MemberEditInput>({
    name: member.name,
    college: member.college,
    collegeEmail: member.collegeEmail,
    phone: member.phone ?? "",
  });
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  if (!editing) {
    return (
      <div className="flex items-start justify-between gap-2 border border-static-grey/20 bg-[#050505] p-3 font-[var(--font-data)]">
        <div className="text-xs space-y-0.5">
          <div>
            <span className="font-bold text-signal-white">{member.name}</span>{" "}
            {member.isCaptain && <span className="text-signal-green font-semibold">[captain]</span>}
          </div>
          <span className="block text-static-grey/70">
            {member.college} · {member.collegeEmail} {member.phone && `· ${member.phone}`}
          </span>
          {error && <span className="block text-corruption-violet">&gt; {error}</span>}
          {showRemoveConfirm && (
            <div className="mt-2 flex items-center gap-2 border-t border-corruption-violet/30 pt-2">
              <span className="text-xs text-corruption-violet">Remove member?</span>
              <button
                disabled={isPending}
                onClick={() =>
                  startTransition(async () => {
                    setError(null);
                    const result = await removeMember(member.id, member.isCaptain);
                    if (!result.ok) setError(result.error ?? "Failed");
                    else setShowRemoveConfirm(false);
                  })
                }
                className="text-xs font-bold text-corruption-violet hover:underline disabled:opacity-40"
              >
                [YES]
              </button>
              <button
                onClick={() => setShowRemoveConfirm(false)}
                className="text-xs text-static-grey hover:text-signal-white"
              >
                [NO]
              </button>
            </div>
          )}
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={() => setEditing(true)}
            className="border border-static-grey/30 px-2 py-0.5 text-xs text-static-grey hover:border-signal-green hover:text-signal-green transition-colors"
          >
            ./edit
          </button>
          {!member.isCaptain && (
            <button
              disabled={isPending}
              onClick={() => setShowRemoveConfirm(true)}
              className="border border-corruption-violet/40 px-2 py-0.5 text-xs text-corruption-violet hover:border-corruption-violet hover:bg-corruption-violet/10 disabled:opacity-40 transition-colors"
            >
              ./remove
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2 border border-signal-green/40 bg-[#050505] p-3 font-[var(--font-data)]">
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className={fieldClass}
      />
      <input
        placeholder="College"
        value={form.college}
        onChange={(e) => setForm({ ...form, college: e.target.value })}
        className={fieldClass}
      />
      <input
        placeholder="College email"
        value={form.collegeEmail}
        onChange={(e) => setForm({ ...form, collegeEmail: e.target.value })}
        className={fieldClass}
      />
      <input
        placeholder="Phone (optional)"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        className={fieldClass}
      />
      {error && <p className="text-xs text-corruption-violet">&gt; {error}</p>}
      <div className="flex gap-2 pt-1">
        <button
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              setError(null);
              const result = await editMember(member.id, form);
              if (!result.ok) setError(result.error ?? "Failed");
              else setEditing(false);
            })
          }
          className="border border-signal-green bg-signal-green px-3 py-1 font-[var(--font-display)] text-xs font-bold text-void hover:bg-transparent hover:text-signal-green disabled:opacity-40 transition-colors"
        >
          ./save
        </button>
        <button
          onClick={() => {
            setEditing(false);
            setError(null);
            setForm({
              name: member.name,
              college: member.college,
              collegeEmail: member.collegeEmail,
              phone: member.phone ?? "",
            });
          }}
          className="border border-static-grey/40 px-3 py-1 font-[var(--font-display)] text-xs text-static-grey hover:text-signal-white transition-colors"
        >
          cancel
        </button>
      </div>
    </div>
  );
}

function AddMemberForm({ teamId }: { teamId: string }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<MemberEditInput>(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="border border-static-grey/40 px-3 py-1.5 font-[var(--font-data)] text-xs text-static-grey hover:border-signal-green hover:text-signal-green transition-colors"
      >
        + ./add_member
      </button>
    );
  }

  return (
    <div className="space-y-2 border border-static-grey/30 bg-[#050505] p-3 font-[var(--font-data)]">
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className={fieldClass}
      />
      <input
        placeholder="College"
        value={form.college}
        onChange={(e) => setForm({ ...form, college: e.target.value })}
        className={fieldClass}
      />
      <input
        placeholder="College email"
        value={form.collegeEmail}
        onChange={(e) => setForm({ ...form, collegeEmail: e.target.value })}
        className={fieldClass}
      />
      <input
        placeholder="Phone (optional)"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        className={fieldClass}
      />
      {error && <p className="text-xs text-corruption-violet">&gt; {error}</p>}
      <div className="flex gap-2 pt-1">
        <button
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              setError(null);
              const result = await addMember(teamId, form);
              if (!result.ok) setError(result.error ?? "Failed");
              else {
                setForm(EMPTY);
                setOpen(false);
              }
            })
          }
          className="border border-signal-green bg-signal-green px-3 py-1 font-[var(--font-display)] text-xs font-bold text-void hover:bg-transparent hover:text-signal-green disabled:opacity-40 transition-colors"
        >
          ./add
        </button>
        <button
          onClick={() => {
            setOpen(false);
            setError(null);
            setForm(EMPTY);
          }}
          className="border border-static-grey/40 px-3 py-1 font-[var(--font-display)] text-xs text-static-grey hover:text-signal-white transition-colors"
        >
          cancel
        </button>
      </div>
    </div>
  );
}
