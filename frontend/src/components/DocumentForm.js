import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const DocumentForm = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [users, setUsers] = useState([]);
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user'));
                // Extract the token from the parsed object
    const token = user ? user.token : null;
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // const user = JSON.parse(localStorage.getItem('user'));
                // Extract the token from the parsed object
            // const token = user ? user.token : null;
            const { data } = await axios.post('http://localhost:5000/api/documents', { title, content,collaboratorIds: selectedUsers }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (selectedUsers.length > 0) {
        await axios.put(
          `http://localhost:5000/api/documents/${data._id}/collaborators`,
          { collaboratorIds: selectedUsers },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }


            navigate(`/document/${data._id}`,{ state: { message: 'Document created successfully!' } });
        } catch (error) {
            console.error('Failed to create document:', error);
        }
    };


const fetchUsers = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(data);
      setShowDropdown(true);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  const toggleUserSelection = (userId) => {
    setSelectedUsers((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };
// ✅ Select all users
 const selectAllUsers = () => {
    const allUserIds = filteredUsers.map((u) => u._id);
    setSelectedUsers(allUserIds);
  };

  // ✅ Deselect all users
  const deselectAllUsers = () => {
    setSelectedUsers([]);
  };
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

    return (
        <div className="container">
            <h2>Create New Document</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="title" className="form-label">Title</label>
                    <input type="text" className="form-control" id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="content" className="form-label">Content</label>
                    <textarea className="form-control" id="content" value={content} onChange={(e) => setContent(e.target.value)} required />
                </div>



<button type="button" className="btn btn-secondary me-2" onClick={fetchUsers}>
          Collab
        </button>

       {/* Dropdown list of users */}
        {showDropdown && (
          <div className="mb-3">
            <label>Select Collaborators:</label>

             <input
              type="text"
              className="form-control mb-2"
              placeholder="Search by name or email"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="mb-2">
              {/* ✅ Select/Deselect All buttons */}
              <button
                type="button"
                className="btn btn-sm btn-outline-success me-2"
                onClick={selectAllUsers}
              >
                Select All
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                onClick={deselectAllUsers}
              >
                Deselect All
              </button>
            </div>
             <ul className="list-group">
      {(searchTerm ? users.filter(
        (u) =>
          u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          u.email.toLowerCase().includes(searchTerm.toLowerCase())
      ) : users).map((user) => (
        <li key={user._id} className="list-group-item">
          <input
            type="checkbox"
            checked={selectedUsers.includes(user._id)}
            onChange={() => toggleUserSelection(user._id)}
          />{' '}
          {user.name} ({user.email})
        </li>
      ))}
    </ul>
  </div>
)}
                
                <button type="submit" className="btn btn-primary">Create</button>
            </form>
        </div>
    );
};

export default DocumentForm;
