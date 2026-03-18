import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Recipe } from '../types/index'

interface Props {
  recipe: Recipe
  onBack: () => void
}

export default function RecipeDetail({ recipe, onBack }: Props) {
  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-neutral-500 hover:text-neutral-300 transition text-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div>
        <h2 className="text-xl font-bold text-green-400">
          {recipe.veganized_title || recipe.original_title}
        </h2>
        <p className="text-neutral-500 text-sm mt-1">Originally: {recipe.original_title}</p>
      </div>

      {recipe.substitutions.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-neutral-300">Substitutions</h3>
          {recipe.substitutions.map((sub, i) => (
            <div key={i} className="bg-neutral-800 rounded-lg p-3 border border-neutral-700">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-red-400 line-through text-sm">{sub.original}</span>
                <ArrowRight className="w-3 h-3 text-neutral-500 shrink-0" />
                <span className="text-green-400 font-medium text-sm">{sub.substitute}</span>
              </div>
              <p className="text-neutral-500 text-xs">{sub.explanation}</p>
            </div>
          ))}
        </div>
      )}

      <div>
        <h3 className="text-sm font-medium text-neutral-300 mb-2">Original Ingredients</h3>
        <div className="bg-neutral-800 rounded-lg p-4 border border-neutral-700 text-neutral-400 text-sm whitespace-pre-wrap">
          {recipe.original_ingredients}
        </div>
      </div>

      {recipe.veganized_instructions && (
        <div>
          <h3 className="text-sm font-medium text-neutral-300 mb-2">Veganized Instructions</h3>
          <div className="bg-neutral-800 rounded-lg p-4 border border-neutral-700 text-neutral-300 text-sm whitespace-pre-wrap">
            {recipe.veganized_instructions}
          </div>
        </div>
      )}

      {recipe.original_instructions && (
        <div>
          <h3 className="text-sm font-medium text-neutral-300 mb-2">Original Instructions</h3>
          <div className="bg-neutral-800 rounded-lg p-4 border border-neutral-700 text-neutral-500 text-sm whitespace-pre-wrap">
            {recipe.original_instructions}
          </div>
        </div>
      )}
    </div>
  )
}
