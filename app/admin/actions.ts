"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/auth/requireAdminSession";

export interface ActionResult {
  ok: boolean;
  error?: string;
}

export async function confirmTeam(teamId: string): Promise<ActionResult> {
  if (!(await requireAdminSession())) return { ok: false, error: "Not authenticated." };

  try {
    await prisma.team.update({
      where: { id: teamId },
      data: { status: "CONFIRMED", rejectionReason: null },
    });
  } catch {
    return { ok: false, error: "Couldn't update that team — try again." };
  }
  revalidatePath("/admin");
  return { ok: true };
}

export async function rejectTeam(teamId: string, reason: string): Promise<ActionResult> {
  if (!(await requireAdminSession())) return { ok: false, error: "Not authenticated." };

  try {
    await prisma.team.update({
      where: { id: teamId },
      data: { status: "REJECTED", rejectionReason: reason || null },
    });
  } catch {
    return { ok: false, error: "Couldn't update that team — try again." };
  }
  revalidatePath("/admin");
  return { ok: true };
}

/**
 * Edit covers the real-world edge cases from the PRD (§10): wrong email,
 * member drop-out, duplicate payment, etc.
 */
export async function editTeamName(teamId: string, name: string): Promise<ActionResult> {
  if (!(await requireAdminSession())) return { ok: false, error: "Not authenticated." };
  if (!name.trim()) return { ok: false, error: "Team name can't be empty." };

  try {
    await prisma.team.update({ where: { id: teamId }, data: { name: name.trim() } });
  } catch {
    return { ok: false, error: "Couldn't update that team — try again." };
  }
  revalidatePath("/admin");
  return { ok: true };
}

export interface MemberEditInput {
  name: string;
  college: string;
  collegeEmail: string;
  phone: string;
}

/** Fixes a wrong email/college/name/phone on an existing member row. */
export async function editMember(memberId: string, data: MemberEditInput): Promise<ActionResult> {
  if (!(await requireAdminSession())) return { ok: false, error: "Not authenticated." };
  if (!data.name.trim() || !data.college.trim() || !data.collegeEmail.trim()) {
    return { ok: false, error: "Name, college, and email can't be empty." };
  }

  try {
    await prisma.member.update({
      where: { id: memberId },
      data: {
        name: data.name.trim(),
        college: data.college.trim(),
        collegeEmail: data.collegeEmail.trim(),
        phone: data.phone.trim() || null,
      },
    });
  } catch {
    return { ok: false, error: "Couldn't update that member — try again." };
  }
  revalidatePath("/admin");
  return { ok: true };
}

/** A member drops out after registering — remove them without touching
 * the rest of the team. Refuses to remove the captain (swap captain
 * status first, or handle via support — deleting the captain row would
 * leave the team without one, which the schema doesn't forbid but the
 * dashboard's captain-display logic assumes exists). */
export async function removeMember(memberId: string, isCaptain: boolean): Promise<ActionResult> {
  if (!(await requireAdminSession())) return { ok: false, error: "Not authenticated." };
  if (isCaptain) {
    return { ok: false, error: "Can't remove the captain — edit their details instead." };
  }

  try {
    await prisma.member.delete({ where: { id: memberId } });
  } catch {
    return { ok: false, error: "Couldn't remove that member — try again." };
  }
  revalidatePath("/admin");
  return { ok: true };
}

/** A team that registered solo, or with 2, wants to add someone — caps
 * out at 3 total (matches the registration-time limit in the PRD). */
export async function addMember(teamId: string, data: MemberEditInput): Promise<ActionResult> {
  if (!(await requireAdminSession())) return { ok: false, error: "Not authenticated." };
  if (!data.name.trim() || !data.college.trim() || !data.collegeEmail.trim()) {
    return { ok: false, error: "Name, college, and email can't be empty." };
  }

  try {
    const count = await prisma.member.count({ where: { teamId } });
    if (count >= 3) {
      return { ok: false, error: "A team is at most 3 people — remove someone first." };
    }
    await prisma.member.create({
      data: {
        teamId,
        name: data.name.trim(),
        college: data.college.trim(),
        collegeEmail: data.collegeEmail.trim(),
        phone: data.phone.trim() || null,
        isCaptain: false,
      },
    });
  } catch {
    return { ok: false, error: "Couldn't add that member — try again." };
  }
  revalidatePath("/admin");
  return { ok: true };
}
