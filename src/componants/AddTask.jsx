function AddTask(props) {
return (
    <div className="input-area">
        <input
            type="text"
            placeholder="Enter a task..."
            value={props.task}
            onChange={(e) => props.setTask(e.target.value)}
        />

    <button onClick={props.handleAddTask}>
    Add
    </button>

    </div>
        );
}

export default AddTask;