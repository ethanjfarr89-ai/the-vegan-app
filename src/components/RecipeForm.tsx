import { useState } from 'react'
import { Sparkles } from 'lucide-react'

interface Props {
  onSubmit: (title: string, ingredients: string, instructions?: string) => void
  loading: boolean
}

export default function RecipeForm({ onSubmit, loading }: Props) {
  const [title, setTitle] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [instructions, setInstructions] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(title, ingredients, instructions || undefined)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-neutral-400 mb-1">Recipe Title</label>
        <input
          type="text"
          required
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full px-4 py-2.5 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-green-400 outline-none transition text-white placeholder-neutral-500"
          placeholder="e.g. Classic Beef Lasagna"
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-400 mb-1">Ingredients</label>
        <textarea
          required
          rows={6}
          value={ingredients}
          onChange={e => setIngredients(e.target.value)}
          className="w-full px-4 py-2.5 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-green-400 outline-none transition text-white placeholder-neutral-500 resize-none"
          placeholder={"1 lb ground beef\n2 cups shredded mozzarella\n1 cup ricotta cheese\n2 eggs\n..."}
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-400 mb-1">
          Instructions <span className="text-neutral-600">(optional)</span>
        </label>
        <textarea
          rows={4}
          value={instructions}
          onChange={e => setInstructions(e.target.value)}
          className="w-full px-4 py-2.5 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-green-400 outline-none transition text-white placeholder-neutral-500 resize-none"
          placeholder="Preheat oven to 375°F..."
          disabled={loading}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-green-500 hover:bg-green-400 text-black font-semibold rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            Veganizing...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            Veganize It!
          </>
        )}
      </button>
    </form>
  )
}
