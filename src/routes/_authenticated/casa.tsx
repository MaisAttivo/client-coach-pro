import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { ArrowLeft, Handshake, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fmtEUR } from "@/lib/fin-shared";
import {
  CATEGORIAS, PAGADORES, PARA_QUEM, PARCEIRA, deleteDespesa, listDespesas, movimentoSaldo, resumo, saveDespesa,
  type CasaDespesa,
} from "@/lib/casa-despesas";

export const Route = createFileRoute("/_authenticated/casa")({
  head: () => ({
    meta: [
      { title: "Casa Nova — JP HUB" },
      { name: "description", content: "Despesas da casa nova a dois: quem pagou o quê e quem deve a quem." },
      { property: "og:title", content: "Casa Nova — JP HUB" },
      { property: "og:description", content: "Despesas partilhadas da mudança e acerto de contas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CasaPage,
});

const today = () => new Date().toISOString().slice(0, 10);
const fmtDate = (d: string) => d.split("-").reverse().join("/");
const label = (arr: { id: string; label: string }[], id: string) => arr.find((x) => x.id === id)?.label ?? id;
type Filtro = "todas" | "eu" | "ela" | "conjunto" | "acertos";

function CasaPage() {
  const qc = useQueryClient();
  const { data: list = [] } = useQuery({ queryKey: ["casa_despesas"], queryFn: listDespesas });
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [dlg, setDlg] = useState<{ open: boolean; item: CasaDespesa | null; tipo: "despesa" | "acerto" }>({ open: false, item: null, tipo: "despesa" });
  const s = resumo(list);
  const inv = () => qc.invalidateQueries({ queryKey: ["casa_despesas"] });
  const del = useMutation({ mutationFn: deleteDespesa, onSuccess: inv, onError: (e: Error) => toast.error(e.message) });

  const shown = useMemo(() => list.filter((x) =>
    filtro === "todas" ? true : filtro === "acertos" ? x.tipo === "acerto" : x.tipo === "despesa" && x.pago_por === filtro), [list, filtro]);
  const porCategoria = useMemo(() => {
    const m = new Map<string, number>();
    for (const x of list) if (x.tipo === "despesa") m.set(x.categoria || "Outros", (m.get(x.categoria || "Outros") ?? 0) + Number(x.valor));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [list]);

  const saldoTxt = s.saldo === 0 ? "Contas certas" : s.saldo > 0 ? `${PARCEIRA} deve-te` : `Deves à ${PARCEIRA.toLowerCase()}`;

  return (
    <div className="min-h-screen bg-background">
      <header className="max-w-2xl mx-auto px-5 pt-8 pb-2">
        <Link to="/hub" className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-3 h-3" /> Hub
        </Link>
        <h1 className="font-display text-3xl leading-none mt-2 font-semibold tracking-tight">Casa Nova</h1>
      </header>

      <main className="max-w-2xl mx-auto px-5 pb-20">
        <div className="mt-5 bg-surface border border-primary/30 rounded-2xl p-5">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{saldoTxt}</p>
          <p className={`font-display text-4xl font-semibold mt-1 ${s.saldo < 0 ? "text-destructive" : "text-primary"}`}>{fmtEUR(Math.abs(s.saldo))}</p>
          <Button variant="outline" className="mt-4 w-full" disabled={s.saldo === 0}
            onClick={() => setDlg({ open: true, item: null, tipo: "acerto" })}>
            <Handshake className="w-4 h-4 mr-2" /> Registar acerto de contas
          </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
          <Stat label="Total gasto" value={s.total} />
          <Stat label="Pago por mim" value={s.eu} />
          <Stat label={`Pago ${PARCEIRA.toLowerCase()}`} value={s.ela} />
          <Stat label="Conta conjunta" value={s.conjunto} />
        </div>

        {porCategoria.length > 0 && (
          <div className="mt-6 bg-surface border border-border rounded-2xl p-4 space-y-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Por categoria</p>
            {porCategoria.map(([c, v]) => (
              <div key={c}>
                <div className="flex justify-between text-xs"><span>{c}</span><span>{fmtEUR(v)}</span></div>
                <div className="h-1.5 bg-background rounded-full mt-1 overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${s.total ? (v / s.total) * 100 : 0}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between gap-2 mt-8">
          <Tabs value={filtro} onValueChange={(v) => setFiltro(v as Filtro)} className="overflow-x-auto">
            <TabsList>
              <TabsTrigger value="todas">Todas</TabsTrigger>
              <TabsTrigger value="eu">Eu</TabsTrigger>
              <TabsTrigger value="ela">{PARCEIRA}</TabsTrigger>
              <TabsTrigger value="conjunto">Conjunta</TabsTrigger>
              <TabsTrigger value="acertos">Acertos</TabsTrigger>
            </TabsList>
          </Tabs>
          <Button size="sm" onClick={() => setDlg({ open: true, item: null, tipo: "despesa" })}>
            <Plus className="w-4 h-4 mr-1" /> Despesa
          </Button>
        </div>

        <ul className="mt-4 space-y-2">
          {shown.map((x) => {
            const efeito = movimentoSaldo(x);
            return (
              <li key={x.id} className="bg-surface border border-border rounded-xl px-3 py-3 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">
                    {x.tipo === "acerto" ? (x.pago_por === "eu" ? `Paguei à ${PARCEIRA.toLowerCase()}` : `${PARCEIRA} pagou-me`) : x.descricao || "Despesa"}
                  </p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {fmtDate(x.data)}
                    {x.tipo === "despesa" && ` · ${label(PAGADORES, x.pago_por)} · ${label(PARA_QUEM, x.para_quem)}`}
                    {x.categoria && ` · ${x.categoria}`}
                  </p>
                  {efeito !== 0 && (
                    <p className="text-[10px] text-muted-foreground">
                      {x.tipo === "acerto" ? "Abate na dívida" : efeito > 0 ? `${PARCEIRA} deve ${fmtEUR(efeito)}` : `Deves ${fmtEUR(-efeito)}`}
                    </p>
                  )}
                </div>
                <span className="text-sm font-semibold">{fmtEUR(Number(x.valor))}</span>
                <div className="flex items-center">
                  <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Editar"
                    onClick={() => setDlg({ open: true, item: x, tipo: x.tipo as "despesa" | "acerto" })}><Pencil className="w-3.5 h-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-destructive" aria-label="Eliminar"
                    onClick={() => confirm("Eliminar registo?") && del.mutate(x.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                </div>
              </li>
            );
          })}
          {!shown.length && (
            <li className="text-center text-xs text-muted-foreground border border-dashed border-border rounded-2xl py-10">Sem registos.</li>
          )}
        </ul>
      </main>

      <DespesaDialog key={`${dlg.item?.id ?? "new"}-${dlg.tipo}-${dlg.open}`} {...dlg} saldo={s.saldo}
        onOpenChange={(o) => setDlg((d) => ({ ...d, open: o }))} onSaved={inv} />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-surface border border-border rounded-xl p-3">
      <p className="text-[9px] uppercase tracking-[0.16em] text-muted-foreground truncate">{label}</p>
      <p className="text-sm font-semibold mt-1">{fmtEUR(value)}</p>
    </div>
  );
}

function Chips<T extends string>({ options, value, onChange }: { options: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <Button key={o.id} type="button" size="sm" variant={value === o.id ? "default" : "outline"} onClick={() => onChange(o.id)}>{o.label}</Button>
      ))}
    </div>
  );
}

function DespesaDialog({ open, item, tipo, saldo, onOpenChange, onSaved }: {
  open: boolean; item: CasaDespesa | null; tipo: "despesa" | "acerto"; saldo: number; onOpenChange: (o: boolean) => void; onSaved: () => void;
}) {
  const acerto = tipo === "acerto";
  const [data, setData] = useState(item?.data ?? today());
  const [descricao, setDescricao] = useState(item?.descricao ?? "");
  const [categoria, setCategoria] = useState(item?.categoria ?? "");
  const [valor, setValor] = useState(item ? String(item.valor) : acerto && saldo ? Math.abs(saldo).toFixed(2) : "");
  const [pagoPor, setPagoPor] = useState(item?.pago_por ?? (acerto ? (saldo > 0 ? "ela" : "eu") : "eu"));
  const [paraQuem, setParaQuem] = useState(item?.para_quem ?? "ambos");
  const [notas, setNotas] = useState(item?.notas ?? "");
  const v = Number(valor.replace(",", ".")) || 0;
  const m = useMutation({
    mutationFn: () => saveDespesa(item?.id ?? null, {
      tipo, data, valor: v, pago_por: pagoPor, para_quem: acerto ? "ambos" : paraQuem,
      descricao: acerto ? "Acerto de contas" : descricao.trim(), categoria: acerto ? null : categoria || null, notas: notas.trim() || null,
    }),
    onSuccess: () => { onSaved(); onOpenChange(false); toast.success("Guardado"); },
    onError: (e: Error) => toast.error(e.message),
  });
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle>{acerto ? "Acerto de contas" : item ? "Editar despesa" : "Nova despesa"}</DialogTitle></DialogHeader>
        <div className="space-y-3">
          {!acerto && <div><Label>O que foi comprado</Label><Input value={descricao} onChange={(e) => setDescricao(e.target.value)} placeholder="Ex: Sofá" /></div>}
          <div className="grid grid-cols-2 gap-2">
            <div><Label>Valor €</Label><Input inputMode="decimal" value={valor} onChange={(e) => setValor(e.target.value)} /></div>
            <div><Label>Data</Label><Input type="date" value={data} onChange={(e) => setData(e.target.value)} /></div>
          </div>
          <div className="space-y-1.5">
            <Label>{acerto ? "Quem pagou a quem" : "Pago com dinheiro de"}</Label>
            {acerto ? (
              <Chips options={[{ id: "ela", label: `${PARCEIRA} pagou-me` }, { id: "eu", label: `Eu paguei-lhe` }]} value={pagoPor} onChange={setPagoPor} />
            ) : (
              <Chips options={PAGADORES} value={pagoPor as "eu"} onChange={setPagoPor} />
            )}
          </div>
          {!acerto && pagoPor !== "conjunto" && (
            <div className="space-y-1.5"><Label>Para quem</Label><Chips options={PARA_QUEM} value={paraQuem as "ambos"} onChange={setParaQuem} /></div>
          )}
          {!acerto && (
            <div className="space-y-1.5">
              <Label>Categoria</Label>
              <Chips options={CATEGORIAS.map((c) => ({ id: c, label: c }))} value={categoria} onChange={(c) => setCategoria(c === categoria ? "" : c)} />
            </div>
          )}
          <div><Label>Notas</Label><Input value={notas} onChange={(e) => setNotas(e.target.value)} /></div>
        </div>
        <DialogFooter><Button onClick={() => m.mutate()} disabled={m.isPending || v <= 0 || (!acerto && !descricao.trim())}>Guardar</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
