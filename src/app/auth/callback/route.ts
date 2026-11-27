import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
    // No tragar el error en silencio: sin esto, cualquier falla acá (link
    // ya usado, o abierto en un navegador/perfil distinto al que pidió el
    // magic link — el code verifier vive en una cookie de ESE navegador)
    // mandaba de vuelta a /login con la misma pinta de siempre, sin pista
    // de qué pasó.
    return NextResponse.redirect(
      `${origin}/login?error=${encodeURIComponent(error.message)}`,
    );
  }

  return NextResponse.redirect(
    `${origin}/login?error=${encodeURIComponent("El link no traía un código válido.")}`,
  );
}
