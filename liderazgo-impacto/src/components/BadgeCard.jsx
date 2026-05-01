export default function BadgeCard({ badge, earned }) {
  return (
    <div className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
      earned
        ? 'border-transparent bg-white shadow-md hover:shadow-lg hover:-translate-y-0.5'
        : 'border-slate-200 bg-slate-50 opacity-50'
    }`}>
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-sm"
        style={{ backgroundColor: earned ? `${badge.color}15` : '#f1f5f9' }}
      >
        <span className={earned ? '' : 'grayscale'} style={{ filter: earned ? 'none' : 'grayscale(1)' }}>
          {badge.icon}
        </span>
      </div>
      <div className="text-center">
        <p className={`text-xs font-semibold leading-tight ${earned ? 'text-slate-800' : 'text-slate-400'}`}>
          {badge.name}
        </p>
        {earned && (
          <span className="text-[10px] text-[#2B6CC4] font-medium">Obtenida</span>
        )}
      </div>
    </div>
  );
}
