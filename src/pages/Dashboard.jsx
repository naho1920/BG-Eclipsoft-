import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, FileText, PenTool, Edit3, UserPlus, CheckCircle, FilePlus, Clock, ArrowRight, Settings, LayoutGrid } from 'lucide-react';

const ACTIVITY = [
    { icon: <Edit3 className="w-4 h-4 text-white" />, iconBg: 'bg-amber-500', user: 'dsanchez16', action: 'Editó', target: 'Contrato de Afiliación', time: 'HACE 2 MIN' },
    { icon: <UserPlus className="w-4 h-4 text-white" />, iconBg: 'bg-blue-500', user: 'admin', action: 'Creó usuario', target: 'Juan Pérez', time: 'HACE 1 HORA' },
    { icon: <CheckCircle className="w-4 h-4 text-white" />, iconBg: 'bg-rose-500', user: 'lcastro', action: 'Firmó', target: 'Acuerdo KYC_2024', time: 'HACE 3 HORAS' },
    { icon: <FilePlus className="w-4 h-4 text-white" />, iconBg: 'bg-violet-500', user: 'dsanchez16', action: 'Nueva plantilla', target: 'Anexo Prestación V2', time: 'HACE 5 HORAS' },
];

export default function Dashboard() {
    const navigate = useNavigate();

    // Donut chart SVG values
    const total = 48;
    const enviadas = 70;
    const completadas = 20;
    const errores = 10;
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const enviadasDash = (enviadas / 100) * circumference;
    const completadasDash = (completadas / 100) * circumference;
    const erroresDash = (errores / 100) * circumference;

    return (
        <div className="p-8 fade-in">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-[26px] font-bold text-slate-900">Bienvenido, Administrador</h1>
                <p className="text-[14px] text-slate-500 mt-1">Este es el resumen general de todas las actividades.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-5 mb-8">
                <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-center justify-between shadow-sm">
                    <div>
                        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">USUARIOS</p>
                        <p className="text-[32px] font-bold text-slate-900 leading-tight">124</p>
                        <p className="text-[12px] font-semibold text-[#0C9997] mt-1">+12%</p>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-[#E5F5F4] text-[#0C9997] flex items-center justify-center">
                        <Users className="w-5 h-5" />
                    </div>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-center justify-between shadow-sm">
                    <div>
                        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">PLANTILLAS</p>
                        <p className="text-[32px] font-bold text-slate-900 leading-tight">48</p>
                        <p className="text-[12px] font-semibold text-[#0C9997] mt-1">+5</p>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                        <FileText className="w-5 h-5" />
                    </div>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-center justify-between shadow-sm">
                    <div>
                        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">FIRMAS</p>
                        <p className="text-[32px] font-bold text-slate-900 leading-tight">12</p>
                        <p className="text-[12px] font-semibold text-orange-500 mt-1">3 pendientes</p>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
                        <PenTool className="w-5 h-5" />
                    </div>
                </div>
            </div>

            {/* Activity + Donut Chart */}
            <div className="grid grid-cols-3 gap-5 mb-8">
                {/* Activity Feed */}
                <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center">
                            <Clock className="w-4 h-4 text-slate-500 mr-2" />
                            <h2 className="text-[15px] font-bold text-slate-900">Actividad reciente</h2>
                        </div>
                        <button className="text-[12px] font-bold text-[#0C9997] uppercase tracking-wider hover:underline">
                            VER TODO
                        </button>
                    </div>
                    <div className="space-y-0">
                        {ACTIVITY.map((item, idx) => (
                            <div key={idx} className="flex items-start space-x-3 py-3 border-b border-gray-50 last:border-0">
                                <div className={`w-8 h-8 rounded-lg ${item.iconBg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                                    {item.icon}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-[13px] text-slate-700">
                                        <span className="font-bold">{item.user}</span>{' '}{item.action}{' '}
                                        <span className="text-[#0C9997] font-medium">{item.target}</span>
                                    </p>
                                    <p className="text-[11px] text-slate-400 mt-0.5 flex items-center">
                                        <Clock className="w-3 h-3 mr-1" />{item.time}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Donut Chart */}
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                    <div className="flex items-center mb-5">
                        <LayoutGrid className="w-4 h-4 text-slate-500 mr-2" />
                        <h2 className="text-[15px] font-bold text-slate-900">Estado de plantillas</h2>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="relative w-[140px] h-[140px] mb-5">
                            <svg viewBox="0 0 128 128" className="w-full h-full -rotate-90">
                                {/* Background circle */}
                                <circle cx="64" cy="64" r={radius} fill="none" stroke="#f1f5f9" strokeWidth="12" />
                                {/* Enviadas (teal) */}
                                <circle cx="64" cy="64" r={radius} fill="none" stroke="#0C9997" strokeWidth="12"
                                    strokeDasharray={`${enviadasDash} ${circumference}`} strokeDashoffset="0" strokeLinecap="round" />
                                {/* Completadas (orange) - offset after enviadas */}
                                <circle cx="64" cy="64" r={radius} fill="none" stroke="#F97316" strokeWidth="12"
                                    strokeDasharray={`${completadasDash} ${circumference}`} strokeDashoffset={`${-enviadasDash}`} strokeLinecap="round" />
                                {/* Errores (gray) */}
                                <circle cx="64" cy="64" r={radius} fill="none" stroke="#D1D5DB" strokeWidth="12"
                                    strokeDasharray={`${erroresDash} ${circumference}`} strokeDashoffset={`${-(enviadasDash + completadasDash)}`} strokeLinecap="round" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-[28px] font-bold text-slate-900">{total}</span>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">TOTAL</span>
                            </div>
                        </div>
                        <div className="space-y-2 w-full">
                            <div className="flex items-center justify-between text-[13px]">
                                <div className="flex items-center">
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#0C9997] mr-2" />
                                    <span className="text-slate-600">Enviadas</span>
                                </div>
                                <span className="font-bold text-slate-800">{enviadas}%</span>
                            </div>
                            <div className="flex items-center justify-between text-[13px]">
                                <div className="flex items-center">
                                    <div className="w-2.5 h-2.5 rounded-full bg-orange-500 mr-2" />
                                    <span className="text-slate-600">Completadas</span>
                                </div>
                                <span className="font-bold text-slate-800">{completadas}%</span>
                            </div>
                            <div className="flex items-center justify-between text-[13px]">
                                <div className="flex items-center">
                                    <div className="w-2.5 h-2.5 rounded-full bg-gray-300 mr-2" />
                                    <span className="text-slate-600">Errores</span>
                                </div>
                                <span className="font-bold text-slate-800">{errores}%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Shortcut Cards */}
            <div className="grid grid-cols-3 gap-5">
                <button
                    onClick={() => navigate('/usuarios')}
                    className="bg-[#0C9997] rounded-xl p-5 text-left hover:bg-[#0a8785] transition-colors shadow-sm group cursor-pointer"
                >
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-[16px] font-bold text-white mb-1">Lista de usuarios</h3>
                            <p className="text-[12px] text-white/80">Administra los accesos del sistema</p>
                        </div>
                        <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                            <Users className="w-5 h-5 text-white" />
                        </div>
                    </div>
                </button>
                <button
                    onClick={() => navigate('/procesos')}
                    className="bg-white rounded-xl border border-gray-200 p-5 text-left hover:border-[#0C9997] hover:shadow-md transition-all shadow-sm group cursor-pointer"
                >
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-[16px] font-bold text-slate-900 mb-1">Procesos</h3>
                            <p className="text-[12px] text-slate-500">Gestiona y crea nuevos procesos</p>
                        </div>
                        <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center group-hover:bg-[#E5F5F4] transition-colors">
                            <LayoutGrid className="w-5 h-5 text-slate-400 group-hover:text-[#0C9997] transition-colors" />
                        </div>
                    </div>
                </button>
                <button
                    onClick={() => navigate('/seguimiento')}
                    className="bg-white rounded-xl border border-gray-200 p-5 text-left hover:border-[#0C9997] hover:shadow-md transition-all shadow-sm group cursor-pointer"
                >
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-[16px] font-bold text-slate-900 mb-1">Solicitudes</h3>
                            <p className="text-[12px] text-slate-500">Mantente al tanto de los estados de las solicitudes.</p>
                        </div>
                        <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center group-hover:bg-[#E5F5F4] transition-colors">
                            <Settings className="w-5 h-5 text-slate-400 group-hover:text-[#0C9997] transition-colors" />
                        </div>
                    </div>
                </button>
            </div>
        </div>
    );
}
