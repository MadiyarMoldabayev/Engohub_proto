import { UserGroupIcon } from "@heroicons/react/24/outline";
import { type TeamMember } from "@/features/teamMembers";

interface Props {
  team: TeamMember[];
}

export default function AboutTeam({ team }: Props) {
  return (
    <section className="py-24 sm:py-32 bg-white dark:bg-gray-950 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-base font-semibold text-primary-600 dark:text-primary-400">
            Наша команда
          </h2>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
            Эксперты с опытом НПО и бизнеса
          </p>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-300">
            Наша команда объединяет многолетний опыт работы в некоммерческом секторе, бизнесе и
            государственных структурах.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-10 text-center">
          {team.map(member => (
            <div
              key={member.name}
              className="flex flex-col items-center bg-gray-50 dark:bg-gray-900/40 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="w-32 h-32 bg-gray-300 dark:bg-gray-700 rounded-full mb-6 flex items-center justify-center overflow-hidden">
                <UserGroupIcon className="h-16 w-16 text-gray-500 dark:text-gray-400" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{member.name}</h3>
              <p className="text-primary-600 dark:text-primary-400 font-semibold mt-1">
                {member.role}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{member.expertise}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{member.experience}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// {member.image ? (
//                   <img
//                     src={member.image}
//                     alt={member.name}
//                     className="w-full h-full object-cover rounded-full"
//                   />
//                 ) : (
//                   <UserGroupIcon className="h-16 w-16 text-gray-500 dark:text-gray-400" />
//                 )}
