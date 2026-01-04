export default function DashboardCard({digits,title,when}){
return(
    <div className="max-w-sm rounded-2xl bg-gray-200 p-2">
  {/* Header */}
  <div className="flex items-center justify-between px-3 py-2 text-gray-600">
    <span className="text-sm font-medium">Merge requests</span>
    <span className="text-sm">🔗</span>
  </div>

  {/* Content */}
  <div className="rounded-xl bg-white p-4">
    <h1 className="text-4xl font-bold text-gray-900">{digits}</h1>
    <p className="mt-1 text-sm font-medium text-gray-900">
      {title}
    </p>
    <p className="mt-1 text-xs text-gray-500">{when}</p>
  </div>
</div>

)
}