import { LogOut, Leaf } from 'lucide-react'

type Tab = 'veganize' | 'my-recipes' | 'community'

interface Props {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
  onSignOut: () => void
}

const tabs: { id: Tab; label: string }[] = [
  { id: 'veganize', label: 'Veganize' },
  { id: 'my-recipes', label: 'My Recipes' },
  { id: 'community', label: 'Community' },
]

export default function Header({ activeTab, onTabChange, onSignOut }: Props) {
  return (
    <header className="bg-neutral-900 border-b border-neutral-800">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-green-400" />
            <span className="font-bold text-white text-lg">The Vegan App</span>
          </div>
          <button
            onClick={onSignOut}
            className="text-neutral-500 hover:text-neutral-300 transition"
            title="Sign out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex gap-1 -mb-px">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 transition ${
                activeTab === tab.id
                  ? 'border-green-400 text-green-400'
                  : 'border-transparent text-neutral-500 hover:text-neutral-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
