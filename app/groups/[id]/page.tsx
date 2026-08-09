import TaskItem from "@/components/TaskItem";
import { getGroupById } from "@/lib/data";
import { notFound } from "next/navigation";

export default async function GroupPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const group = await getGroupById(id);
  console.log(group);

  if (!group) {
    notFound();
  }

  return (
    <>
      {group?.name}

      <h2>{group?.subject}</h2>

      <h3>{group?.memberCount}</h3>

      <h2 className="mt-5 text-lg">Tasks</h2>
      <ul className="mt-5 flex flex-col gap-2">
        {group?.tasks?.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </>
  );
} 