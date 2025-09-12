export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      admin_users: {
        Row: {
          email: string
          id: string
          password: string | null
        }
        Insert: {
          email: string
          id: string
          password?: string | null
        }
        Update: {
          email?: string
          id?: string
          password?: string | null
        }
        Relationships: []
      }
      cards: {
        Row: {
          aiHint: string | null
          edition: string
          featured: boolean
          format: string
          id: string
          image: string
          name: string
          price: number
          stock: number
          type: string
        }
        Insert: {
          aiHint?: string | null
          edition: string
          featured: boolean
          format:string
          id?: string
          image: string
          name: string
          price: number
          stock: number
          type: string
        }
        Update: {
          aiHint?: string | null
          edition?: string
          featured?: boolean
          format?: string
          id?: string
          image?: string
          name?: string
          price?: number
          stock?: number
          type?: string
        }
        Relationships: []
      }
      formats: {
        Row: {
          aiHint: string | null
          id: string
          image: string
          imagePosition: Json | null
          name: string
          slug: string
        }
        Insert: {
          aiHint?: string | null
          id: string
          image: string
          imagePosition?: Json | null
          name: string
          slug: string
        }
        Update: {
          aiHint?: string | null
          id?: string
          image?: string
          imagePosition?: Json | null
          name?: string
          slug?: string
        }
        Relationships: []
      }
      news: {
        Row: {
          aiHint: string | null
          content: string
          date: string
          id: string
          image: string
          title: string
        }
        Insert: {
          aiHint?: string | null
          content: string
          date: string
          id: string
          image: string
          title: string
        }
        Update: {
          aiHint?: string | null
          content?: string
          date?: string
          id?: string
          image?: string
          title?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          amount: number
          customer_email: string
          customer_name: string
          date: string
          details: Json | null
          id: string
          status: string
        }
        Insert: {
          amount: number
          customer_email: string
          customer_name: string
          date: string
          details?: Json | null
          id: string
          status: string
        }
        Update: {
          amount?: number
          customer_email?: string
          customer_name?: string
          date?: string
          details?: Json | null
          id?: string
          status?: string
        }
        Relationships: []
      }
      product_cards: {
        Row: {
          card_id: string
          product_id: string
        }
        Insert: {
          card_id: string
          product_id: string
        }
        Update: {
          card_id?: string
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_cards_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_cards_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          aiHint: string | null
          description: string
          featured: boolean
          format: string
          id: string
          image: string
          isAvailable: boolean
          name: string
          price: number
          stock: number
          type: string
        }
        Insert: {
          aiHint?: string | null
          description: string
          featured: boolean
          format: string
          id?: string
          image: string
          isAvailable: boolean
          name: string
          price: number
          stock: number
          type: string
        }
        Update: {
          aiHint?: string | null
          description?: string
          featured?: boolean
          format?: string
          id?: string
          image?: string
          isAvailable?: boolean
          name?: string
          price?: number
          stock?: number
          type?: string
        }
        Relationships: []
      }
      store_info: {
        Row: {
          address: string
          hours_saturdays: string
          hours_weekdays: string
          logo: string
          socialLinks: Json | null
        }
        Insert: {
          address: string
          hours_saturdays: string
          hours_weekdays: string
          logo: string
          socialLinks?: Json | null
        }
        Update: {
          address?: string
          hours_saturdays?: string
          hours_weekdays?: string
          logo?: string
          socialLinks?: Json | null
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
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never
