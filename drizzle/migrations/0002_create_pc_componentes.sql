CREATE TABLE public.pc_sales (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  data date NOT NULL DEFAULT CURRENT_DATE,
  descricao text,
  preco_custo numeric NOT NULL DEFAULT 0,
  preco_venda numeric NOT NULL DEFAULT 0,
  notas text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.pc_withdrawals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  data date NOT NULL DEFAULT CURRENT_DATE,
  valor numeric NOT NULL DEFAULT 0,
  notas text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.pc_sales TO authenticated;
GRANT ALL ON public.pc_sales TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.pc_withdrawals TO authenticated;
GRANT ALL ON public.pc_withdrawals TO service_role;
ALTER TABLE public.pc_sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pc_withdrawals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owner all pc_sales" ON public.pc_sales FOR ALL TO authenticated USING (auth.uid() = owner_id) WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Owner all pc_withdrawals" ON public.pc_withdrawals FOR ALL TO authenticated USING (auth.uid() = owner_id) WITH CHECK (auth.uid() = owner_id);
CREATE TRIGGER pc_sales_updated_at BEFORE UPDATE ON public.pc_sales FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();