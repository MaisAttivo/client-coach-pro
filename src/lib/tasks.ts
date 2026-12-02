import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type Task = Database["public"]["Tables"]["tasks"]["Row"];
export type TaskInsert = Database["public"]["Tables"]["tasks"]["Insert"];
export type TaskUpdate = Database["public"]["Tables"]["tasks"]["Update"];

export const SISTEMAS = [
  { id: "geral", label: "Geral" },
  { id: "pt", label: "PT Manager" },
  { id: "financas", label: "Finanças" },
  { id: "imobiliario", label: "Imobiliário" },
  { id: "pc", label: "PC Componentes" },
  { id: "casa", label: "Casa Nova" },
  { id: "jogos", label: "Jogos" },
  { id: "pessoal", label: "Pessoal" },
] as const;

export const PRIORIDADES = [
  { value: 0, label: "Baixa" },
  { value: 1, label: "Normal" },
  { value: 2, label: "Alta" },
] as const;

export function sistemaLabel(id: string) {
  return SISTEMAS.find((s) => s.id === id)?.label ?? id;
}

export async function listTasks(): Promise<Task[]> {
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .order("done", { ascending: true })
    .order("prioridade", { ascending: false })
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function createTask(input: Omit<TaskInsert, "owner_id">) {
  const { data: u } = await supabase.auth.getUser();
  const uid = u.user?.id;
  if (!uid) throw new Error("Não autenticado");
  const { data, error } = await supabase
    .from("tasks")
    .insert({ ...input, owner_id: uid })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateTask(id: string, patch: TaskUpdate) {
  const { data, error } = await supabase
    .from("tasks")
    .update(patch)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export const RECORRENCIAS = [
  { id: "nenhuma", label: "Não repete" },
  { id: "semanal", label: "Semanal" },
  { id: "mensal", label: "Mensal" },
] as const;

function fmt(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function nextDue(from: string | null, rec: string): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const base = from ? new Date(from + "T00:00:00") : new Date(today);
  do {
    if (rec === "semanal") base.setDate(base.getDate() + 7);
    else base.setMonth(base.getMonth() + 1);
  } while (base <= today);
  return fmt(base);
}

export async function toggleTask(id: string, done: boolean, task?: Task) {
  if (done && task && task.recorrencia && task.recorrencia !== "nenhuma") {
    return updateTask(id, {
      done: false,
      done_at: new Date().toISOString(),
      due_date: nextDue(task.due_date, task.recorrencia),
    });
  }
  return updateTask(id, { done, done_at: done ? new Date().toISOString() : null });
}

export async function deleteTask(id: string) {
  const { error } = await supabase.from("tasks").delete().eq("id", id);
  if (error) throw error;
}

export async function clearDone() {
  const { error } = await supabase.from("tasks").delete().eq("done", true);
  if (error) throw error;
}
