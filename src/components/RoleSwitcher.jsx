export default function RoleSwitcher({ role, setRole }) {
  return (
    <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-2xl px-2 py-1">
      <button
        onClick={() => setRole('viewer')}
        className={`px-4 py-1.5 rounded-xl text-sm transition-all ${role === 'viewer' ? 'bg-zinc-800 font-medium' : 'text-zinc-500'}`}
      >
        👀 Viewer
      </button>
      <button
        onClick={() => setRole('admin')}
        className={`px-4 py-1.5 rounded-xl text-sm transition-all ${role === 'admin' ? 'bg-zinc-800 font-medium' : 'text-zinc-500'}`}
      >
        ✏️ Admin
      </button>
    </div>
  );
}