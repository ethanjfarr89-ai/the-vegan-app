export interface Substitution {
  original: string
  substitute: string
  explanation: string
}

export interface VeganizeResponse {
  veganized_title: string
  substitutions: Substitution[]
  veganized_instructions: string
}

export interface Recipe {
  id: string
  user_id: string
  original_title: string
  original_ingredients: string
  original_instructions: string | null
  veganized_title: string | null
  substitutions: Substitution[]
  veganized_instructions: string | null
  is_public: boolean
  tags: string[]
  created_at: string
  updated_at: string
}

export interface RecipeInsert {
  original_title: string
  original_ingredients: string
  original_instructions?: string | null
  veganized_title?: string | null
  substitutions?: Substitution[]
  veganized_instructions?: string | null
  is_public?: boolean
  tags?: string[]
}
