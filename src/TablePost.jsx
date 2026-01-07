import React, { useEffect } from 'react';
import { useState } from 'react';
import { Form } from './Form';

export function TableList({ data,setData, list, setList }) {
    // const [data, setData] = useState([]);
    // const [list, setList] = useState(""); //value setValue action setAction
    const [isEditing, setIsEditing] = useState(null);
    const [editData, setEditData] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        if (list.trim() === "") return;

        if (isEditing !== null) {
            setData(
                data.map((item) =>
                    item.id === isEditing ? { ...item, list: list } : item
                )
            );
            setIsEditing(null);
            setList("");
            
        } else {
            const newList = {
                id: crypto.randomUUID(), //number random string
                list
            };
            setData([...data, newList]);
            setList("");
        }
    };

    const handleDelete = (id) => {
        setData(data.filter((item) => item.id !== id));
    };

    const handleEdit = (item) => {
        setIsEditing(item.id);
        setList(item.list);
    };

    const handleSave = (id) => {
        setData(
            data.map((item) =>
                item.id === id ? { ...item, list: editData } : item
            )
        );
        setIsEditing(null); 
    };

    return (
        <div className="container">
            <Form
                handleSubmit={handleSubmit}
                list={list}
                setList={setList}
                isEditing={isEditing}
            />
            <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="text-center px-4 py-3">Todo List</th>
                        <th className="text-center px-4 py-3 w-56">Action</th>
                    </tr>
                </thead>
                {data.length > 0 && (
                    <tbody>
                        {data.map((item) => (
                            <tr key={item.id} className="border-t hover:bg-gray-50"> 
                                <td className="px-4 py-3">{item.list} </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-4">
                                        <input type="checkbox"className="scale-300 mr-4 cursor-pointer" value={item.list}
                                        onChange={(e) => setList(e.value)} />
                                    <button type='button' onClick={() => handleDelete(item.id)}
                                        style={{ backgroundColor: 'red', color: 'white' }}
                                        className="px-3 py-1 text-sm bg-red-400 hover:bg-red-500 text-white rounded-md">
                                        Delete
                                    </button>
                                    <button type='button' onClick={() => handleEdit(item)}
                                        style={{ backgroundColor: 'green', color: 'white' }}
                                        className="px-3 py-1 text-sm bg-green-400 hover:bg-green-500 text-white rounded-md">
                                        Edit
                                    </button>
                                    </div>
                                    
                                </td>
                            </tr>
                        ))}
                    </tbody>
                )}
            </table>
        </div>
    );
};


export default TableList;