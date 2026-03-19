import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Plus, FileText, CheckCircle2, XCircle, RefreshCw, Edit2, Trash2, Filter, ChevronLeft, ChevronRight, FileCode } from 'lucide-react';

const MOCK_TEMPLATES = [
    { id: 1, name: 'KYC_Proveedor', category: 'Ventas', status: 'Activo', date: '2026-02-26 10:32:54.237' },
    { id: 2, name: 'Capacitación plantilla', category: 'R.R.H.H.', status: 'Activo', date: '2026-02-26 10:32:54.237' },
    { id: 3, name: 'Consentimiento', category: 'R.R.H.H.', status: 'Inactivo', date: '2026-02-26 10:32:54.237' },
];

export default function Plantillas() {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchTerm, setSearchTerm] = useState('');
    const [templates, setTemplates] = useState(MOCK_TEMPLATES);
    const [templateToDelete, setTemplateToDelete] = useState(null);
    const [toast, setToast] = useState({ visible: false, message: '', title: 'Plantilla eliminada' });

    useEffect(() => {
        if (location.state?.showToast) {
            setToast({
                visible: true,
                message: location.state.toastMessage || 'Acción completada con éxito.',
                title: location.state.toastTitle || 'Plantilla añadida'
            });
            if (location.state.newTemplate) {
                setTemplates(prev => [location.state.newTemplate, ...prev]);
            }
            // Clear location state to avoid re-toast on refresh
            window.history.replaceState({}, document.title);
            setTimeout(() => setToast({ visible: false, message: '', title: '' }), 4000);
        }
    }, [location.state]);

    const handleDeleteClick = (template) => {
        setTemplateToDelete(template);
    };

    const confirmDelete = () => {
        if (templateToDelete) {
            setTemplates(templates.filter(t => t.id !== templateToDelete.id));
            setTemplateToDelete(null);

            // Show toast
            setToast({ visible: true, message: 'Se eliminó con éxito la plantilla.', title: 'Plantilla eliminada' });

            // Hide toast after 3 seconds
            setTimeout(() => {
                setToast({ visible: false, message: '', title: '' });
            }, 3000);
        }
    };

    return (
        <div className="p-8 fade-in">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-text-main">Plantillas</h1>
                    <p className="text-sm text-text-muted mt-1">Gestión de formatos y contratos dinámicos.</p>
                </div>
                <div className="flex space-x-3">
                    <button className="p-2.5 bg-white border border-gray-300 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors shadow-sm flex items-center justify-center">
                        <RefreshCw className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => navigate('/plantillas/editor')}
                        className="bg-primary-600 hover:bg-primary-500 text-white px-5 py-2.5 rounded-lg flex items-center text-[14px] font-medium transition-colors shadow-sm"
                    >
                        Nueva plantilla <Plus className="w-4 h-4 ml-2" />
                    </button>
                </div>
            </div>

            <div className="border-t border-dashed border-gray-300 mb-8 pt-6"></div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-5 rounded-[12px] shadow-sm border border-gray-200 flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#FCEBF4] text-[#D2006E]">
                        <FileText className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-gray-500 tracking-wider uppercase">Total de plantillas</p>
                        <p className="text-[20px] font-extrabold text-slate-800">3</p>
                    </div>
                </div>
                <div className="bg-white p-5 rounded-[12px] shadow-sm border border-gray-200 flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#FFF6E5] text-[#FFA800]">
                        <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-gray-500 tracking-wider uppercase">Plantillas activas</p>
                        <p className="text-[20px] font-extrabold text-slate-800">2</p>
                    </div>
                </div>
                <div className="bg-white p-5 rounded-[12px] shadow-sm border border-gray-200 flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#F3F4F6] text-[#6B7280]">
                        <XCircle className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-gray-500 tracking-wider uppercase">Plantillas inactivas</p>
                        <p className="text-[20px] font-extrabold text-slate-800">1</p>
                    </div>
                </div>
            </div>

            {/* List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-visible">
                <div className="p-5 flex justify-between items-center border-b border-gray-100">
                    <h2 className="text-[16px] font-bold text-slate-900">Listado de plantillas</h2>
                    <button className="flex items-center text-[12px] font-semibold text-slate-600 hover:text-primary-600 transition-colors">
                        Filtrar <Filter className="w-3.5 h-3.5 ml-1.5" />
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-100">
                        <thead className="bg-white border-b border-gray-200">
                            <tr>
                                <th scope="col" className="px-6 py-4 text-left text-[12px] font-medium text-gray-400 font-sans">Nombre de la plantilla</th>
                                <th scope="col" className="px-6 py-4 text-left text-[12px] font-medium text-gray-400 font-sans">Fecha de modificación</th>
                                <th scope="col" className="px-6 py-4 text-left text-[12px] font-medium text-gray-400 font-sans">Estado</th>
                                <th scope="col" className="relative px-6 py-4"><span className="sr-only">Acciones</span></th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100">
                            {templates.map((template) => (
                                <tr key={template.id} className="hover:bg-gray-50 transition-colors group">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="w-10 h-10 bg-gray-50 border border-gray-200 rounded text-gray-400 flex items-center justify-center shrink-0 shadow-sm">
                                                <FileCode className="w-5 h-5" />
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-[14px] font-medium text-slate-700">{template.name}</div>
                                                <div className="text-[10px] font-semibold bg-gray-100 text-gray-500 rounded-full px-2 py-0.5 inline-block mt-1">
                                                    {template.category}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-[13px] text-slate-500">
                                        {template.date}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {template.status === 'Activo' ? (
                                            <span className="px-2.5 py-1 inline-flex text-[11px] leading-5 font-semibold rounded-full bg-[#E5F5E9] text-[#2FA84B]">
                                                {template.status}
                                            </span>
                                        ) : (
                                            <span className="px-2.5 py-1 inline-flex text-[11px] leading-5 font-semibold rounded-full bg-gray-100 text-gray-500">
                                                {template.status}
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex justify-end space-x-2">
                                            <button className="text-gray-400 hover:text-slate-700 p-1 rounded transition-colors tooltip" title="Editar">
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteClick(template)}
                                                className="text-gray-400 hover:text-red-600 p-1 rounded transition-colors tooltip"
                                                title="Eliminar"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="px-6 py-4 flex items-center justify-end gap-6 border-t border-gray-100 bg-white">
                    <div className="flex items-center text-[12px] text-gray-500">
                        <span className="mr-2">Filas por página:</span>
                        <select className="border border-gray-200 rounded px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-primary-500 cursor-pointer">
                            <option>5</option>
                            <option>10</option>
                            <option>20</option>
                        </select>
                    </div>
                    <div className="text-[12px] text-slate-600 font-medium whitespace-nowrap">
                        1 - 5 <span className="text-gray-400 font-normal">de 100</span>
                    </div>
                    <div className="flex gap-2">
                        <button className="p-1.5 border border-gray-200 rounded hover:bg-gray-50 text-gray-400 transition-colors">
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 border border-gray-200 rounded hover:bg-gray-50 text-gray-600 transition-colors cursor-pointer">
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal de confirmación de eliminación */}
            {templateToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-[10px] w-[400px] p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
                        <div className="text-center mb-6">
                            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
                                <Trash2 className="w-6 h-6" />
                            </div>
                            <h2 className="text-[18px] font-semibold text-slate-900 mb-2">
                                ¿Estás seguro de eliminar esta plantilla?
                            </h2>
                            <p className="text-[14px] text-slate-500">
                                La plantilla "{templateToDelete.name}" será borrada permanentemente. Esta acción no se puede deshacer.
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setTemplateToDelete(null)}
                                className="flex-1 px-4 py-2.5 bg-white border border-gray-300 text-slate-600 text-[13px] font-bold rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="flex-1 px-4 py-2.5 bg-red-600 text-white text-[13px] font-bold rounded-lg hover:bg-red-700 transition-colors shadow-sm"
                            >
                                Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast Notification (Push) */}
            {toast.visible && (
                <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
                    <div className="bg-[#F3F8E9] border border-[#385A10] rounded-lg shadow-lg flex items-start p-4 w-[360px]">
                        <div className="shrink-0 mr-3">
                            <div className="w-6 h-6 rounded-full border-2 border-[#385A10] flex items-center justify-center text-[#385A10]">
                                <CheckCircle2 className="w-4 h-4 stroke-[3]" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-[15px] font-bold text-[#1a2f08] mb-1 leading-tight">{toast.title}</h3>
                            <p className="text-[13px] text-[#55694c] leading-snug">
                                {toast.message}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
