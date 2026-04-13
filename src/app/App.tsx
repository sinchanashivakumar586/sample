import { useState } from 'react';
import { Login } from './components/Login';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { AddStudent } from './components/AddStudent';
import { ViewStudents } from './components/ViewStudents';

interface Student {
  id: string;
  name: string;
  rollNo: string;
  department: string;
  email: string;
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [students, setStudents] = useState<Student[]>([
    {
      id: '1',
      name: 'John Doe',
      rollNo: 'CS001',
      department: 'Computer Science',
      email: 'john.doe@example.com',
    },
    {
      id: '2',
      name: 'Jane Smith',
      rollNo: 'EC002',
      department: 'Electronics',
      email: 'jane.smith@example.com',
    },
    {
      id: '3',
      name: 'Mike Johnson',
      rollNo: 'ME003',
      department: 'Mechanical',
      email: 'mike.johnson@example.com',
    },
  ]);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('dashboard');
  };

  const handleAddStudent = (student: Student) => {
    setStudents([...students, student]);
    setCurrentView('view-students');
  };

  const handleEditStudent = (updatedStudent: Student) => {
    setStudents(
      students.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    );
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter((student) => student.id !== id));
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        currentView={currentView}
        onNavigate={setCurrentView}
        onLogout={handleLogout}
      />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {currentView === 'dashboard' && <Dashboard totalStudents={students.length} />}
          {currentView === 'add-student' && <AddStudent onAddStudent={handleAddStudent} />}
          {currentView === 'view-students' && (
            <ViewStudents
              students={students}
              onEditStudent={handleEditStudent}
              onDeleteStudent={handleDeleteStudent}
            />
          )}
        </div>
      </main>
    </div>
  );
}