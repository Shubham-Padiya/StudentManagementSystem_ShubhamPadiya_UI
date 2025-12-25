import { useEffect, useState } from 'react';
import api from './api';

interface Class {
  id: string;
  name: string;
  description?: string;
}

export default function Classes() {
  const [classes, setClasses] = useState<Class[]>([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    const res = await api.get('/classes');
    setClasses(res.data.data);
  };

  const uploadCsv = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('file', file);

    try {
      setUploading(true);
      await api.post('/classes/import', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      alert('CSV uploaded successfully');
      fetchClasses();
    } catch (err: any) {
      if (err.response?.data) {
        const apiError = err.response.data;

        if (apiError.Message) {
          alert(apiError.Message);
        } else if (apiError.errors && apiError.errors.length > 0) {
          alert(apiError.errors.join('\n'));
        } else {
          alert('Something went wrong');
        }
      } else {
        alert('Network error or server not reachable');
      }
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <>
      <h2>Classes</h2>

      <div style={{ marginBottom: '12px' }}>
        <input
          type="file"
          accept=".csv"
          onChange={uploadCsv}
          disabled={uploading}
        />
        {uploading && <span> Uploading...</span>}
      </div>

      <ul>
        {classes.map((c) => (
          <li key={c.id}>
            <strong>{c.name}</strong>
            {c.description ? ` — ${c.description}` : ''}
          </li>
        ))}
      </ul>
    </>
  );
}
