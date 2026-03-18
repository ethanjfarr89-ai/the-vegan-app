import { useCallback, useEffect, useState } from 'react'
import { supabase } from './supabase'
import type { Recipe, RecipeInsert } from '../types/index'

export function useRecipes(userId: string | undefined) {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)

  const fetchRecipes = useCallback(async () => {
    if (!userId) return
    setLoading(true)
    const { data, error } = await supabase
      .from('recipes')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (!error && data) {
      setRecipes(data.map(normalizeRecipe))
    }
    setLoading(false)
  }, [userId])

  useEffect(() => {
    fetchRecipes()
  }, [fetchRecipes])

  const addRecipe = async (recipe: RecipeInsert) => {
    const { data, error } = await supabase
      .from('recipes')
      .insert({ ...recipe, user_id: userId })
      .select()
      .single()

    if (!error && data) {
      setRecipes(prev => [normalizeRecipe(data), ...prev])
    }
    return { data, error }
  }

  const updateRecipe = async (id: string, updates: Partial<RecipeInsert>) => {
    const { data, error } = await supabase
      .from('recipes')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    const normalized = !error && data ? normalizeRecipe(data) : null
    if (normalized) {
      setRecipes(prev => prev.map(r => (r.id === id ? normalized : r)))
    }
    return { data: normalized, error }
  }

  const deleteRecipe = async (id: string) => {
    const { error } = await supabase.from('recipes').delete().eq('id', id)
    if (!error) {
      setRecipes(prev => prev.filter(r => r.id !== id))
    }
    return { error }
  }

  const togglePublic = async (id: string) => {
    const recipe = recipes.find(r => r.id === id)
    if (!recipe) return
    const next = !recipe.is_public
    const { error } = await supabase.from('recipes').update({ is_public: next }).eq('id', id)
    if (!error) {
      setRecipes(prev => prev.map(r => r.id === id ? { ...r, is_public: next } : r))
    }
  }

  return { recipes, loading, addRecipe, updateRecipe, deleteRecipe, togglePublic, refetch: fetchRecipes }
}

function normalizeRecipe(row: Record<string, unknown>): Recipe {
  return {
    ...row,
    substitutions: row.substitutions ?? [],
    is_public: row.is_public ?? false,
    tags: row.tags ?? [],
  } as Recipe
}
