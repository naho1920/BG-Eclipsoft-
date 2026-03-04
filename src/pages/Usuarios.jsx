import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Plus, Users, UserCheck, UserX, RefreshCw, Edit2, Trash2, Filter, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

const MOCK_USERS = [
    { id: 1, name: 'Juan Andrés', email: 'correo@gmail.com', razonSocial: 'Persona natural', identificacion: '1435474567', status: 'Activo' },
    { id: 2, name: 'Ana Valmera', email: 'correo@gmail.com', razonSocial: 'Persona jurídica', identificacion: '1756575868', status: 'Activo' },
    { id: 3, name: 'Samanta Guarado', email: 'correo@gmail.com', razonSocial: 'Persona natural', identificacion: '1747463628', status: 'Inactivo' },
];

export default function Usuarios() {
    const navigate = useNavigate();
    const location = useLocation();
    const [users, setUsers] = useState(MOCK_USERS);
    const [userToDelete, setUserToDelete] = useState(null);
    const [toast, setToast] = useState({ visible: false, message: '' });

    useEffect(() => {
        if (location.state?.newUser) {
            setUsers(prev => [location.state.newUser, ...prev]);
        }
        if (location.state?.showToast) {
            setToast({ visible: true, message: location.state.toastMessage || 'Usuario añadido con éxito.' });
            window.history.replaceState({}, document.title);
            setTimeout(() => setToast({ visible: false, message: '' }), 4000);
        }
    }, [location.state]);

    const handleDeleteClick = (user) => {
        setUserToDelete(user);
    };

    const confirmDelete = () => {
        if (userToDelete) {
            setUsers(users.filter(u => u.id !== userToDelete.id));
            setUserToDelete(null);
            setToast({ visible: true, message: 'Se eliminó con éxito el usuario.' });
            setTimeout(() => {
                setToast({ visible: false, message: '' });
            }, 3000);
        }
    };

    const activeCount = users.filter(u => u.status === 'Activo').length;
    const inactiveCount = users.filter(u => u.status === 'Inactivo').length;

    return (
        <div className="p-8 fade-in">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-text-main">Usuarios</h1>
                    <p className="text-sm text-text-muted mt-1">Gestiona el acceso y roles de los usuarios del sistema.</p>
                </div>
                <div className="flex space-x-3">
                    <button className="p-2.5 bg-white border border-gray-300 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors shadow-sm flex items-center justify-center">
                        <RefreshCw className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => navigate('/usuarios/nuevo')}
                        className="bg-primary-600 hover:bg-primary-500 text-white px-5 py-2.5 rounded-lg flex items-center text-[14px] font-medium transition-colors shadow-sm"
                    >
                        Nuevo usuario <Plus className="w-4 h-4 ml-2" />
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-center space-x-4 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                        <Users className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-[24px] font-bold text-slate-900">{users.length}</p>
                        <p className="text-[12px] text-slate-500">Total usuarios</p>
                    </div>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-center space-x-4 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                        <UserCheck className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-[24px] font-bold text-slate-900">{activeCount}</p>
                        <p className="text-[12px] text-slate-500">Activos</p>
                    </div>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-center space-x-4 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
                        <UserX className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-[24px] font-bold text-slate-900">{inactiveCount}</p>
                        <p className="text-[12px] text-slate-500">Inactivos</p>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                    <h2 className="text-[16px] font-bold text-slate-900">Lista de usuarios</h2>
                    <button className="flex items-center text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors">
                        Filtrar <Filter className="w-4 h-4 ml-1.5" />
                    </button>
                </div>
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-100">
                            <th className="px-6 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Usuarios</th>
                            <th className="px-4 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Razón social</th>
                            <th className="px-4 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Identificación</th>
                            <th className="px-4 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Estado</th>
                            <th className="px-4 py-3"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center">
                                        <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center font-semibold text-sm mr-3">
                                            {user.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="text-[13px] font-medium text-slate-800">{user.name}</div>
                                            <div className="text-[11px] text-slate-400">{user.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-4 text-[13px] text-slate-600">{user.razonSocial}</td>
                                <td className="px-4 py-4 text-[13px] text-slate-600">{user.identificacion}</td>
                                <td className="px-4 py-4">
                                    <span className={`px-3 py-1 text-[12px] font-semibold rounded-full ${user.status === 'Activo' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td className="px-4 py-4">
                                    <div className="flex items-center space-x-2">
                                        <button className="text-gray-400 hover:text-slate-600 transition-colors p-1">
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDeleteClick(user)}
                                            className="text-gray-400 hover:text-red-600 transition-colors p-1"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {/* Pagination */}
                <div className="px-6 py-4 flex items-center justify-end border-t border-gray-100">
                    <div className="flex items-center space-x-4 text-[13px] text-slate-600">
                        <span>1 - {users.length} de {users.length}</span>
                        <div className="flex items-center space-x-1">
                            <button className="w-7 h-7 flex items-center justify-center rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-40 transition-colors" disabled>
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button className="w-7 h-7 flex items-center justify-center rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-40 transition-colors" disabled>
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Delete confirmation modal */}
            {userToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-xl p-6 w-[400px] shadow-2xl">
                        <h3 className="text-[16px] font-bold text-slate-900 mb-2">¿Estás seguro de eliminar este usuario?</h3>
                        <p className="text-[13px] text-slate-500 mb-6">Esta acción no se puede deshacer.</p>
                        <div className="flex justify-end space-x-3">
                            <button
                                onClick={() => setUserToDelete(null)}
                                className="px-5 py-2 text-[13px] font-semibold text-slate-600 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="px-5 py-2 bg-red-600 hover:bg-red-500 text-white text-[13px] font-semibold rounded-lg transition-colors"
                            >
                                Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast */}
            {toast.visible && (
                <div className="fixed bottom-6 right-6 z-50 animate-slideUp">
                    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-4 flex items-start space-x-3 min-w-[320px]">
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                            <p className="text-[14px] font-bold text-slate-900">Usuario añadido</p>
                            <p className="text-[13px] text-slate-500 mt-0.5">{toast.message}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
