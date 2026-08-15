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
  "w-full border border-static-grey/40 bg-transparent px-2 py-1 text-xs text-signal-white focus:border-signal-green";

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
      <div className="flex items-start justify-between gap-2 border border-static-grey/20 p-2">
        <div className="text-sm">
          <span className="text-signal-white">{member.name}</span>{" "}
          {member.isCaptain && <span className="text-signal-green">(captain)</span>}
          <span className="block text-xs text-static-grey">
            {member.college} · {member.collegeEmail} {member.phone && `· ${member.phone}`}
          </span>
          {error && <span className="block text-xs text-corruption-violet">{error}</span>}
          {showRemoveConfirm && (
            <div className="mt-2 flex items-center gap-2 border-t border-corruption-violet/30 pt-2">
              <span className="text-xs text-corruption-violet">Remove this member?</span>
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
                className="font-[var(--font-data)] text-xs text-corruption-violet hover:underline disabled:opacity-40"
              >
                YES
              </button>
              <button
                onClick={() => setShowRemoveConfirm(false)}
                className="font-[var(--font-data)] text-xs text-static-grey hover:text-signal-white"
              >
                NO
              </button>
            </div>
          )}
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={() => setEditing(true)}
            className="font-[var(--font-data)] text-xs text-static-grey hover:text-signal-green"
          >
            EDIT
          </button>
          {!member.isCaptain && (
            <button
              disabled={isPending}
              onClick={() => setShowRemoveConfirm(true)}
              className="font-[var(--font-data)] text-xs text-corruption-violet hover:underline disabled:opacity-40"
            >
              REMOVE
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2 border border-signal-green/50 p-3">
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
      {error && <p className="text-xs text-corruption-violet">{error}</p>}
      <div className="flex gap-2">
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
          className="border border-signal-green px-3 py-1 text-xs text-signal-green hover:bg-signal-green hover:text-void disabled:opacity-40"
        >
          SAVE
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
          className="border border-static-grey/50 px-3 py-1 text-xs text-static-grey"
        >
          CANCEL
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
        className="border border-static-grey/50 px-3 py-1.5 font-[var(--font-data)] text-xs text-static-grey hover:border-signal-green hover:text-signal-green"
      >
        + ADD MEMBER
      </button>
    );
  }

  return (
    <div className="space-y-2 border border-static-grey/40 p-3">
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
      {error && <p className="text-xs text-corruption-violet">{error}</p>}
      <div className="flex gap-2">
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
          className="border border-signal-green px-3 py-1 text-xs text-signal-green hover:bg-signal-green hover:text-void disabled:opacity-40"
        >
          ADD
        </button>
        <button
          onClick={() => {
            setOpen(false);
            setError(null);
            setForm(EMPTY);
          }}
          className="border border-static-grey/50 px-3 py-1 text-xs text-static-grey"
        >
          CANCEL
        </button>
      </div>
    </div>
  );
}
