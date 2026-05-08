import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Filter, Eye, Copy, ChevronLeft, ChevronRight, ChevronDown, CheckCircle2 } from 'lucide-react';

const INITIAL_SOLICITUDES = [
    {
        secuencia: '7636820',
        grupo: 'Banco Au.',
        compania: 'Banco Au.',
        proceso: 'Envio Acta de Reunión',
        identificacion: '0703685669',
        firmante: 'BYRON AÑAZCO',
        estado: 'En espera',
        fecha: '2026-02-26 10:32:54.237',
    },
    {
        secuencia: '7636820',
        grupo: 'Banco Au.',
        compania: 'Banco Au.',
        proceso: 'Contrato',
        identificacion: '0924454085',
        firmante: 'ADRIANA HERNANDEZ',
        estado: 'Firmado',
        fecha: '2026-02-26 10:32:54.237',
    },
    {
        secuencia: '7636820',
        grupo: 'Banco Au.',
        compania: 'Banco Au.',
        proceso: 'Contrato',
        identificacion: '0924454085',
        firmante: 'MARIA PALADINES',
        estado: 'Firmado',
        fecha: '2026-02-26 10:32:54.237',
    },
];

export default function Seguimiento() {
    const location = useLocation();
    const [solicitudes, setSolicitudes] = useState(INITIAL_SOLICITUDES);
    const [toast, setToast] = useState({ visible: false, title: '', message: '' });
    const [currentPage, setCurrentPage] = useState(1);
    const rowsPerPage = 5;

    useEffect(() => {
        if (location.state?.newSolicitud) {
            const ns = location.state.newSolicitud;
            setSolicitudes(prev => [ns, ...prev]);
        }
        if (location.state?.showToast) {
            setToast({
                visible: true,
                title: location.state.toastTitle || 'Solicitud creada',
                message: location.state.toastMessage || 'Se envió una solicitud de firma.',
            });
            // Clear location state
            window.history.replaceState({}, document.title);
        }
    }, [location.state]);

    useEffect(() => {
        if (toast.visible) {
            const timer = setTimeout(() => setToast({ ...toast, visible: false }), 4000);
            return () => clearTimeout(timer);
        }
    }, [toast.visible]);

    const getStatusBadge = (estado) => {
        if (estado === 'Firmado') {
            return <span className="px-3 py-1 text-[12px] font-semibold rounded-full bg-green-50 text-green-700 border border-green-200">Firmado</span>;
        }
        if (estado === 'En espera') {
            return <span className="px-3 py-1 text-[12px] font-semibold rounded-full bg-yellow-50 text-yellow-700 border border-yellow-200">En espera</span>;
        }
        if (estado === 'Rechazado') {
            return <span className="px-3 py-1 text-[12px] font-semibold rounded-full bg-red-50 text-red-700 border border-red-200">Rechazado</span>;
        }
        return <span className="px-3 py-1 text-[12px] font-semibold rounded-full bg-gray-100 text-gray-600 border border-gray-200">{estado}</span>;
    };

    const totalPages = Math.ceil(solicitudes.length / rowsPerPage);
    const paginatedData = solicitudes.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

    return (
        <div className="p-8 fade-in">
            <div className="mb-6">
                <h1 className="text-[24px] font-bold text-slate-900">Historial y seguimiento</h1>
                <p className="text-[14px] text-slate-500 mt-1">Bienvenido de nuevo. Aquí tienes un vistazo rápido al estado de tu plataforma.</p>
            </div>

            {/* Table Section */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Table Header */}
                <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                    <h2 className="text-[16px] font-bold text-slate-900">Listado de solicitudes</h2>
                    <button className="flex items-center text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors">
                        Filtrar <Filter className="w-4 h-4 ml-1.5" />
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="px-6 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Secuencia</th>
                                <th className="px-4 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Grupo</th>
                                <th className="px-4 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Compañía</th>
                                <th className="px-4 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Tipo de proceso</th>
                                <th className="px-4 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Identificación</th>
                                <th className="px-4 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Firmante principal</th>
                                <th className="px-4 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Estado</th>
                                <th className="px-4 py-3 text-left text-[12px] font-semibold text-slate-500 uppercase tracking-wider">Fecha de solicitud</th>
                                <th className="px-4 py-3"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedData.map((item, idx) => (
                                <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4 text-[13px] font-medium text-slate-700">{item.secuencia}</td>
                                    <td className="px-4 py-4 text-[13px] text-slate-600">{item.grupo}</td>
                                    <td className="px-4 py-4 text-[13px] text-slate-600">{item.compania}</td>
                                    <td className="px-4 py-4 text-[13px] text-slate-600">{item.proceso}</td>
                                    <td className="px-4 py-4 text-[13px] text-slate-600">{item.identificacion}</td>
                                    <td className="px-4 py-4 text-[13px] font-medium text-slate-700">{item.firmante}</td>
                                    <td className="px-4 py-4">{getStatusBadge(item.estado)}</td>
                                    <td className="px-4 py-4 text-[13px] text-slate-500">{item.fecha}</td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center space-x-2">
                                            <button className="text-gray-400 hover:text-slate-600 transition-colors">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button className="text-gray-400 hover:text-slate-600 transition-colors">
                                                <Copy className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="px-6 py-4 flex items-center justify-end border-t border-gray-100">
                    <div className="flex items-center space-x-4 text-[13px] text-slate-600">
                        <div className="flex items-center space-x-1">
                            <span>Filas por página:</span>
                            <div className="relative">
                                <select className="appearance-none bg-transparent pr-5 pl-1 font-medium cursor-pointer outline-none">
                                    <option>5</option>
                                    <option>10</option>
                                    <option>25</option>
                                </select>
                                <ChevronDown className="w-3 h-3 absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                            </div>
                        </div>
                        <span>{(currentPage - 1) * rowsPerPage + 1} - {Math.min(currentPage * rowsPerPage, solicitudes.length)} de {solicitudes.length}</span>
                        <div className="flex items-center space-x-1">
                            <button
                                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                disabled={currentPage <= 1}
                                className="w-7 h-7 flex items-center justify-center rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                                disabled={currentPage >= totalPages}
                                className="w-7 h-7 flex items-center justify-center rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Toast Notification */}
            {toast.visible && (
                <div className="fixed bottom-6 right-6 z-50 animate-slideUp">
                    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-4 flex items-start space-x-3 min-w-[340px]">
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                            <p className="text-[14px] font-bold text-slate-900">{toast.title}</p>
                            <p className="text-[13px] text-slate-500 mt-0.5">{toast.message}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
