import TeamGrid from '@/components/TeamGrid'
import { getTeamMembers } from '@/lib/cosmic'

export const metadata = {
  title: 'Team | Heart of Ecuador',
}

export default async function TeamPage() {
  const members = await getTeamMembers()

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-ocean-800">Our Team</h1>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Meet the dedicated people behind Heart of Ecuador.
          </p>
        </div>
        <TeamGrid members={members} />
      </div>
    </div>
  )
}