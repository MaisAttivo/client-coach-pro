import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type CasaDespesa = Database["public"]["Tables"]["casa_despesas"]["Row"];
export type Pagador = "eu" | "ela" | "conjunto";
export type ParaQuem = "ambos" | "eu" | "ela";

export const PARCEIRA = "Namorada";
export const PAGADORES: { id: Pagador; label: string }[] = [
  { id: "eu", label: "Eu" },
  { id: "ela", label: PARCEIRA },
  { id: "conjunto", label: "Conta conjunta" },
];
export const PARA_QUEM: { id: ParaQuem; label: string }[] = [
  { id: "ambos", label: "Os dois (50/50)" },
  { id: "eu", label: "Só para mim" },
  { id: "ela", label: `Só para a ${PARCEIRA.toLowerCase()}` },
];
export const CATEGORIAS = ["Móveis", "Eletrodomésticos", "Obras", "Decoração", "Mudança", "Cozinha", "Contratos", "Outros"];

type Mov = Pick<CasaDespesa, "tipo" | "valor" | "pago_por" | "para_quem">;

/** Positivo = a namorada deve-me; negativo = eu devo-lhe. */
export function movimentoSaldo(m: Mov): number {
  const v = Number(m.valor) || 0;
  if (m.tipo === "acerto") return m.pago_por === "eu" ? v : m.pago_por === "ela" ? -v : 0;
  if (m.pago_por === "eu") return m.para_quem === "ambos" ? v / 2 : m.para_quem === "ela" ? v : 0;
  if (m.pago_por === "ela") return m.para_quem === "ambos" ? -v / 2 : m.para_quem === "eu" ? -v : 0;
  return 0;
}

export function resumo(list: Mov[]) {
  let saldo = 0, total = 0, eu = 0, ela = 0, conjunto = 0;
  for (const m of list) {
    saldo += movimentoSaldo(m);
    if (m.tipo !== "despesa") continue;
    const v = Number(m.valor) || 0;
    total += v;
    if (m.pago_por === "eu") eu += v; else if (m.pago_por === "ela") ela += v; else conjunto += v;
  }
  return { saldo: Math.round(saldo * 100) / 100, total, eu, ela, conjunto };
}

async function uid() {
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("Sessão expirada");
  return data.user.id;
}
export async function listDespesas(): Promise<CasaDespesa[]> {
  const { data, error } = await supabase.from("casa_despesas").select("*").order("data", { ascending: false }).order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}
export type DespesaInput = { tipo: string; data: string; descricao: string; categoria: string | null; valor: number; pago_por: string; para_quem: string; notas: string | null };
export async function saveDespesa(id: string | null, input: DespesaInput) {
  const { error } = id
    ? await supabase.from("casa_despesas").update(input).eq("id", id)
    : await supabase.from("casa_despesas").insert({ ...input, owner_id: await uid() });
  if (error) throw error;
}
export async function deleteDespesa(id: string) {
  const { error } = await supabase.from("casa_despesas").delete().eq("id", id);
  if (error) throw error;
}
