import { useEffect, useState } from 'react';
import { getStudents } from '../service/allAPI';

function StudentList() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchStudents = async () => {
        setLoading(true);
        setError('');
        try {
            const result = await getStudents();
            if (result && result.status >= 200 && result.status < 300) {
                setStudents(result.data);
            } else {
                setError('Failed to fetch students from the server.');
            }
        } catch (err) {
            console.error('Error fetching students:', err);
            setError('Could not connect to the backend API.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let isMounted = true;

        const loadData = async () => {
            try {
                const result = await getStudents();
                if (!isMounted) return;

                if (result && result.status >= 200 && result.status < 300) {
                    setStudents(result.data);
                } else {
                    setError('Failed to fetch students from the server.');
                }
            } catch (err) {
                if (!isMounted) return;
                console.error('Error fetching students:', err);
                setError('Could not connect to the backend API.');
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        loadData();

        return () => {
            isMounted = false;
        };
    }, []);

    if (loading) return <p className="p-3">Loading students...</p>;
    if (error) return <p className="p-3 text-danger">{error}</p>;

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h3>Registered Students ({students.length})</h3>
                <button className="btn btn-primary btn-sm" onClick={fetchStudents}>
                    Refresh
                </button>
            </div>

            {students.length === 0 ? (
                <p>No students found in the database.</p>
            ) : (
                <table className="table table-bordered table-striped">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Department</th>
                            <th>Course</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((student, index) => (
                            <tr key={student.id ?? index}>
                                <td>{index + 1}</td>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.age}</td>
                                <td>{student.department}</td>
                                <td>{student.course}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default StudentList;
