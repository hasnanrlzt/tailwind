export const Form = ({ handleSubmit, list, setList, isEditing }) => {
    return (
            <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
                <input
                    type="text"
                    placeholder="Add Todo List"
                    style={{ width: "900px" }}
                    value={list}
                    onChange={(e) => setList(e.target.value)}
                    className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <button>{isEditing ? "Update" : "Add"}</button>
            </form>
    );
};
