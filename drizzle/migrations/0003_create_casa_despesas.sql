CREATE TABLE public.casa_despesas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  tipo text NOT NULL DEFAULT 'despesa',
  data date NOT NULL DEFAULT CURRENT_DATE,
  descricao text NOT NULL DEFAULT '',
  categoria text,
  valor numeric NOT NULL DEFAULT 0,
  pago_por text NOT NULL DEFAULT 'eu',
  para_quem text NOT NULL DEFAULT 'ambos',
  notas text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.casa_despesas TO authenticated;
GRANT ALL ON public.casa_despesas TO service_role;
ALTER TABLE public.casa_despesas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owner all casa_despesas" ON public.casa_despesas FOR ALL TO authenticated USING ((select auth.uid()) = owner_id) WITH CHECK ((select auth.uid()) = owner_id);
CREATE INDEX casa_despesas_owner_data_idx ON public.casa_despesas (owner_id, data DESC);
CREATE TRIGGER casa_despesas_updated_at BEFORE UPDATE ON public.casa_despesas FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();