import React, { useState } from "react";

export function CrudOperations() {
  const [data, setData] = useState([
    { id: 1, name: 'John Doe', age: 20, grade: 'A' },
    { id: 2, name: 'Jane Smith', age: 22, grade: 'B' },
  ]);
  const [id, setId] = useState(""); 
  const [name, setName] = useState(""); 
  const [age, setAge] = useState(""); 
  const [grade, setGrade] = useState("");
  const [editIndex, setEditIndex] = useState(0);

  function handleAdd() {
    if (!id || !name || !age || !grade) {
      alert("Please fill in all fields");
      return;
    }

    if (editIndex !== 0) {
      const oldData = [...data];
      oldData[editIndex - 1] = { id, name, age, grade };
      setData(oldData);
      setEditIndex(0);
    } else {
      setData([...data, { id, name, age, grade }]);
    }
    
    setId('');
    setName('');
    setAge('');
    setGrade('');
  }

  function handleEditClick(id) {
    const index = data.findIndex(item => item.id === id);
    if (index !== -1) {
      setEditIndex(index + 1);
      const details = data[index];
      setId(details.id);
      setName(details.name);
      setAge(details.age);
      setGrade(details.grade);
    }
  }

  function handleDeleteClick(index) {
    const flag = window.confirm('Are you sure you want to delete this item?');
    if (flag) {
      const newData = [...data];
      newData.splice(index, 1);
      setData(newData);
      alert("Item Deleted..");
    }
  }

  return (
    <div>
      <dl>
        <dt>Id</dt>
        <dd><input type="number" value={id} onChange={(e) => setId(e.target.value)} /></dd>
        <dt>Name</dt>
        <dd><input type="text" value={name} onChange={(e) => setName(e.target.value)} /></dd>
        <dt>Age</dt>
        <dd><input type="text" value={age} onChange={(e) => setAge(e.target.value)} /></dd>
        <dt>Grade</dt>
        <dd><input type="text" value={grade} onChange={(e) => setGrade(e.target.value)} /></dd>
      </dl>
      <button onClick={handleAdd}>{editIndex !== 0 ? "Update" : "Add"}</button>

      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Age</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {data.map((stdInfo, index) =>
            <tr key={index}>
              <td>{stdInfo.id}</td>
              <td>{stdInfo.name}</td>
              <td>{stdInfo.age}</td>
              <td>{stdInfo.grade}</td>
              <td>
                <button onClick={() => handleEditClick(stdInfo.id)}>Edit</button>
                <button onClick={() => handleDeleteClick(index)}>Delete</button>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
