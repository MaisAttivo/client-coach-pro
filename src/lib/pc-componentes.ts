import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type PcSale = Database["public"]["Tables"]["pc_sales"]["Row"];
export type PcWithdrawal = Database["public"]["Tables"]["pc_withdrawals"]["Row"];

async function uid() {
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("Sessão expirada");
  return data.user.id;
}

export async function listSales(): Promise<PcSale[]> {
  const { data, error } = await supabase.from("pc_sales").select("*").order("data", { ascending: false }).order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}
export async function listWithdrawals(): Promise<PcWithdrawal[]> {
  const { data, error } = await supabase.from("pc_withdrawals").select("*").order("data", { ascending: false }).order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export type SaleInput = { data: string; descricao: string | null; preco_custo: number; preco_venda: number; notas: string | null };
export async function saveSale(id: string | null, input: SaleInput) {
  if (id) {
    const { error } = await supabase.from("pc_sales").update(input).eq("id", id);
    if (error) throw error;
  } else {
    const { error } = await supabase.from("pc_sales").insert({ ...input, owner_id: await uid() });
    if (error) throw error;
  }
}
export async function deleteSale(id: string) {
  const { error } = await supabase.from("pc_sales").delete().eq("id", id);
  if (error) throw error;
}

export type WithdrawalInput = { data: string; valor: number; notas: string | null };
export async function saveWithdrawal(id: string | null, input: WithdrawalInput) {
  if (id) {
    const { error } = await supabase.from("pc_withdrawals").update(input).eq("id", id);
    if (error) throw error;
  } else {
    const { error } = await supabase.from("pc_withdrawals").insert({ ...input, owner_id: await uid() });
    if (error) throw error;
  }
}
export async function deleteWithdrawal(id: string) {
  const { error } = await supabase.from("pc_withdrawals").delete().eq("id", id);
  if (error) throw error;
}

/** Lucro de uma venda = preço de venda − preço de custo. */
export const saleProfit = (s: Pick<PcSale, "preco_custo" | "preco_venda">) =>
  Number(s.preco_venda) - Number(s.preco_custo);

/** Totais da carteira: ganho total (lucro), já retirado e disponível para retirar. */
export function walletSummary(sales: Pick<PcSale, "preco_custo" | "preco_venda">[], withdrawals: Pick<PcWithdrawal, "valor">[]) {
  const vendido = sales.reduce((s, x) => s + Number(x.preco_venda), 0);
  const custo = sales.reduce((s, x) => s + Number(x.preco_custo), 0);
  const ganho = vendido - custo;
  const retirado = withdrawals.reduce((s, x) => s + Number(x.valor), 0);
  return { vendido, custo, ganho, retirado, disponivel: ganho - retirado };
}
