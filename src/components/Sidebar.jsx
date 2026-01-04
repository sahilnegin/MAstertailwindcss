import {
  Code,
  GitMerge,
  Activity,
  KeyRound,
} from "lucide-react";


export default function Sidebar(){
 const items = [
  { name: "Code Review", icon: Code },
  { name: "Merge Code", icon: GitMerge },
  { name: "Check Code Status", icon: Activity },
  { name: "Check API Keys", icon: KeyRound },
];

    return(
    <div className="w-50 flex-shrink-0 h-screen bg-gray-200 rounded-tl-2xl">
        <h1 className="font-bold px-4 py-4">GitLab</h1>
        <ul className="px-2 space-y-1">
        {items.map((item, i) => {
          const Icon = item.icon;

          return (
            <li
              key={i}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-300 cursor-pointer"
            >
              <Icon className="w-5 h-5 text-gray-700" />
              <span className="text-sm font-medium">
                {item.name}
              </span>
            </li>
          );
        })}
      </ul>
      </div>
    )
}