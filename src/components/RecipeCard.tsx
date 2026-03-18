import { Globe, Lock, Trash2 } from 'lucide-react'
import type { Recipe } from '../types/index'

interface Props {
  recipe: Recipe
  onClick: () => void
  onDelete?: (id: string) => void
  onTogglePublic?: (id: string) => void
  showAuthor?: string
}

export default function RecipeCard({ recipe, onClick, onDelete, onTogglePublic, showAuthor }: Props) {
  return (
    <div
      className="bg-neutral-900 rounded-xl border border-neutral-800 p-4 hover:border-neutral-700 transition cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="text-white font-medium truncate">
            {recipe.veganized_title || recipe.original_title}
          </h3>
          <p className="text-neutral-500 text-xs mt-1">
            {showAuthor
              ? `by ${showAuthor}`
              : `Originally: ${recipe.original_title}`
            }
          </p>
          {recipe.substitutions.length > 0 && (
            <p className="text-green-400/70 text-xs mt-1">
              {recipe.substitutions.length} substitution{recipe.substitutions.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>

        {(onDelete || onTogglePublic) && (
          <div className="flex items-center gap-1 shrink-0" onClick={e => e.stopPropagation()}>
            {onTogglePublic && (
              <button
                onClick={() => onTogglePublic(recipe.id)}
                className="p-1.5 text-neutral-500 hover:text-neutral-300 transition"
                title={recipe.is_public ? 'Make private' : 'Make public'}
              >
                {recipe.is_public ? <Globe className="w-4 h-4 text-green-400" /> : <Lock className="w-4 h-4" />}
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(recipe.id)}
                className="p-1.5 text-neutral-500 hover:text-red-400 transition"
                title="Delete recipe"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
