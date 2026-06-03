import type { TeamMember } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface TeamGridProps {
  members: TeamMember[]
}

export default function TeamGrid({ members }: TeamGridProps) {
  if (!members || members.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        No team members available yet.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {members.map((member) => {
        const photo = member.metadata?.photo
        const name = getMetafieldValue(member.metadata?.name) || member.title
        const role = getMetafieldValue(member.metadata?.role)
        const bio = getMetafieldValue(member.metadata?.bio)

        return (
          <div key={member.id} className="text-center">
            <div className="mx-auto w-32 h-32 rounded-full overflow-hidden bg-ocean-100 shadow-md">
              {photo?.imgix_url ? (
                <img
                  src={`${photo.imgix_url}?w=256&h=256&fit=crop&auto=format,compress`}
                  alt={name}
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl text-ocean-500">
                  👤
                </div>
              )}
            </div>
            <h3 className="mt-4 font-semibold text-gray-900">{name}</h3>
            {role && <p className="text-brand-600 text-sm font-medium">{role}</p>}
            {bio && <p className="text-gray-500 text-sm mt-2 leading-relaxed">{bio}</p>}
          </div>
        )
      })}
    </div>
  )
}