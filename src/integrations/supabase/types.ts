export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      casa_despesas: {
        Row: {
          categoria: string | null
          created_at: string
          data: string
          descricao: string
          id: string
          notas: string | null
          owner_id: string
          pago_por: string
          para_quem: string
          tipo: string
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          categoria?: string | null
          created_at?: string
          data?: string
          descricao?: string
          id?: string
          notas?: string | null
          owner_id: string
          pago_por?: string
          para_quem?: string
          tipo?: string
          updated_at?: string
          valor?: number
        }
        Update: {
          categoria?: string | null
          created_at?: string
          data?: string
          descricao?: string
          id?: string
          notas?: string | null
          owner_id?: string
          pago_por?: string
          para_quem?: string
          tipo?: string
          updated_at?: string
          valor?: number
        }
        Relationships: []
      }
      config_imoveis: {
        Row: {
          created_at: string
          dias_recentes: number
          esconder_vistos: boolean
          id: string
          owner_id: string
          portais: string[]
          preco_max: number | null
          preco_min: number | null
          quartos_min: number | null
          tipo: Database["public"]["Enums"]["imo_tipo"]
          ultima_atualizacao: string | null
          ultima_visita: string | null
          updated_at: string
          zona: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dias_recentes?: number
          esconder_vistos?: boolean
          id?: string
          owner_id: string
          portais?: string[]
          preco_max?: number | null
          preco_min?: number | null
          quartos_min?: number | null
          tipo?: Database["public"]["Enums"]["imo_tipo"]
          ultima_atualizacao?: string | null
          ultima_visita?: string | null
          updated_at?: string
          zona?: string | null
        }
        Update: {
          created_at?: string
          dias_recentes?: number
          esconder_vistos?: boolean
          id?: string
          owner_id?: string
          portais?: string[]
          preco_max?: number | null
          preco_min?: number | null
          quartos_min?: number | null
          tipo?: Database["public"]["Enums"]["imo_tipo"]
          ultima_atualizacao?: string | null
          ultima_visita?: string | null
          updated_at?: string
          zona?: string | null
        }
        Relationships: []
      }
      fin_categories: {
        Row: {
          cor: string
          created_at: string
          icone: string
          id: string
          nome: string
          orcamento_mensal: number | null
          ordem: number
          owner_id: string
          tipo: Database["public"]["Enums"]["fin_tipo"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cor?: string
          created_at?: string
          icone?: string
          id?: string
          nome: string
          orcamento_mensal?: number | null
          ordem?: number
          owner_id: string
          tipo: Database["public"]["Enums"]["fin_tipo"]
          updated_at?: string
        }
        Update: {
          cor?: string
          created_at?: string
          icone?: string
          id?: string
          nome?: string
          orcamento_mensal?: number | null
          ordem?: number
          owner_id?: string
          tipo?: Database["public"]["Enums"]["fin_tipo"]
          updated_at?: string
        }
        Relationships: []
      }
      fin_credits: {
        Row: {
          ativo: boolean
          categoria_id: string | null
          created_at: string
          credor: string | null
          data_fim: string | null
          data_inicio: string | null
          dia_pagamento: number | null
          id: string
          nome: string
          notas: string | null
          owner_id: string
          prestacao_mensal: number
          taxa_juro: number | null
          updated_at: string
          valor_em_divida: number
          valor_total: number
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          categoria_id?: string | null
          created_at?: string
          credor?: string | null
          data_fim?: string | null
          data_inicio?: string | null
          dia_pagamento?: number | null
          id?: string
          nome: string
          notas?: string | null
          owner_id: string
          prestacao_mensal?: number
          taxa_juro?: number | null
          updated_at?: string
          valor_em_divida?: number
          valor_total?: number
        }
        Update: {
          ativo?: boolean
          categoria_id?: string | null
          created_at?: string
          credor?: string | null
          data_fim?: string | null
          data_inicio?: string | null
          dia_pagamento?: number | null
          id?: string
          nome?: string
          notas?: string | null
          owner_id?: string
          prestacao_mensal?: number
          taxa_juro?: number | null
          updated_at?: string
          valor_em_divida?: number
          valor_total?: number
        }
        Relationships: []
      }
      fin_debts: {
        Row: {
          created_at: string
          data: string
          data_pago: string | null
          data_prevista: string | null
          descricao: string | null
          direcao: string
          id: string
          notas: string | null
          owner_id: string
          pago: boolean
          pessoa: string
          updated_at: string
          valor: number
          valor_pago: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: string
          data_pago?: string | null
          data_prevista?: string | null
          descricao?: string | null
          direcao: string
          id?: string
          notas?: string | null
          owner_id: string
          pago?: boolean
          pessoa: string
          updated_at?: string
          valor?: number
          valor_pago?: number
        }
        Update: {
          created_at?: string
          data?: string
          data_pago?: string | null
          data_prevista?: string | null
          descricao?: string | null
          direcao?: string
          id?: string
          notas?: string | null
          owner_id?: string
          pago?: boolean
          pessoa?: string
          updated_at?: string
          valor?: number
          valor_pago?: number
        }
        Relationships: []
      }
      fin_fixed_expenses: {
        Row: {
          ativo: boolean
          categoria_id: string | null
          created_at: string
          dia_pagamento: number | null
          id: string
          mes_fim: string | null
          mes_inicio: string | null
          mes_pagamento_anual: number | null
          nome: string
          notas: string | null
          owner_id: string
          tipo_recorrencia: Database["public"]["Enums"]["fin_recorrencia"]
          updated_at: string
          valor_anual: number | null
          valor_mensal: number
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          categoria_id?: string | null
          created_at?: string
          dia_pagamento?: number | null
          id?: string
          mes_fim?: string | null
          mes_inicio?: string | null
          mes_pagamento_anual?: number | null
          nome: string
          notas?: string | null
          owner_id: string
          tipo_recorrencia?: Database["public"]["Enums"]["fin_recorrencia"]
          updated_at?: string
          valor_anual?: number | null
          valor_mensal?: number
        }
        Update: {
          ativo?: boolean
          categoria_id?: string | null
          created_at?: string
          dia_pagamento?: number | null
          id?: string
          mes_fim?: string | null
          mes_inicio?: string | null
          mes_pagamento_anual?: number | null
          nome?: string
          notas?: string | null
          owner_id?: string
          tipo_recorrencia?: Database["public"]["Enums"]["fin_recorrencia"]
          updated_at?: string
          valor_anual?: number | null
          valor_mensal?: number
        }
        Relationships: [
          {
            foreignKeyName: "fin_fixed_expenses_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "fin_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_transactions: {
        Row: {
          categoria_id: string | null
          created_at: string
          credit_id: string | null
          data: string
          descricao: string | null
          fixed_expense_id: string | null
          id: string
          mes_referencia: string
          notas: string | null
          origem: Database["public"]["Enums"]["fin_origem"]
          owner_id: string
          tipo: Database["public"]["Enums"]["fin_tipo"]
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          categoria_id?: string | null
          created_at?: string
          credit_id?: string | null
          data?: string
          descricao?: string | null
          fixed_expense_id?: string | null
          id?: string
          mes_referencia: string
          notas?: string | null
          origem?: Database["public"]["Enums"]["fin_origem"]
          owner_id: string
          tipo: Database["public"]["Enums"]["fin_tipo"]
          updated_at?: string
          valor?: number
        }
        Update: {
          categoria_id?: string | null
          created_at?: string
          credit_id?: string | null
          data?: string
          descricao?: string | null
          fixed_expense_id?: string | null
          id?: string
          mes_referencia?: string
          notas?: string | null
          origem?: Database["public"]["Enums"]["fin_origem"]
          owner_id?: string
          tipo?: Database["public"]["Enums"]["fin_tipo"]
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "fin_transactions_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "fin_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_transactions_credit_id_fkey"
            columns: ["credit_id"]
            isOneToOne: false
            referencedRelation: "fin_credits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_transactions_fixed_expense_id_fkey"
            columns: ["fixed_expense_id"]
            isOneToOne: false
            referencedRelation: "fin_fixed_expenses"
            referencedColumns: ["id"]
          },
        ]
      }
      imoveis: {
        Row: {
          area: number | null
          created_at: string
          data_encontrado: string
          id: string
          localizacao: string | null
          owner_id: string
          portal: string
          preco: number | null
          quartos: number | null
          tipo: string | null
          titulo: string
          url: string
          visto: boolean
        }
        ComputedFields: never
        Insert: {
          area?: number | null
          created_at?: string
          data_encontrado?: string
          id?: string
          localizacao?: string | null
          owner_id: string
          portal: string
          preco?: number | null
          quartos?: number | null
          tipo?: string | null
          titulo: string
          url: string
          visto?: boolean
        }
        Update: {
          area?: number | null
          created_at?: string
          data_encontrado?: string
          id?: string
          localizacao?: string | null
          owner_id?: string
          portal?: string
          preco?: number | null
          quartos?: number | null
          tipo?: string | null
          titulo?: string
          url?: string
          visto?: boolean
        }
        Relationships: []
      }
      mcu_items: {
        Row: {
          created_at: string
          episode: number | null
          id: string
          kind: string
          order_index: number
          phase: string | null
          runtime_min: number
          season: number | null
          series: string | null
          title: string
          updated_at: string
          user_id: string
          watched: boolean
          watched_at: string | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          episode?: number | null
          id?: string
          kind: string
          order_index?: number
          phase?: string | null
          runtime_min?: number
          season?: number | null
          series?: string | null
          title: string
          updated_at?: string
          user_id: string
          watched?: boolean
          watched_at?: string | null
          year?: number | null
        }
        Update: {
          created_at?: string
          episode?: number | null
          id?: string
          kind?: string
          order_index?: number
          phase?: string | null
          runtime_min?: number
          season?: number | null
          series?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          watched?: boolean
          watched_at?: string | null
          year?: number | null
        }
        Relationships: []
      }
      pc_sales: {
        Row: {
          created_at: string
          data: string
          descricao: string | null
          id: string
          notas: string | null
          owner_id: string
          preco_custo: number
          preco_venda: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: string
          descricao?: string | null
          id?: string
          notas?: string | null
          owner_id: string
          preco_custo?: number
          preco_venda?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          data?: string
          descricao?: string | null
          id?: string
          notas?: string | null
          owner_id?: string
          preco_custo?: number
          preco_venda?: number
          updated_at?: string
        }
        Relationships: []
      }
      pc_withdrawals: {
        Row: {
          created_at: string
          data: string
          id: string
          notas: string | null
          owner_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: string
          id?: string
          notas?: string | null
          owner_id: string
          valor?: number
        }
        Update: {
          created_at?: string
          data?: string
          id?: string
          notas?: string | null
          owner_id?: string
          valor?: number
        }
        Relationships: []
      }
      pt_clients: {
        Row: {
          ativo: boolean
          created_at: string
          desconto_afiliado: number
          forecast: Database["public"]["Enums"]["pt_forecast"]
          forecast_notas: string | null
          forecast_valor: number | null
          frequencia_semanal: number
          id: string
          indicado_por: string | null
          mes_inicio: string | null
          motivo_saida: string | null
          nome: string
          notas: string | null
          numero: number
          owner_id: string
          service_type: Database["public"]["Enums"]["pt_service_type"]
          status: Database["public"]["Enums"]["pt_client_status"]
          telefone: string | null
          treinos_dados: number
          treinos_pagos: number
          ultimo_treino_em: string | null
          updated_at: string
          valor_acompanhamento_online: number
          valor_acordado: number
          valor_attivo: number
          valor_ginasio: number
          valor_ginasio_por_treino: number
          valor_recebido: number
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          desconto_afiliado?: number
          forecast?: Database["public"]["Enums"]["pt_forecast"]
          forecast_notas?: string | null
          forecast_valor?: number | null
          frequencia_semanal?: number
          id?: string
          indicado_por?: string | null
          mes_inicio?: string | null
          motivo_saida?: string | null
          nome: string
          notas?: string | null
          numero: number
          owner_id: string
          service_type?: Database["public"]["Enums"]["pt_service_type"]
          status?: Database["public"]["Enums"]["pt_client_status"]
          telefone?: string | null
          treinos_dados?: number
          treinos_pagos?: number
          ultimo_treino_em?: string | null
          updated_at?: string
          valor_acompanhamento_online?: number
          valor_acordado?: number
          valor_attivo?: number
          valor_ginasio?: number
          valor_ginasio_por_treino?: number
          valor_recebido?: number
        }
        Update: {
          ativo?: boolean
          created_at?: string
          desconto_afiliado?: number
          forecast?: Database["public"]["Enums"]["pt_forecast"]
          forecast_notas?: string | null
          forecast_valor?: number | null
          frequencia_semanal?: number
          id?: string
          indicado_por?: string | null
          mes_inicio?: string | null
          motivo_saida?: string | null
          nome?: string
          notas?: string | null
          numero?: number
          owner_id?: string
          service_type?: Database["public"]["Enums"]["pt_service_type"]
          status?: Database["public"]["Enums"]["pt_client_status"]
          telefone?: string | null
          treinos_dados?: number
          treinos_pagos?: number
          ultimo_treino_em?: string | null
          updated_at?: string
          valor_acompanhamento_online?: number
          valor_acordado?: number
          valor_attivo?: number
          valor_ginasio?: number
          valor_ginasio_por_treino?: number
          valor_recebido?: number
        }
        Relationships: []
      }
      pt_payments: {
        Row: {
          client_id: string
          created_at: string
          data: string
          id: string
          mes_referencia: string
          notas: string | null
          owner_id: string
          updated_at: string
          valor_pago: number
          valor_pt: number
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          data?: string
          id?: string
          mes_referencia: string
          notas?: string | null
          owner_id: string
          updated_at?: string
          valor_pago?: number
          valor_pt?: number
        }
        Update: {
          client_id?: string
          created_at?: string
          data?: string
          id?: string
          mes_referencia?: string
          notas?: string | null
          owner_id?: string
          updated_at?: string
          valor_pago?: number
          valor_pt?: number
        }
        Relationships: [
          {
            foreignKeyName: "pt_payments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "pt_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      pt_trainings: {
        Row: {
          client_id: string
          created_at: string
          data: string
          id: string
          notas: string | null
          owner_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          data?: string
          id?: string
          notas?: string | null
          owner_id: string
        }
        Update: {
          client_id?: string
          created_at?: string
          data?: string
          id?: string
          notas?: string | null
          owner_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pt_trainings_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "pt_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          created_at: string
          done: boolean
          done_at: string | null
          due_date: string | null
          id: string
          notas: string | null
          ordem: number
          owner_id: string
          prioridade: number
          recorrencia: string
          sistema: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          done?: boolean
          done_at?: string | null
          due_date?: string | null
          id?: string
          notas?: string | null
          ordem?: number
          owner_id: string
          prioridade?: number
          recorrencia?: string
          sistema?: string
          titulo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          done?: boolean
          done_at?: string | null
          due_date?: string | null
          id?: string
          notas?: string | null
          ordem?: number
          owner_id?: string
          prioridade?: number
          recorrencia?: string
          sistema?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      wc26_stickers: {
        Row: {
          created_at: string
          id: string
          is_special: boolean
          label: string
          number: number
          owned: number
          section: string
          team: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_special?: boolean
          label: string
          number: number
          owned?: number
          section: string
          team?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_special?: boolean
          label?: string
          number?: number
          owned?: number
          section?: string
          team?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      fin_origem: "manual" | "fixa_gerada" | "pt_payment"
      fin_recorrencia: "mensal" | "anual_provisao"
      fin_tipo: "receita" | "despesa"
      imo_tipo: "apartamento" | "moradia" | "ambos"
      pt_client_status: "ativo" | "antigo" | "prospect"
      pt_forecast: "continuar" | "parar" | "indefinido"
      pt_service_type: "mensalidade" | "pack"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      fin_origem: ["manual", "fixa_gerada", "pt_payment"],
      fin_recorrencia: ["mensal", "anual_provisao"],
      fin_tipo: ["receita", "despesa"],
      imo_tipo: ["apartamento", "moradia", "ambos"],
      pt_client_status: ["ativo", "antigo", "prospect"],
      pt_forecast: ["continuar", "parar", "indefinido"],
      pt_service_type: ["mensalidade", "pack"],
    },
  },
} as const
