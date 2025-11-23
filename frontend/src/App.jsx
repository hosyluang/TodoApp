import { useState, useEffect } from 'react';
import axios from 'axios';
// 1. Import thư viện Toastify
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import './App.css';

function App() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');

    const fetchTasks = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/tasks/');
            setTasks(response.data);
        } catch (error) {
            console.error('Lỗi load dữ liệu:', error);
            toast.error('Không thể tải dữ liệu!'); // Thông báo lỗi nếu có
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleAddTask = async () => {
        if (!newTask) return;
        try {
            await axios.post('http://127.0.0.1:8000/api/tasks/', {
                title: newTask,
                completed: false,
            });
            setNewTask('');
            fetchTasks();

            // 2. Thông báo Thêm thành công
            toast.success('🦄 Thêm công việc thành công!');
        } catch (error) {
            toast.error('Lỗi khi thêm!');
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://127.0.0.1:8000/api/tasks/${id}/`);
            fetchTasks();

            // 3. Thông báo Xóa thành công (Dùng màu khác cho dễ phân biệt)
            toast.info('🗑️ Đã xóa công việc!');
        } catch (error) {
            toast.error('Lỗi khi xóa!');
        }
    };

    const handleToggle = async (id, currentStatus) => {
        try {
            await axios.patch(`http://127.0.0.1:8000/api/tasks/${id}/`, {
                completed: !currentStatus,
            });
            fetchTasks();
        } catch (error) {
            console.error('Lỗi cập nhật:', error);
        }
    };

    return (
        <div className='container'>
            {/* 4. Component chứa thông báo (Phải có cái này thông báo mới hiện) */}
            <ToastContainer
                position='top-right'
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme='light'
            />

            <h1>Todo List (Full CRUD)</h1>

            <div className='input-group'>
                <input
                    type='text'
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder='Thêm công việc mới...'
                    onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
                />
                <button onClick={handleAddTask}>Thêm</button>
            </div>

            <ul>
                {tasks.map((task) => (
                    <li key={task.id}>
                        <span
                            className={task.completed ? 'done' : ''}
                            onClick={() => handleToggle(task.id, task.completed)}
                        >
                            {task.title}
                        </span>
                        <button className='delete-btn' onClick={() => handleDelete(task.id)}>
                            Xóa
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
