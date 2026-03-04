import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Settings, FileText, Mail, Send, Inbox, Upload, ChevronDown, ChevronRight as ChevronRightIcon, X, Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, AlignJustify, Save, UploadCloud, FileIcon, Trash2 } from 'lucide-react';

const MOCK_PLANTILLAS = [
    { id: 1, name: 'Contrato de Afiliación', expanded: false, children: ['Contrato de Afiliación de Comercios a red CNB.doc'] },
    { id: 2, name: 'KYC Proveedor', expanded: false, children: [] },
    { id: 3, name: 'Documento de Identidad', expanded: false, children: [] },
];

const VARIABLES = [
    { id: 'logo', label: 'Logo' },
    { id: 'nombre', label: 'Nombre' },
    { id: 'otp', label: 'OTP' },
    { id: 'url', label: 'URL' },
    { id: 'razon', label: 'Razon' },
];

export default function CrearProceso() {
    const navigate = useNavigate();
    const [processName, setProcessName] = useState('');
    const [company, setCompany] = useState('Banco Bolivariano');
    const [area, setArea] = useState('');
    const [areaOpen, setAreaOpen] = useState(false);
    const [selectedPlantillas, setSelectedPlantillas] = useState([1]);
    const [expandedPlantilla, setExpandedPlantilla] = useState(1);
    const [gerente, setGerente] = useState('');

    // Email Envío modal
    const [showEmailModal, setShowEmailModal] = useState(false);
    const [emailContent] = useState(
        `Hola, {{nombre_apellido}}

Esperamos que estés teniendo un excelente día.

Te contactamos desde Banco Bolivariano para informarte que tenemos un documento pendiente de tu firma electrónica relacionado con {{razon}} . Este paso es indispensable para completar tu solicitud con éxito.

¿Cómo realizar la firma? Solo debes hacer clic en el siguiente botón, el cual te llevará a nuestra plataforma segura:

[Botón: Firmar Documento Aquí] (Vínculo: {{url}})

Si tienes alguna duda, puedes comunicarte con tu asesor asignado o llamarnos al (04) 230-5000.

Saludos cordiales, Equipo de Servicios Digitales Banco Bolivariano`
    );
    const emailEditorRef = useRef(null);

    // Email Recepción modal
    const [showReceptionModal, setShowReceptionModal] = useState(false);
    const [receptionContent] = useState(
        `Hola, {{nombre_apellido}}

Te confirmamos que el proceso de firma electrónica para {{razon}} se ha completado de forma exitosa.

¿Qué sucede ahora?
Nuestro equipo validará la documentación y, en un plazo máximo de 1h , recibirás una notificación con la activación final de tu servicio.

Puedes descargar una copia de tu documento firmado para tus archivos personales aquí:

{{url}}

Gracias por confiar en Banco Bolivariano`
    );
    const receptionEditorRef = useRef(null);

    // Carga de anexos modal
    const [showAnexosModal, setShowAnexosModal] = useState(false);
    const [anexos, setAnexos] = useState([]);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    const areas = ['R.R.H.H.', 'Financiero', 'Legal', 'Ventas', 'Operaciones'];

    const togglePlantilla = (id) => {
        if (selectedPlantillas.includes(id)) {
            setSelectedPlantillas(selectedPlantillas.filter(p => p !== id));
        } else {
            setSelectedPlantillas([...selectedPlantillas, id]);
        }
    };

    const insertVariable = (varLabel, editorRef) => {
        const editor = editorRef.current;
        if (!editor) return;
        editor.focus();
        const selection = window.getSelection();
        if (!selection.rangeCount) return;
        const range = selection.getRangeAt(0);

        const varSpan = document.createElement('span');
        varSpan.className = 'inline-flex items-center bg-[#E5F5F4] text-[#0C9997] text-[12px] font-semibold px-2 py-0.5 rounded-md mx-1 border border-[#B2DFDB]';
        varSpan.contentEditable = 'false';
        varSpan.textContent = `{{${varLabel.toLowerCase()}}}`;

        range.insertNode(varSpan);
        range.setStartAfter(varSpan);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
    };

    const formatFileSize = (bytes) => {
        if (bytes < 1024) return bytes + ' b';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' kb';
        return (bytes / (1024 * 1024)).toFixed(2) + ' mb';
    };

    const handleFileDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files).filter(f => f.type === 'application/pdf');
        if (files.length > 0) {
            setAnexos(prev => [...prev, ...files.map(f => ({ name: f.name, size: f.size, id: Date.now() + Math.random() }))]);
        }
    };

    const handleFileSelect = (e) => {
        const files = Array.from(e.target.files).filter(f => f.type === 'application/pdf');
        if (files.length > 0) {
            setAnexos(prev => [...prev, ...files.map(f => ({ name: f.name, size: f.size, id: Date.now() + Math.random() }))]);
        }
        e.target.value = '';
    };

    const removeAnexo = (id) => {
        setAnexos(prev => prev.filter(a => a.id !== id));
    };

    // Reusable email editor modal
    const renderEmailModal = ({ show, onClose, title, subtitle, editorRef, content, previewBody }) => {
        if (!show) return null;
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                <div className="bg-white rounded-xl w-[950px] max-h-[90vh] shadow-2xl flex flex-col overflow-hidden">
                    {/* Modal Header */}
                    <div className="p-6 border-b border-gray-100 flex items-start justify-between">
                        <div className="flex items-center">
                            <div className="w-10 h-10 bg-[#E5F5F4] text-[#0C9997] rounded-lg flex items-center justify-center mr-4">
                                <Send className="w-5 h-5" />
                            </div>
                            <div>
                                <h2 className="text-[18px] font-bold text-slate-900">{title}</h2>
                                <p className="text-[13px] text-slate-500">{subtitle}</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Modal Body */}
                    <div className="flex flex-1 overflow-hidden">
                        {/* Editor */}
                        <div className="flex-1 flex flex-col border-r border-gray-100">
                            {/* Toolbar */}
                            <div className="px-6 py-3 border-b border-gray-100 flex items-center gap-2 flex-wrap">
                                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                                    <button className="p-2 hover:bg-gray-50 transition-colors"><Bold className="w-4 h-4 text-slate-600" /></button>
                                    <button className="p-2 hover:bg-gray-50 transition-colors"><Italic className="w-4 h-4 text-slate-600" /></button>
                                    <button className="p-2 hover:bg-gray-50 transition-colors"><Underline className="w-4 h-4 text-slate-600" /></button>
                                </div>
                                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                                    <button className="p-2 hover:bg-gray-50 transition-colors"><AlignLeft className="w-4 h-4 text-slate-600" /></button>
                                    <button className="p-2 hover:bg-gray-50 transition-colors"><AlignCenter className="w-4 h-4 text-slate-600" /></button>
                                    <button className="p-2 hover:bg-gray-50 transition-colors"><AlignRight className="w-4 h-4 text-slate-600" /></button>
                                    <button className="p-2 hover:bg-gray-50 transition-colors"><AlignJustify className="w-4 h-4 text-slate-600" /></button>
                                </div>
                                <select className="text-[12px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-slate-600">
                                    <option>Inter (Sans Serif)</option>
                                </select>
                                <select className="text-[12px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-slate-600 w-16">
                                    <option>12</option>
                                    <option>14</option>
                                    <option>16</option>
                                </select>
                                <button className="px-3 py-1.5 bg-[#0C9997] text-white text-[12px] font-semibold rounded-lg flex items-center hover:bg-[#0a8785] transition-colors">
                                    Insertar Variable <ChevronDown className="w-3 h-3 ml-1" />
                                </button>
                            </div>

                            {/* Variables */}
                            <div className="px-6 py-3 border-b border-gray-100 flex flex-wrap gap-2">
                                {VARIABLES.map((v) => (
                                    <button
                                        key={v.id}
                                        onClick={() => insertVariable(v.label, editorRef)}
                                        className="inline-flex items-center px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-[12px] font-semibold text-slate-600 hover:bg-gray-100 hover:border-gray-300 transition-all cursor-pointer"
                                    >
                                        <span className="mr-1.5 text-[#0C9997]">::</span> {v.label} <span className="ml-1.5 text-gray-400">⋮</span>
                                    </button>
                                ))}
                            </div>

                            {/* Editor Area */}
                            <div className="flex-1 p-6 overflow-auto">
                                <div
                                    ref={editorRef}
                                    contentEditable
                                    suppressContentEditableWarning
                                    className="min-h-[300px] text-[14px] text-slate-700 leading-relaxed whitespace-pre-wrap outline-none focus:outline-none"
                                    dangerouslySetInnerHTML={{ __html: content.replace(/\{\{(\w+)\}\}/g, '<span class="inline-flex items-center bg-[#E5F5F4] text-[#0C9997] text-[12px] font-semibold px-2 py-0.5 rounded-md mx-1 border border-[#B2DFDB]" contenteditable="false">{{$1}}</span>') }}
                                />
                            </div>
                        </div>

                        {/* Preview */}
                        <div className="w-[360px] bg-gray-50 flex flex-col overflow-auto">
                            <div className="p-5">
                                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                    {/* Email header preview */}
                                    <div className="p-4 border-b border-gray-100">
                                        <div className="flex items-center mb-3">
                                            <div className="w-9 h-9 bg-[#0C9997] rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
                                                BB
                                            </div>
                                            <div>
                                                <div className="text-[13px] font-bold text-slate-800">Banco bolivariano</div>
                                                <div className="text-[11px] text-slate-400">&lt;no-reply@bancobolivariano.com&gt;</div>
                                            </div>
                                        </div>
                                        <div className="text-[11px] text-slate-400 uppercase tracking-wide">
                                            <span className="font-semibold">Asunto:</span> <span className="text-slate-700 font-bold normal-case">Firma de contrato</span>
                                        </div>
                                    </div>

                                    {/* Email body preview */}
                                    <div className="p-4 text-[12px] text-slate-600 leading-relaxed">
                                        {previewBody}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Modal Footer */}
                    <div className="p-5 border-t border-gray-100 flex justify-end space-x-3">
                        <button
                            onClick={onClose}
                            className="px-6 py-2.5 text-[13px] font-semibold text-slate-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={onClose}
                            className="px-6 py-2.5 bg-[#0C9997] hover:bg-[#0a8785] text-white text-[13px] font-semibold rounded-lg flex items-center shadow-sm transition-colors"
                        >
                            Guardar plantilla <Save className="w-4 h-4 ml-2" />
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Top Bar */}
            <div className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
                <button
                    onClick={() => navigate('/procesos')}
                    className="flex items-center text-[13px] font-medium text-slate-600 hover:text-slate-900 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Regresar
                </button>

                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-white border border-gray-200 rounded flex items-center justify-center shrink-0">
                        <span className="text-[#18AFA3] font-bold text-sm font-serif">B<span className="text-[#0e786f]">B</span></span>
                    </div>
                    <span className="font-bold text-[16px] text-slate-800">Banco Bolivariano</span>
                </div>

                <div className="flex items-center space-x-3">
                    <div className="h-8 w-8 rounded-full bg-primary-600 text-white flex items-center justify-center font-semibold text-sm">
                        M
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-text-main">Miguel Manrique</span>
                        <span className="text-xs text-text-muted">miguel@gmail.com</span>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-[1100px] mx-auto py-10 px-8">
                <h1 className="text-[26px] font-bold text-slate-900 mb-2">Crear Nuevo Proceso Automático</h1>
                <p className="text-[14px] text-slate-500 mb-10">Complete los pasos para crear un nuevo perfil de acceso.</p>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-3 space-y-8">
                        {/* Información general */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <div className="flex items-center mb-5">
                                <div className="w-7 h-7 rounded-lg bg-[#E5F5F4] text-[#0C9997] flex items-center justify-center mr-3">
                                    <Settings className="w-4 h-4" />
                                </div>
                                <h2 className="text-[16px] font-bold text-slate-900">Información general</h2>
                            </div>

                            <div className="space-y-5">
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-600 mb-2">Nombre del Proceso</label>
                                    <input
                                        type="text"
                                        placeholder="Ej. Proceso de Contratacion..."
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                        value={processName}
                                        onChange={(e) => setProcessName(e.target.value)}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-[13px] font-medium text-slate-600 mb-2">Compañía</label>
                                        <div className="relative">
                                            <select
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] appearance-none bg-white cursor-pointer focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                                value={company}
                                                onChange={(e) => setCompany(e.target.value)}
                                            >
                                                <option>Banco Bolivariano</option>
                                            </select>
                                            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[13px] font-medium text-slate-600 mb-2">Área</label>
                                        <div className="relative">
                                            <button
                                                onClick={() => setAreaOpen(!areaOpen)}
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] text-left bg-white flex items-center justify-between cursor-pointer focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                            >
                                                <span className={area ? 'text-slate-800' : 'text-gray-400'}>{area || 'Seleccione un área'}</span>
                                                <ChevronDown className="w-4 h-4 text-gray-400" />
                                            </button>
                                            {areaOpen && (
                                                <div className="absolute top-full left-0 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 py-1">
                                                    {areas.map((a) => (
                                                        <button
                                                            key={a}
                                                            onClick={() => { setArea(a); setAreaOpen(false); }}
                                                            className="w-full text-left px-4 py-2.5 text-[14px] text-slate-700 hover:bg-gray-50 transition-colors"
                                                        >
                                                            {a}
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Vinculación de Plantillas */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <div className="flex items-center mb-5">
                                <div className="w-7 h-7 rounded-lg bg-[#E5F5F4] text-[#0C9997] flex items-center justify-center mr-3">
                                    <FileText className="w-4 h-4" />
                                </div>
                                <h2 className="text-[16px] font-bold text-slate-900">Vinculación de Plantillas</h2>
                            </div>

                            <label className="block text-[13px] font-medium text-slate-600 mb-3">Seleccionar Plantillas</label>

                            <div className="space-y-0 border border-gray-200 rounded-lg overflow-hidden">
                                {MOCK_PLANTILLAS.map((plantilla) => (
                                    <div key={plantilla.id}>
                                        <button
                                            onClick={() => {
                                                togglePlantilla(plantilla.id);
                                                setExpandedPlantilla(expandedPlantilla === plantilla.id ? null : plantilla.id);
                                            }}
                                            className={`w-full flex items-center justify-between px-4 py-3 text-[14px] border-b border-gray-100 last:border-b-0 transition-colors
                                                ${selectedPlantillas.includes(plantilla.id) ? 'bg-gray-50' : 'bg-white hover:bg-gray-50'}`}
                                        >
                                            <span className="text-slate-700 font-medium">{plantilla.name}</span>
                                            {plantilla.children.length > 0 && (
                                                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${expandedPlantilla === plantilla.id ? 'rotate-180' : ''}`} />
                                            )}
                                        </button>
                                        {expandedPlantilla === plantilla.id && plantilla.children.length > 0 && (
                                            <div className="bg-gray-50 border-b border-gray-100">
                                                {plantilla.children.map((child, idx) => (
                                                    <div key={idx} className="px-8 py-2.5 text-[13px] text-primary-600 font-medium border-l-2 border-primary-500 ml-4">
                                                        {child}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Comunicación */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <div className="flex items-center mb-2">
                                <div className="w-7 h-7 rounded-lg bg-[#E5F5F4] text-[#0C9997] flex items-center justify-center mr-3">
                                    <Mail className="w-4 h-4" />
                                </div>
                                <h2 className="text-[16px] font-bold text-slate-900">Comunicación</h2>
                            </div>
                            <p className="text-[12px] text-slate-500 mb-5 pl-10">Configure los correos automáticos que el sistema enviará al iniciar y finalizar este proceso.</p>

                            <div className="space-y-3">
                                {/* Plantilla Envío */}
                                <button
                                    onClick={() => setShowEmailModal(true)}
                                    className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-primary-300 hover:bg-gray-50 transition-all group"
                                >
                                    <div className="flex items-center">
                                        <div className="w-9 h-9 bg-[#E5F5F4] text-[#0C9997] rounded-lg flex items-center justify-center mr-3">
                                            <Send className="w-4 h-4" />
                                        </div>
                                        <div className="text-left">
                                            <div className="text-[14px] font-semibold text-slate-800">Plantilla Envío</div>
                                            <div className="text-[11px] text-slate-400">Correo de salida</div>
                                        </div>
                                    </div>
                                    <ChevronRightIcon className="w-4 h-4 text-gray-300 group-hover:text-primary-500 transition-colors" />
                                </button>

                                {/* Plantilla Recepción */}
                                <button
                                    onClick={() => setShowReceptionModal(true)}
                                    className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-primary-300 hover:bg-gray-50 transition-all group"
                                >
                                    <div className="flex items-center">
                                        <div className="w-9 h-9 bg-[#E5F5F4] text-[#0C9997] rounded-lg flex items-center justify-center mr-3">
                                            <Inbox className="w-4 h-4" />
                                        </div>
                                        <div className="text-left">
                                            <div className="text-[14px] font-semibold text-slate-800">Plantilla Recepción</div>
                                            <div className="text-[11px] text-slate-400">Correo de entrada</div>
                                        </div>
                                    </div>
                                    <ChevronRightIcon className="w-4 h-4 text-gray-300 group-hover:text-primary-500 transition-colors" />
                                </button>

                                {/* Carga de anexos */}
                                <button
                                    onClick={() => setShowAnexosModal(true)}
                                    className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-primary-300 hover:bg-gray-50 transition-all group"
                                >
                                    <div className="flex items-center">
                                        <div className="w-9 h-9 bg-[#E5F5F4] text-[#0C9997] rounded-lg flex items-center justify-center mr-3">
                                            <Upload className="w-4 h-4" />
                                        </div>
                                        <div className="text-left">
                                            <div className="text-[14px] font-semibold text-slate-800">Carga de anexos</div>
                                            <div className="text-[11px] text-slate-400">Sube los anexos necesarios</div>
                                        </div>
                                    </div>
                                    <ChevronRightIcon className="w-4 h-4 text-gray-300 group-hover:text-primary-500 transition-colors" />
                                </button>
                            </div>
                        </div>

                        {/* Gerente Asignado */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <label className="block text-[13px] font-medium text-slate-600 mb-2">Usuario Gerente Asignado</label>
                            <div className="relative">
                                <select
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] appearance-none bg-white cursor-pointer focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                    value={gerente}
                                    onChange={(e) => setGerente(e.target.value)}
                                >
                                    <option value="">Seleccione un gerente</option>
                                    <option value="miguel">Miguel Manrique</option>
                                    <option value="ana">Ana Valmera</option>
                                </select>
                                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Actions */}
                <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-200">
                    <button
                        onClick={() => navigate('/procesos')}
                        className="flex items-center text-[13px] font-medium text-slate-500 hover:text-slate-800 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Atrás
                    </button>
                    <div className="flex space-x-3">
                        <button
                            onClick={() => navigate('/procesos')}
                            className="px-6 py-2.5 text-[13px] font-semibold text-slate-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={() => navigate('/procesos')}
                            className="px-6 py-2.5 bg-[#0C9997] hover:bg-[#0a8785] text-white text-[13px] font-semibold rounded-lg flex items-center shadow-sm transition-colors"
                        >
                            Crear proceso <ArrowRight className="w-4 h-4 ml-2" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Email Envío Modal */}
            {renderEmailModal({
                show: showEmailModal,
                onClose: () => setShowEmailModal(false),
                title: 'Editar plantilla de correo envío',
                subtitle: 'Diseñe el mensaje que recibirá el usuario automáticamente.',
                editorRef: emailEditorRef,
                content: emailContent,
                previewBody: (
                    <>
                        <p className="mb-2">Hola, <strong>Nombre de usuario</strong></p>
                        <p className="mb-2">Esperamos que estés teniendo un excelente día.</p>
                        <p className="mb-2">Te contactamos desde <strong>Banco Bolivariano</strong> para informarte que tenemos un documento pendiente de tu firma electrónica. Este paso es indispensable para completar tu solicitud con éxito.</p>
                        <ul className="list-disc pl-4 mb-2">
                            <li>Documento: <strong>Contrato de Afiliación de Comercios a</strong></li>
                        </ul>
                        <p className="mb-2">¿Cómo realizar la firma? Solo debes hacer clic en el siguiente botón, el cual te llevará a nuestra plataforma segura:</p>
                        <p className="mb-3">
                            <a href="#" className="text-primary-600 underline text-[11px] break-all">https://bancobolivariano-onb.id4ec.com/requestId=67d08cfac433a054-ca3729ae</a>
                        </p>
                        <p className="mb-2">Si tienes alguna duda, puedes comunicarte con tu asesor asignado o llamarnos al (04) 230-5000.</p>
                        <p className="text-slate-500">Saludos cordiales, Equipo de Servicios Digitales Banco Bolivariano</p>
                    </>
                ),
            })}

            {/* Email Recepción Modal */}
            {renderEmailModal({
                show: showReceptionModal,
                onClose: () => setShowReceptionModal(false),
                title: 'Editar plantilla de correo recepción',
                subtitle: 'Diseñe el mensaje que recibirá el usuario automáticamente.',
                editorRef: receptionEditorRef,
                content: receptionContent,
                previewBody: (
                    <>
                        <p className="mb-2">Hola, <strong>Nombre de usuario</strong></p>
                        <p className="mb-2">Te confirmamos que el proceso de firma electrónica para <strong>Contrato de Afiliación de Comercios a red CNB</strong> se ha completado de forma exitosa.</p>
                        <p className="mb-2 font-semibold text-slate-700">¿Qué sucede ahora?</p>
                        <p className="mb-2">Nuestro equipo validará la documentación y, en un plazo máximo de 1h, recibirás una notificación con la activación final de tu servicio.</p>
                        <p className="mb-2">Puedes descargar una copia de tu documento firmado para tus archivos personales aquí:</p>
                        <p className="mb-3">
                            <a href="#" className="text-primary-600 underline text-[11px] break-all">https://bancobolivariano-onb.id4ec.com/requestId=67d08cfac433a054-ca3729ae</a>
                        </p>
                        <p className="text-slate-500">Gracias por confiar en Banco Bolivariano</p>
                    </>
                ),
            })}

            {/* Carga de Anexos Modal */}
            {showAnexosModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-xl w-[560px] shadow-2xl overflow-hidden">
                        {/* Modal Header */}
                        <div className="p-6 flex items-start justify-between border-b border-gray-100">
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-[#E5F5F4] text-[#0C9997] rounded-lg flex items-center justify-center mr-4">
                                    <Upload className="w-5 h-5" />
                                </div>
                                <h2 className="text-[18px] font-bold text-slate-900">Carga de anexos</h2>
                            </div>
                            <button
                                onClick={() => setShowAnexosModal(false)}
                                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6">
                            <div className="text-center mb-2">
                                <h3 className="text-[15px] font-bold text-slate-800">Carga de anexos</h3>
                                <p className="text-[13px] text-slate-500">Sube los anexos vinculados a este proceso.</p>
                            </div>

                            {/* Drag & Drop Zone */}
                            <div
                                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                onDragLeave={() => setIsDragging(false)}
                                onDrop={handleFileDrop}
                                onClick={() => fileInputRef.current?.click()}
                                className={`mt-4 border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all
                                    ${isDragging ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-gray-400 bg-white'}`}
                            >
                                <UploadCloud className={`w-10 h-10 mb-3 ${isDragging ? 'text-primary-500' : 'text-gray-400'}`} />
                                <p className="text-[14px] font-semibold text-slate-700">Arrastra y suelta / o dale clic</p>
                                <p className="text-[12px] text-slate-400 mt-1">Archivos permitidos pdf</p>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept=".pdf"
                                    multiple
                                    className="hidden"
                                    onChange={handleFileSelect}
                                />
                            </div>

                            {/* Uploaded Files */}
                            {anexos.length > 0 && (
                                <div className="mt-4 space-y-2">
                                    {anexos.map((file) => (
                                        <div
                                            key={file.id}
                                            className="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-gray-50"
                                        >
                                            <div className="flex items-center">
                                                <div className="w-8 h-8 bg-white rounded-lg border border-gray-200 flex items-center justify-center mr-3">
                                                    <FileIcon className="w-4 h-4 text-slate-400" />
                                                </div>
                                                <div>
                                                    <span className="text-[13px] font-medium text-slate-700">{file.name}</span>
                                                    <span className="text-[11px] text-slate-400 ml-2">{formatFileSize(file.size)}</span>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => removeAnexo(file.id)}
                                                className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center justify-center transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Modal Footer */}
                        <div className="p-5 border-t border-gray-100 flex justify-end space-x-3">
                            <button
                                onClick={() => setShowAnexosModal(false)}
                                className="px-6 py-2.5 text-[13px] font-semibold text-slate-600 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={() => setShowAnexosModal(false)}
                                className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-[13px] font-semibold rounded-lg flex items-center shadow-sm transition-colors"
                            >
                                Guardar <Save className="w-4 h-4 ml-2" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
