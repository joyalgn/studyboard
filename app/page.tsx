import GroupCard from "@/components/GroupCard";
import { getGroups } from "@/lib/data";

export default async function GroupsPage() {
  const groups = await getGroups();

  return (
    <main className="flex flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold text-blue-500">
        Study Groups
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <GroupCard key={group.id} group={group} />
        ))}
      </div>
    </main>
  );
}