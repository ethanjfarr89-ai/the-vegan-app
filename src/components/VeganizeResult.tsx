import { useState } from 'react'
import { ArrowRight, Save, Globe } from 'lucide-react'
import type { VeganizeResponse } from '../types/index'

interface Props {
  result: VeganizeResponse
  originalTitle: string
  originalIngredients: string
  originalInstructions?: string
  onSave: (isPublic: boolean) => void
  onClear: () => void
  saving: boolean
}

export default function VeganizeResult({ result, originalTitle, onSave, onClear, saving }: Props) {
  const [shareWithCommunity, setShareWithCommunity] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-green-400">{result.veganized_title}</h3>
        <button
          onClick={onClear}
          className="text-sm text-neutral-500 hover:text-neutral-300 transition"
        >
          Start over
        </button>
      </div>

      <p className="text-xs text-neutral-500 uppercase tracking-wide">
        Originally: {originalTitle}
      </p>

      {result.substitutions.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-neutral-300">Substitutions</h4>
          {result.substitutions.map((sub, i) => (
            <div key={i} className="bg-neutral-800 rounded-lg p-4 border border-neutral-700">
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

      {result.substitutions.length === 0 && (
        <div className="bg-green-900/20 text-green-400 text-sm rounded-lg p-4 border border-green-900/30">
          This recipe is already vegan! No substitutions needed.
        </div>
      )}

      {result.veganized_instructions && (
        <div>
          <h4 className="text-sm font-medium text-neutral-300 mb-2">Veganized Instructions</h4>
          <div className="bg-neutral-800 rounded-lg p-4 border border-neutral-700 text-neutral-300 text-sm whitespace-pre-wrap">
            {result.veganized_instructions}
          </div>
        </div>
      )}

      <div className="border-t border-neutral-800 pt-4 space-y-3">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={shareWithCommunity}
            onChange={e => setShareWithCommunity(e.target.checked)}
            className="w-4 h-4 rounded border-neutral-600 bg-neutral-800 text-green-500 focus:ring-green-400"
          />
          <Globe className="w-4 h-4 text-neutral-500" />
          <span className="text-sm text-neutral-400">Share with Community</span>
        </label>

        <button
          onClick={() => onSave(shareWithCommunity)}
          disabled={saving}
          className="w-full py-2.5 bg-green-500 hover:bg-green-400 text-black font-medium rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {saving ? (
            'Saving...'
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save to My Recipes
            </>
          )}
        </button>
      </div>
    </div>
  )
}
