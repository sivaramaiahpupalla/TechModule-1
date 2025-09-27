import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Crud = () => {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const getData = async () => {
    try {
      const response = await fetch('http://localhost:3000/users');
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email) {
      alert("Both name and email are required!");
      return;
    }

    try {

      const response = await axios.post('http://localhost:3000/users', { name, email });
      if(response.status === 201){
        setName('');
        setEmail('');
        getData();
      }
    } catch (error) {
      console.error('Error submitting data:', error);
    }
  //     const response = await fetch('http://localhost:3000/users', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify({ name, email }),
  //     });

  //     if (response.ok) {
  //       setName('');
  //       setEmail('');
  //       getData(); 
  //     } else {
  //       console.error('Failed to post data');
  //     }
  //   } catch (error) {
  //     console.error('Error submitting data:', error);
  //   }
  // };

  const handleDelete = async (id) => {
    try {
      const response = axios.delete(`http://localhost:3000/users/${id}`);
      if(response.status === 200){
        setUsers(prevUsers => prevUsers.filter(user => user.id !== id));
      }
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  }
  //     const response = await fetch(`http://localhost:3000/users/${id}`, {
  //       method: 'DELETE',
  //     });

  //     if (response.ok) {
        
  //       setUsers(prevUsers => prevUsers.filter(user => user.id !== id));
  //       console.log('User deleted:', id);
  //     } else {
  //       console.error('Failed to delete user');
  //     }
  //   } catch (error) {
  //     console.error('Error deleting user:', error);
  //   }
  // };

  return (
    <>
      <h1>Crud Operations</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" value={name} placeholder="Enter the Name" onChange={(e) => setName(e.target.value)} />

          <label htmlFor="email">Email:</label>
          <input type="text" id="email" value={email} placeholder="Enter the Email" onChange={(e) => setEmail(e.target.value)}/>

          <button type="submit">Submit</button>
        </div>
      </form>

      <h2>User List</h2>

      {users.length > 0 ? (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <button onClick={() => handleDelete(user.id)}>Delete</button>
            </li>
          ))}
        </ul>
      ) : (
        <p>Loading users...</p>
      )}
    </>
  );
};

export default Crud;
