import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowDownToLine, ArrowLeft, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fmtEUR } from "@/lib/fin-shared";
import {
  deleteSale, deleteWithdrawal, listSales, listWithdrawals, saleProfit, saveSale, saveWithdrawal,
  walletSummary, type PcSale, type PcWithdrawal,
} from "@/lib/pc-componentes";

export const Route = createFileRoute("/_authenticated/pc")({
  head: () => ({
    meta: [
      { title: "PC Componentes — JP HUB" },
      { name: "description", content: "Vendas PC Componentes: lucro ganho, levantamentos e saldo por retirar." },
      { property: "og:title", content: "PC Componentes — JP HUB" },
      { property: "og:description", content: "Controlo de vendas e carteira PC Componentes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PcPage,
});

const today = () => new Date().toISOString().slice(0, 10);
const fmtDate = (d: string) => d.split("-").reverse().join("/");

function PcPage() {
  const qc = useQueryClient();
  const { data: sales = [] } = useQuery({ queryKey: ["pc_sales"], queryFn: listSales });
  const { data: wds = [] } = useQuery({ queryKey: ["pc_withdrawals"], queryFn: listWithdrawals });
  const [tab, setTab] = useState<"vendas" | "levantamentos">("vendas");
  const [saleDlg, setSaleDlg] = useState<{ open: boolean; sale: PcSale | null }>({ open: false, sale: null });
  const [wdDlg, setWdDlg] = useState<{ open: boolean; wd: PcWithdrawal | null }>({ open: false, wd: null });
  const s = walletSummary(sales, wds);
  const inv = () => {
    qc.invalidateQueries({ queryKey: ["pc_sales"] });
    qc.invalidateQueries({ queryKey: ["pc_withdrawals"] });
  };
  const delSale = useMutation({ mutationFn: deleteSale, onSuccess: inv, onError: (e: Error) => toast.error(e.message) });
  const delWd = useMutation({ mutationFn: deleteWithdrawal, onSuccess: inv, onError: (e: Error) => toast.error(e.message) });

  return (
    <div className="min-h-screen bg-background">
      <header className="max-w-2xl mx-auto px-5 pt-8 pb-2">
        <Link to="/hub" className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-3 h-3" /> Hub
        </Link>
        <h1 className="font-display text-3xl leading-none mt-2 font-semibold tracking-tight">PC Componentes</h1>
      </header>

      <main className="max-w-2xl mx-auto px-5 pb-20">
        <div className="mt-5 bg-surface border border-primary/30 rounded-2xl p-5">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Por retirar</p>
          <p className="font-display text-4xl font-semibold mt-1 text-primary">{fmtEUR(s.disponivel)}</p>
          <Button className="mt-4 w-full" onClick={() => setWdDlg({ open: true, wd: null })} disabled={s.disponivel <= 0}>
            <ArrowDownToLine className="w-4 h-4 mr-2" /> Retirar para a conta
          </Button>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          <Stat label="Ganho total" value={s.ganho} />
          <Stat label="Já retirado" value={s.retirado} />
          <Stat label="Vendido" value={s.vendido} />
        </div>

        <div className="flex items-center justify-between mt-8">
          <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
            <TabsList>
              <TabsTrigger value="vendas">Vendas ({sales.length})</TabsTrigger>
              <TabsTrigger value="levantamentos">Levantamentos ({wds.length})</TabsTrigger>
            </TabsList>
          </Tabs>
          {tab === "vendas" && (
            <Button size="sm" onClick={() => setSaleDlg({ open: true, sale: null })}>
              <Plus className="w-4 h-4 mr-1" /> Venda
            </Button>
          )}
        </div>

        <ul className="mt-4 space-y-2">
          {tab === "vendas" && sales.map((x) => {
            const p = saleProfit(x);
            return (
              <li key={x.id} className="bg-surface border border-border rounded-xl px-3 py-3 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{x.descricao || "Venda"}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {fmtDate(x.data)} · custo {fmtEUR(Number(x.preco_custo))} · venda {fmtEUR(Number(x.preco_venda))}
                  </p>
                </div>
                <span className={`text-sm font-semibold ${p < 0 ? "text-destructive" : "text-primary"}`}>
                  {p >= 0 ? "+" : ""}{fmtEUR(p)}
                </span>
                <RowActions onEdit={() => setSaleDlg({ open: true, sale: x })} onDelete={() => confirm("Eliminar venda?") && delSale.mutate(x.id)} />
              </li>
            );
          })}
          {tab === "levantamentos" && wds.map((x) => (
            <li key={x.id} className="bg-surface border border-border rounded-xl px-3 py-3 flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm">{fmtDate(x.data)}</p>
                {x.notas && <p className="text-[11px] text-muted-foreground truncate">{x.notas}</p>}
              </div>
              <span className="text-sm font-semibold">−{fmtEUR(Number(x.valor))}</span>
              <RowActions onEdit={() => setWdDlg({ open: true, wd: x })} onDelete={() => confirm("Eliminar levantamento?") && delWd.mutate(x.id)} />
            </li>
          ))}
          {((tab === "vendas" && !sales.length) || (tab === "levantamentos" && !wds.length)) && (
            <li className="text-center text-xs text-muted-foreground border border-dashed border-border rounded-2xl py-10">
              {tab === "vendas" ? "Ainda sem vendas." : "Ainda sem levantamentos."}
            </li>
          )}
        </ul>
      </main>

      <SaleDialog key={`s-${saleDlg.sale?.id ?? "new"}-${saleDlg.open}`} open={saleDlg.open} sale={saleDlg.sale}
        onOpenChange={(o) => setSaleDlg((d) => ({ ...d, open: o }))} onSaved={inv} />
      <WithdrawalDialog key={`w-${wdDlg.wd?.id ?? "new"}-${wdDlg.open}`} open={wdDlg.open} wd={wdDlg.wd} disponivel={s.disponivel}
        onOpenChange={(o) => setWdDlg((d) => ({ ...d, open: o }))} onSaved={inv} />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-surface border border-border rounded-xl p-3">
      <p className="text-[9px] uppercase tracking-[0.16em] text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold mt-1">{fmtEUR(value)}</p>
    </div>
  );
}

function RowActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return (
    <div className="flex items-center">
      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onEdit} aria-label="Editar"><Pencil className="w-3.5 h-3.5" /></Button>
      <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-destructive" onClick={onDelete} aria-label="Eliminar"><Trash2 className="w-3.5 h-3.5" /></Button>
    </div>
  );
}

function SaleDialog({ open, sale, onOpenChange, onSaved }: { open: boolean; sale: PcSale | null; onOpenChange: (o: boolean) => void; onSaved: () => void }) {
  const [data, setData] = useState(sale?.data ?? today());
  const [descricao, setDescricao] = useState(sale?.descricao ?? "");
  const [custo, setCusto] = useState(sale ? String(sale.preco_custo) : "");
  const [venda, setVenda] = useState(sale ? String(sale.preco_venda) : "");
  const [notas, setNotas] = useState(sale?.notas ?? "");
  const lucro = (Number(venda.replace(",", ".")) || 0) - (Number(custo.replace(",", ".")) || 0);
  const m = useMutation({
    mutationFn: () => saveSale(sale?.id ?? null, {
      data, descricao: descricao.trim() || null, notas: notas.trim() || null,
      preco_custo: Number(custo.replace(",", ".")) || 0, preco_venda: Number(venda.replace(",", ".")) || 0,
    }),
    onSuccess: () => { onSaved(); onOpenChange(false); toast.success("Venda guardada"); },
    onError: (e: Error) => toast.error(e.message),
  });
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>{sale ? "Editar venda" : "Nova venda"}</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <div><Label>Data da venda</Label><Input type="date" value={data} onChange={(e) => setData(e.target.value)} /></div>
          <div><Label>Produto (opcional)</Label><Input value={descricao} onChange={(e) => setDescricao(e.target.value)} placeholder="Ex: RTX 4070" /></div>
          <div className="grid grid-cols-2 gap-2">
            <div><Label>Preço de custo €</Label><Input inputMode="decimal" value={custo} onChange={(e) => setCusto(e.target.value)} /></div>
            <div><Label>Preço de venda €</Label><Input inputMode="decimal" value={venda} onChange={(e) => setVenda(e.target.value)} /></div>
          </div>
          <p className="text-sm">Lucro: <span className={lucro < 0 ? "text-destructive" : "text-primary"}>{fmtEUR(lucro)}</span></p>
          <div><Label>Notas</Label><Input value={notas} onChange={(e) => setNotas(e.target.value)} /></div>
        </div>
        <DialogFooter><Button onClick={() => m.mutate()} disabled={m.isPending || !data}>Guardar</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function WithdrawalDialog({ open, wd, disponivel, onOpenChange, onSaved }: { open: boolean; wd: PcWithdrawal | null; disponivel: number; onOpenChange: (o: boolean) => void; onSaved: () => void }) {
  const [data, setData] = useState(wd?.data ?? today());
  const [valor, setValor] = useState(wd ? String(wd.valor) : disponivel > 0 ? disponivel.toFixed(2) : "");
  const [notas, setNotas] = useState(wd?.notas ?? "");
  const v = Number(valor.replace(",", ".")) || 0;
  const m = useMutation({
    mutationFn: () => saveWithdrawal(wd?.id ?? null, { data, valor: v, notas: notas.trim() || null }),
    onSuccess: () => { onSaved(); onOpenChange(false); toast.success("Levantamento registado"); },
    onError: (e: Error) => toast.error(e.message),
  });
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>{wd ? "Editar levantamento" : "Retirar para a conta"}</DialogTitle></DialogHeader>
        <div className="space-y-3">
          {!wd && <p className="text-xs text-muted-foreground">Disponível: {fmtEUR(disponivel)}</p>}
          <div><Label>Valor €</Label><Input inputMode="decimal" value={valor} onChange={(e) => setValor(e.target.value)} /></div>
          <div><Label>Data</Label><Input type="date" value={data} onChange={(e) => setData(e.target.value)} /></div>
          <div><Label>Notas</Label><Input value={notas} onChange={(e) => setNotas(e.target.value)} /></div>
        </div>
        <DialogFooter><Button onClick={() => m.mutate()} disabled={m.isPending || v <= 0}>Confirmar</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
