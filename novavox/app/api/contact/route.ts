import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, projectType, budget, message } = body;

    // Server-side validation
    const errors: Record<string, string> = {};
    if (!firstName?.trim()) errors.firstName = "Le prénom est requis";
    if (!lastName?.trim()) errors.lastName = "Le nom est requis";
    if (!email?.trim()) {
      errors.email = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "L'email n'est pas valide";
    }
    if (!projectType) errors.projectType = "Veuillez sélectionner un type de projet";
    if (!message?.trim() || message.trim().length < 20) {
      errors.message = "Le message doit faire au moins 20 caractères";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    // In production, this would save to DB via Prisma and send an email notification
    // For now, we log and return success
    console.log("📩 New contact form submission:", {
      firstName, lastName, email, phone, projectType, budget,
      message: message.substring(0, 100) + "...",
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Votre message a bien été envoyé. Nous vous répondrons sous 24h.",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Une erreur est survenue. Veuillez réessayer." },
      { status: 500 }
    );
  }
}
