import { useCallback, useEffect, useState } from 'react'
import { supabase } from './supabase'
import type { Recipe } from '../types/index'

export function useCommunityRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)

  const fetchCommunityRecipes = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('recipes')
      .select('*, profiles(display_name)')
      .eq('is_public', true)
      .order('created_at', { ascending: false })

    if (!error && data) {
      setRecipes(data.map(row => ({
        ...row,
        substitutions: row.substitutions ?? [],
        is_public: true,
        tags: row.tags ?? [],
      })) as Recipe[])
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchCommunityRecipes()
  }, [fetchCommunityRecipes])

  return { recipes, loading, refetch: fetchCommunityRecipes }
}
