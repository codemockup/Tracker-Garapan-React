export default function ProgressBar () {
  return (
    <div className="flex flex-col gap-2">
      <div className="w-full flex items-center justify-between">
        <span className="text-xs font-semibold text-white">Est: 0 min</span>
        <span className="text-xs font-semibold text-white">0/0 Done</span>
      </div>
      <div className="relatives w-full h-2 rounded-full bg-neutral-border">
        <div className="w-2 h-full bg-gradient-success rounded-full"></div>
      </div>
    </div>
  )
}