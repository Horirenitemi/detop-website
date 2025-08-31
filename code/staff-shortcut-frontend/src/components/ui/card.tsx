// src/components/ui/card.tsx
import * as React from "react"
import { cn } from "@/lib/utils"

interface FlipCardProps {
  frontImage: string
  backContent: React.ReactNode
  className?: string
}


export function FlipCard({ front, back, className }: { 
  front: React.ReactNode
  back: React.ReactNode
  className?: string 
}) {
  return (
    <div className={cn("w-64 h-64 perspective", className)}>
      <div className="relative w-full h-full transition-transform duration-500 transform-style-preserve-3d hover:rotate-y-180">
        {/* Front */}
        <div className="absolute w-full h-full backface-hidden flex items-center justify-center bg-white border rounded-lg shadow-md">
          {front}
        </div>

        {/* Back */}
        <div className="absolute w-full h-full rotate-y-180 backface-hidden flex items-center justify-center bg-gray-100 border rounded-lg shadow-md p-4">
          {back}
        </div>
      </div>
    </div>
  )
}

// {export function FlipCard({ frontImage, backContent, className }: FlipCardProps) {
//   return (
//     <div
//       className={cn(
//         "w-40 h-40 [perspective:1000px]", // card size + perspective
//         className
//       )}
//     >
//       <div
//         className="
//           relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d]
//           group-hover:[transform:rotateY(180deg)]
//         "
//       >
//         {/* Front Side */}
//         <div
//           className="
//             absolute inset-0 flex items-center justify-center rounded-lg border shadow-sm
//             bg-white backface-hidden
//           "
//         >
//           <img src={frontImage} alt="Card Front" className="w-full h-full object-cover rounded-lg" />
//         </div>

//         {/* Back Side */}
//         <div
//           className="
//             absolute inset-0 flex flex-col items-center justify-center rounded-lg border shadow-sm
//             bg-card text-card-foreground p-3 text-center [transform:rotateY(180deg)] backface-hidden
//           "
//         >
//           {backContent}
//         </div>
//       </div>
//     </div>
//   )
// }}
