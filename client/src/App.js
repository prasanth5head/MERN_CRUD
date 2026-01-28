
import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';

const API = process.env.REACT_APP_API_URLnallat;
function App() {

  //state to store the value from database
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({name:"", age:""});
  const [editID, setEditID] = useState(null);
  // read from database
  useEffect(() => {
    loadPeople();
  }, []);

  const loadPeople = async () => {   //async -->non-blocking I/O operations 
    const response = await axios.get(API); //await --> pause the execution of an asynchronous function until a MongoDB operation
    setPeople(response.data);
  };
  
  //create person
  const addPerson = async () => {
    const name = form.name;
    const age = form.age;
    if(!name || !age) {
      alert("Please enter name and age");
      return;
    }
    const res =await axios.post(API, {name, age : Number(age)});
    setPeople([...people, res.data]);
    setForm({name:"", age:""});
  };

  //Start Edit Function
  const startEdit = (person) => {
    setEditID(person._id);
    setForm({name: person.name, age: person.age});
  };

  const updatePerson = async () => {
    const name = form.name;
    const age = form.age;
    if(!name || !age) {
      alert("Please enter name and age");
      return;
    }
    const res = await axios.put(`${API}/${editID}`, {name, age : Number(age)});
    const updatedPeople = people.map(person =>
      person._id === editID ? res.data : person
    );
    setPeople(updatedPeople);
    setForm({name:"", age:""});
    setEditID(null);
  };
  //delete person
  const deletePerson = async (id) => {
    await axios.delete(`${API}/${id}`);
    const filteredPeople = people.filter(person => person._id !== id);
    setPeople(filteredPeople);
  };  
  return (
    <div className="App">
    <h3>MERN STACK CRUD _ APPLICATION</h3>
    <input type="text" placeholder="Name" value ={form.name} onChange={e => setForm({...form,name:e.target.value})} />
    <input type="number" placeholder="age" value ={form.age} onChange={e => setForm({...form,age:e.target.value})} />
    {editID ? (
      <button onClick={updatePerson}>Update Person</button>
    ) : (
    <button onClick={addPerson}>Add Person</button>
    )}
    <hr />
    <h3>People List</h3>
    {people.map(person => (
      <div key={person._id}>
        <b>{person.name}</b>
        <p>Age: {person.age}</p>
        <button onClick={() => {startEdit(person);}}>Edit</button>
        <button onClick={() => {deletePerson(person._id);}}>Delete</button>
      </div>
    ))}
    </div>
  );
}

export default App;