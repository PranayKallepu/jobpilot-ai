"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { applicationSchema, ApplicationInput } from "@/lib/validations/application";
import { revalidatePath } from "next/cache";

async function getUserId() {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized. Please log in.");
  }
  return session.user.id;
}

export async function createApplication(input: ApplicationInput) {
  try {
    const userId = await getUserId();
    const validated = applicationSchema.parse(input);

    const application = await prisma.application.create({
      data: {
        userId,
        company: validated.company,
        role: validated.role,
        jobPortal: validated.jobPortal,
        status: validated.status,
        notes: validated.notes || null,
        jobDescription: validated.jobDescription || null,
      },
    });

    revalidatePath("/dashboard");
    return { success: true, data: application };
  } catch (error: any) {
    console.error("Error creating application:", error);
    return { success: false, error: error.message || "Failed to create application" };
  }
}

export async function getApplications(filters?: {
  query?: string;
  status?: string;
  portal?: string;
  sortBy?: "newest" | "oldest" | "company_asc" | "company_desc";
}) {
  try {
    const userId = await getUserId();

    const where: any = { userId };

    if (filters?.status && filters.status !== "ALL") {
      where.status = filters.status;
    }

    if (filters?.portal && filters.portal !== "ALL") {
      where.jobPortal = filters.portal;
    }

    if (filters?.query) {
      where.OR = [
        { company: { contains: filters.query, mode: "insensitive" } },
        { role: { contains: filters.query, mode: "insensitive" } },
        { notes: { contains: filters.query, mode: "insensitive" } },
      ];
    }

    let orderBy: any = { createdAt: "desc" };
    if (filters?.sortBy === "oldest") {
      orderBy = { createdAt: "asc" };
    } else if (filters?.sortBy === "company_asc") {
      orderBy = { company: "asc" };
    } else if (filters?.sortBy === "company_desc") {
      orderBy = { company: "desc" };
    }

    const applications = await prisma.application.findMany({
      where,
      orderBy,
      include: {
        resumeVersion: true,
        analyses: {
          orderBy: { createdAt: "desc" },
          take: 1,
        },
      },
    });

    return { success: true, data: applications };
  } catch (error: any) {
    console.error("Error fetching applications:", error);
    return { success: false, error: error.message || "Failed to fetch applications" };
  }
}

export async function getApplicationById(id: string) {
  try {
    const userId = await getUserId();

    const application = await prisma.application.findFirst({
      where: { id, userId },
      include: {
        resumeVersion: true,
        analyses: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!application) {
      return { success: false, error: "Application not found" };
    }

    return { success: true, data: application };
  } catch (error: any) {
    console.error("Error fetching application details:", error);
    return { success: false, error: error.message || "Failed to fetch application" };
  }
}

export async function updateApplication(id: string, input: Partial<ApplicationInput>) {
  try {
    const userId = await getUserId();
    
    const existing = await prisma.application.findFirst({
      where: { id, userId }
    });
    if (!existing) {
      return { success: false, error: "Application not found or unauthorized" };
    }

    const application = await prisma.application.update({
      where: { id },
      data: {
        company: input.company,
        role: input.role,
        jobPortal: input.jobPortal,
        status: input.status,
        notes: input.notes !== undefined ? (input.notes || null) : undefined,
        jobDescription: input.jobDescription !== undefined ? (input.jobDescription || null) : undefined,
      },
    });

    revalidatePath("/dashboard");
    revalidatePath(`/dashboard/applications/${id}`);
    return { success: true, data: application };
  } catch (error: any) {
    console.error("Error updating application:", error);
    return { success: false, error: error.message || "Failed to update application" };
  }
}

export async function deleteApplication(id: string) {
  try {
    const userId = await getUserId();

    const existing = await prisma.application.findFirst({
      where: { id, userId }
    });
    if (!existing) {
      return { success: false, error: "Application not found or unauthorized" };
    }

    await prisma.application.delete({
      where: { id },
    });

    revalidatePath("/dashboard");
    return { success: true };
  } catch (error: any) {
    console.error("Error deleting application:", error);
    return { success: false, error: error.message || "Failed to delete application" };
  }
}
