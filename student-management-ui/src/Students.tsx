import { useEffect, useState } from 'react';
import api from './api';

interface Student {
  id?: string;
  firstName: string;
  lastName: string;
  emailId: string;
  phoneNumber: string;
  classIds: string[];
}

export default function Students() {
  const [students, setStudents] = useState<Student[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState<Student>({
    firstName: '',
    lastName: '',
    emailId: '',
    phoneNumber: '',
    classIds: [],
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await api.get('/students');
    setStudents(res.data.data.data);
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    if (editingId) {
      await api.put(`/students/${editingId}`, form);
      alert('Student updated');
    } else {
      await api.post('/students', form);
      alert('Student added');
    }

    resetForm();
    fetchStudents();
  };

  const editStudent = (s: any) => {
    const [firstName, ...lastNameParts] = s.fullName.split(' ');
    const lastName = lastNameParts.join(' ');

    setEditingId(s.id);
    setForm({
      firstName: firstName || '',
      lastName: lastName || '',
      emailId: s.emailId,
      phoneNumber: s.phoneNumber,
      classIds: s.classIds || [],
    });
  };

  const deleteStudent = async (id: string) => {
    if (!window.confirm('Delete this student?')) return;

    await api.delete(`/students/${id}`);
    fetchStudents();
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      firstName: '',
      lastName: '',
      emailId: '',
      phoneNumber: '',
      classIds: [],
    });
  };

  return (
    <>
      <h2>{editingId ? 'Edit Student' : 'Add Student'}</h2>

      <div>
        <input
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={onChange}
        />
        <input
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={onChange}
        />
        <input
          name="emailId"
          placeholder="Email"
          value={form.emailId}
          onChange={onChange}
        />
        <input
          name="phoneNumber"
          placeholder="Phone"
          value={form.phoneNumber}
          onChange={onChange}
        />

        <button onClick={submit}>{editingId ? 'Update' : 'Add'}</button>

        {editingId && <button onClick={resetForm}>Cancel</button>}
      </div>

      <hr />

      <table border={1}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s: any) => (
            <tr key={s.id}>
              <td>{s.fullName}</td>
              <td>{s.emailId}</td>
              <td>{s.phoneNumber}</td>
              <td>
                <button onClick={() => editStudent(s)}>Edit</button>
                <button onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
