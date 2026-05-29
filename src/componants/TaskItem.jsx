function TaskItem(props) {
return (
    <li className="task-item">

    <span>{props.task}</span>

    <button onClick={() => props.handleDelete(props.index)}>
    Delete
    </button>

    </li>
    );
}

export default TaskItem;