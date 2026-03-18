import { useState } from 'react'
import Header from '../components/Header'
import RecipeForm from '../components/RecipeForm'
import VeganizeResult from '../components/VeganizeResult'
import RecipeCard from '../components/RecipeCard'
import RecipeDetail from '../components/RecipeDetail'
import { useVeganize } from '../lib/useVeganize'
import { useRecipes } from '../lib/useRecipes'
import { useCommunityRecipes } from '../lib/useCommunityRecipes'
import type { Recipe } from '../types/index'

type Tab = 'veganize' | 'my-recipes' | 'community'

interface Props {
  userId: string
  onSignOut: () => void
}

export default function Dashboard({ userId, onSignOut }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('veganize')
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [saving, setSaving] = useState(false)

  // Form state — preserved across tabs so work isn't lost
  const [formTitle, setFormTitle] = useState('')
  const [formIngredients, setFormIngredients] = useState('')
  const [formInstructions, setFormInstructions] = useState('')

  const { result, loading: veganizing, error: veganizeError, veganize, clear } = useVeganize()
  const { recipes, loading: recipesLoading, addRecipe, deleteRecipe, togglePublic } = useRecipes(userId)
  const { recipes: communityRecipes, loading: communityLoading } = useCommunityRecipes()

  const handleVeganize = (title: string, ingredients: string, instructions?: string) => {
    setFormTitle(title)
    setFormIngredients(ingredients)
    setFormInstructions(instructions || '')
    veganize(title, ingredients, instructions)
  }

  const handleSave = async (isPublic: boolean) => {
    if (!result) return
    setSaving(true)
    await addRecipe({
      original_title: formTitle,
      original_ingredients: formIngredients,
      original_instructions: formInstructions || null,
      veganized_title: result.veganized_title,
      substitutions: result.substitutions,
      veganized_instructions: result.veganized_instructions,
      is_public: isPublic,
    })
    setSaving(false)
    clear()
    setFormTitle('')
    setFormIngredients('')
    setFormInstructions('')
    setActiveTab('my-recipes')
  }

  const handleClear = () => {
    clear()
    setFormTitle('')
    setFormIngredients('')
    setFormInstructions('')
  }

  if (selectedRecipe) {
    return (
      <div className="min-h-screen bg-black">
        <Header activeTab={activeTab} onTabChange={setActiveTab} onSignOut={onSignOut} />
        <main className="max-w-2xl mx-auto px-4 py-6">
          <RecipeDetail
            recipe={selectedRecipe}
            onBack={() => setSelectedRecipe(null)}
          />
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      <Header activeTab={activeTab} onTabChange={setActiveTab} onSignOut={onSignOut} />
      <main className="max-w-2xl mx-auto px-4 py-6">

        {activeTab === 'veganize' && (
          <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Veganize a Recipe</h2>
            {result ? (
              <VeganizeResult
                result={result}
                originalTitle={formTitle}
                originalIngredients={formIngredients}
                originalInstructions={formInstructions}
                onSave={handleSave}
                onClear={handleClear}
                saving={saving}
              />
            ) : (
              <>
                <RecipeForm onSubmit={handleVeganize} loading={veganizing} />
                {veganizeError && (
                  <div className="mt-4 bg-red-900/30 text-red-400 text-sm rounded-lg p-3 border border-red-900/50">
                    {veganizeError}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {activeTab === 'my-recipes' && (
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">My Recipes</h2>
            {recipesLoading ? (
              <p className="text-neutral-500 text-sm">Loading...</p>
            ) : recipes.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-neutral-500">No saved recipes yet.</p>
                <button
                  onClick={() => setActiveTab('veganize')}
                  className="mt-2 text-green-400 hover:text-green-300 text-sm font-medium"
                >
                  Veganize your first recipe
                </button>
              </div>
            ) : (
              <div className="grid gap-3">
                {recipes.map(recipe => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    onClick={() => setSelectedRecipe(recipe)}
                    onDelete={deleteRecipe}
                    onTogglePublic={togglePublic}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'community' && (
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Community Recipes</h2>
            {communityLoading ? (
              <p className="text-neutral-500 text-sm">Loading...</p>
            ) : communityRecipes.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-neutral-500">No community recipes yet. Be the first to share!</p>
              </div>
            ) : (
              <div className="grid gap-3">
                {communityRecipes.map(recipe => {
                  const author = (recipe as unknown as Record<string, unknown>).profiles as { display_name: string } | null
                  return (
                    <RecipeCard
                      key={recipe.id}
                      recipe={recipe}
                      onClick={() => setSelectedRecipe(recipe)}
                      showAuthor={author?.display_name || 'Anonymous'}
                    />
                  )
                })}
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  )
}
