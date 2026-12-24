import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/** Cookie httpOnly com o token de acesso emitido pela API (o navegador nunca lê o token). */
export const SESSION_COOKIE = "imobil_session";

export const API_URL = process.env.API_INTERNAL_URL ?? "http://localhost:8000";

export type Me = {
  user_id: string;
  email: string;
  full_name: string;
  role: string;
  role_label: string;
  permissions: string[];
  tenant: { id: string; slug: string; name: string; document: string | null };
  mfa_enabled: boolean;
  /** perfis críticos (proprietário, administrador, financeiro) */
  mfa_recommended: boolean;
  /** a API envia e-mail (convite, "esqueci minha senha") */
  email_enabled: boolean;
};

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function getToken(): Promise<string | undefined> {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}

/** Chamada server-side à API com o token da sessão. 401 → volta ao login. */
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await getToken();
  if (!token) redirect("/entrar");
  const res = await fetch(`${API_URL}/api/v1${path}`, {
    ...init,
    cache: "no-store",
    headers: { ...init.headers, Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  });
  if (res.status === 401) redirect("/entrar?expirada=1");
  if (!res.ok) throw new ApiError(res.status, await errorMessage(res));
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

/** Mensagem legível a partir do corpo de erro do FastAPI (detail string ou lista de validação). */
async function errorMessage(res: Response): Promise<string> {
  try {
    const body = (await res.json()) as { detail?: unknown };
    if (typeof body.detail === "string") return body.detail;
    if (Array.isArray(body.detail)) {
      return body.detail
        .map((d: { loc?: unknown[]; msg?: string }) =>
          // mensagem escrita por nós (ex.: CPF inválido) já se explica; as demais levam o nome do campo
          d.msg?.startsWith("Value error, ")
            ? d.msg.slice("Value error, ".length)
            : `${String(d.loc?.at(-1) ?? "")}: ${d.msg ?? ""}`,
        )
        .join("; ");
    }
  } catch {
    /* corpo não-JSON */
  }
  return `Erro ${res.status}`;
}

export function can(me: Me, permission: string): boolean {
  return me.permissions.includes(permission);
}

export function getMe(): Promise<Me> {
  return api<Me>("/me");
}
