import TaskItem from "@/components/TaskItem";
import { getGroupById } from "@/lib/data";

function getTasks(id: string) {
    const group = getGroupById(id);
    return group ? group.tasks : [];
}

export default async function GroupPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const group = getGroupById(id);
    const tasks = getTasks(id);

    console.log(group);

    return (
        <div>
            <h1>{group?.name}</h1>

            <h2>{group?.subject}</h2>

            <h3>{group?.memberCount}</h3>

            {tasks.map((task) => (
                <TaskItem key={task.id} task={task} />
            ))}
        </div>
    );
}