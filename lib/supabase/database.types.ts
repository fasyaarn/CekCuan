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
    PostgrestVersion: "17.1"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      bahan: {
        Row: {
          harga_beli: number
          id: string
          isi_beli: number
          nama: string
          satuan: string
          usaha_id: string
        }
        ComputedFields: never
        Insert: {
          harga_beli: number
          id?: string
          isi_beli: number
          nama: string
          satuan: string
          usaha_id: string
        }
        Update: {
          harga_beli?: number
          id?: string
          isi_beli?: number
          nama?: string
          satuan?: string
          usaha_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bahan_usaha_id_fkey"
            columns: ["usaha_id"]
            isOneToOne: false
            referencedRelation: "usaha"
            referencedColumns: ["id"]
          },
        ]
      }
      biaya_tetap: {
        Row: {
          id: string
          jenis: string
          rincian: NonNullable<Json>
          usaha_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          jenis: string
          rincian: NonNullable<Json>
          usaha_id: string
        }
        Update: {
          id?: string
          jenis?: string
          rincian?: NonNullable<Json>
          usaha_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "biaya_tetap_usaha_id_fkey"
            columns: ["usaha_id"]
            isOneToOne: false
            referencedRelation: "usaha"
            referencedColumns: ["id"]
          },
        ]
      }
      catatan_jualan: {
        Row: {
          id: string
          tanggal: string
          usaha_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          tanggal: string
          usaha_id: string
        }
        Update: {
          id?: string
          tanggal?: string
          usaha_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "catatan_jualan_usaha_id_fkey"
            columns: ["usaha_id"]
            isOneToOne: false
            referencedRelation: "usaha"
            referencedColumns: ["id"]
          },
        ]
      }
      harga_terpasang: {
        Row: {
          harga: number
          kanal_id: string
          menu_id: string
        }
        ComputedFields: never
        Insert: {
          harga: number
          kanal_id: string
          menu_id: string
        }
        Update: {
          harga?: number
          kanal_id?: string
          menu_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "harga_terpasang_kanal_id_fkey"
            columns: ["kanal_id"]
            isOneToOne: false
            referencedRelation: "kanal"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "harga_terpasang_menu_id_fkey"
            columns: ["menu_id"]
            isOneToOne: false
            referencedRelation: "menu"
            referencedColumns: ["id"]
          },
        ]
      }
      item_jualan: {
        Row: {
          catatan_id: string
          jumlah: number
          kanal_id: string
          menu_id: string
        }
        ComputedFields: never
        Insert: {
          catatan_id: string
          jumlah: number
          kanal_id: string
          menu_id: string
        }
        Update: {
          catatan_id?: string
          jumlah?: number
          kanal_id?: string
          menu_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "item_jualan_catatan_id_fkey"
            columns: ["catatan_id"]
            isOneToOne: false
            referencedRelation: "catatan_jualan"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "item_jualan_kanal_id_fkey"
            columns: ["kanal_id"]
            isOneToOne: false
            referencedRelation: "kanal"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "item_jualan_menu_id_fkey"
            columns: ["menu_id"]
            isOneToOne: false
            referencedRelation: "menu"
            referencedColumns: ["id"]
          },
        ]
      }
      item_resep: {
        Row: {
          bahan_id: string
          menu_id: string
          takaran: number
        }
        ComputedFields: never
        Insert: {
          bahan_id: string
          menu_id: string
          takaran: number
        }
        Update: {
          bahan_id?: string
          menu_id?: string
          takaran?: number
        }
        Relationships: [
          {
            foreignKeyName: "item_resep_bahan_id_fkey"
            columns: ["bahan_id"]
            isOneToOne: false
            referencedRelation: "bahan"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "item_resep_menu_id_fkey"
            columns: ["menu_id"]
            isOneToOne: false
            referencedRelation: "menu"
            referencedColumns: ["id"]
          },
        ]
      }
      kanal: {
        Row: {
          biaya_tetap_per_transaksi: number
          id: string
          kemasan: number
          komisi_persen: number
          nama: string
          pajak_persen: number
          usaha_id: string
        }
        ComputedFields: never
        Insert: {
          biaya_tetap_per_transaksi?: number
          id?: string
          kemasan?: number
          komisi_persen?: number
          nama: string
          pajak_persen?: number
          usaha_id: string
        }
        Update: {
          biaya_tetap_per_transaksi?: number
          id?: string
          kemasan?: number
          komisi_persen?: number
          nama?: string
          pajak_persen?: number
          usaha_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "kanal_usaha_id_fkey"
            columns: ["usaha_id"]
            isOneToOne: false
            referencedRelation: "usaha"
            referencedColumns: ["id"]
          },
        ]
      }
      menu: {
        Row: {
          id: string
          nama: string
          usaha_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          nama: string
          usaha_id: string
        }
        Update: {
          id?: string
          nama?: string
          usaha_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "menu_usaha_id_fkey"
            columns: ["usaha_id"]
            isOneToOne: false
            referencedRelation: "usaha"
            referencedColumns: ["id"]
          },
        ]
      }
      usaha: {
        Row: {
          dibuat_pada: string
          id: string
          kanal_etalase_id: string | null
          nama: string
          nomor_wa: string | null
          pemilik_id: string
          slug: string
          target_untung_per_porsi: number
        }
        ComputedFields: never
        Insert: {
          dibuat_pada?: string
          id?: string
          kanal_etalase_id?: string | null
          nama: string
          nomor_wa?: string | null
          pemilik_id?: string
          slug: string
          target_untung_per_porsi?: number
        }
        Update: {
          dibuat_pada?: string
          id?: string
          kanal_etalase_id?: string | null
          nama?: string
          nomor_wa?: string | null
          pemilik_id?: string
          slug?: string
          target_untung_per_porsi?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      ambil_etalase: { Args: { p_slug: string }; Returns: Json }
      keep_alive: { Args: never; Returns: number }
    }
    Enums: {
      [_ in never]: never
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
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const
