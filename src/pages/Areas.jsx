import React, { useState } from 'react';
import { Plus, RefreshCw, Edit2, Trash2, Filter, ChevronLeft, ChevronRight, ChevronDown, CheckCircle2, ArrowRight } from 'lucide-react';

const MOCK_AREAS = [
    { id: 1, nombre: 'Financiero', descripcion: 'Financiero', compania: 'Eclipsoft' },
    { id: 2, nombre: 'Financiero', descripcion: 'Financiero', compania: 'Banco de Guayaquil' },
];

const COMPANIES = ['Eclipsoft', 'Banco de Guayaquil', 'Corp. Favorita'];

export default function Areas() {
    const [areas, setAreas] = useState(MOCK_AREAS);
    const [showModal, setShowModal] = useState(false);
    const [areaToDelete, setAreaToDelete] = useState(null);
    const [toast, setToast] = useState({ visible: false, message: '' });

    // Modal form
    const [newCompania, setNewCompania] = useState('');
    const [newNombre, setNewNombre] = useState('');
    const [newDescripcion, setNewDescripcion] = useState('');

    const handleCreate = () => {
        if (!newNombre.trim()) return;
        const newArea = {
            id: Date.now(),
            nombre: newNombre,
            descripcion: newDescripcion || newNombre,
            compania: newCompania || 'Eclipsoft',
        };
        setAreas([...areas, newArea]);
        setShowModal(false);
        setNewCompania('');
        setNewNombre('');
        setNewDescripcion('');
        setToast({ visible: true, message: 'Se creó con éxito el área.' });
        setTimeout(() => setToast({ visible: false, message: '' }), 3000);
    };

    const confirmDelete = () => {
        if (areaToDelete) {
            setAreas(areas.filter(a => a.id !== areaToDelete.id));
            setAreaToDelete(null);
            setToast({ visible: true, message: 'Se eliminó con éxito el área.' });
            setTimeout(() => setToast({ visible: false, message: '' }), 3000);
        }
    };

    return (
        <div className="p-8 fade-in">
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h1 className="text-[24px] font-bold text-slate-900">Áreas</h1>
                    <p className="text-[14px] text-slate-500 mt-1">Bienvenido de nuevo. Aquí tienes un vistazo rápido al estado de tu plataforma.</p>
                </div>
                <div className="flex space-x-3">
                    <button className="w-11 h-11 bg-white border border-gray-300 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors shadow-sm flex items-center justify-center">
                        <RefreshCw className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setShowModal(true)}
                        className="bg-[#D2006E] hover:bg-[#A80058] text-white px-5 py-2.5 rounded-lg flex items-center text-[14px] font-medium transition-colors shadow-sm"
                    >
                        Nueva área <Plus className="w-4 h-4 ml-2" />
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                    <h2 className="text-[16px] font-bold text-slate-900">Listado de áreas</h2>
                    <button className="flex items-center text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors">
                        Filtrar <Filter className="w-4 h-4 ml-1.5" />
                    </button>
                </div>
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-100">
                            <th className="px-6 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Nombre</th>
                            <th className="px-4 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Descripción</th>
                            <th className="px-4 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Compañía</th>
                            <th className="px-4 py-3"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {areas.map((area) => (
                            <tr key={area.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4 text-[13px] text-slate-700">{area.nombre}</td>
                                <td className="px-4 py-4 text-[13px] text-slate-600">{area.descripcion}</td>
                                <td className="px-4 py-4 text-[13px] text-slate-600">{area.compania}</td>
                                <td className="px-4 py-4">
                                    <div className="flex items-center space-x-2 justify-end">
                                        <button className="text-gray-400 hover:text-slate-600 transition-colors p-1">
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => setAreaToDelete(area)}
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
                        <div className="flex items-center space-x-1">
                            <span>Filas por página:</span>
                            <div className="relative">
                                <select className="appearance-none bg-transparent pr-5 pl-1 font-medium cursor-pointer outline-none">
                                    <option>5</option>
                                    <option>10</option>
                                </select>
                                <ChevronDown className="w-3 h-3 absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                            </div>
                        </div>
                        <span>1 - {areas.length} de 100</span>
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

            {/* Create Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-xl p-6 w-[480px] shadow-2xl">
                        <h3 className="text-[18px] font-bold text-slate-900 mb-6">Nueva área</h3>
                        <div className="space-y-4">
                            <div className="relative">
                                <select
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] appearance-none bg-white cursor-pointer focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                    value={newCompania}
                                    onChange={(e) => setNewCompania(e.target.value)}
                                >
                                    <option value="">Seleccionar la compañía</option>
                                    {COMPANIES.map(c => <option key={c}>{c}</option>)}
                                </select>
                                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                            <input
                                type="text"
                                placeholder="Nombre"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                value={newNombre}
                                onChange={(e) => setNewNombre(e.target.value)}
                            />
                            <textarea
                                placeholder="Descripción"
                                rows={4}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none resize-none"
                                value={newDescripcion}
                                onChange={(e) => setNewDescripcion(e.target.value)}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-3 mt-6">
                            <button
                                onClick={() => { setShowModal(false); setNewCompania(''); setNewNombre(''); setNewDescripcion(''); }}
                                className="w-full py-3 text-[14px] font-semibold text-slate-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleCreate}
                                className="w-full py-3 text-[14px] font-semibold text-slate-500 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
                            >
                                Crear <ArrowRight className="w-4 h-4 ml-2" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete confirmation modal */}
            {areaToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-xl p-6 w-[400px] shadow-2xl">
                        <h3 className="text-[16px] font-bold text-slate-900 mb-2">¿Estás seguro de eliminar esta área?</h3>
                        <p className="text-[13px] text-slate-500 mb-6">Esta acción no se puede deshacer.</p>
                        <div className="flex justify-end space-x-3">
                            <button
                                onClick={() => setAreaToDelete(null)}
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
                            <p className="text-[14px] font-bold text-slate-900">Acción completada</p>
                            <p className="text-[13px] text-slate-500 mt-0.5">{toast.message}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
