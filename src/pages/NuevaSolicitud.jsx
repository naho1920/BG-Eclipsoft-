import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, Plus, Edit2, Trash2, UploadCloud, Download, CheckCircle, Save, Link2, FileIcon } from 'lucide-react';

export default function NuevaSolicitud() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('manual');

    // Shared selectors
    const [company, setCompany] = useState('Banco Bolivariano');
    const [area, setArea] = useState('');
    const [areaOpen, setAreaOpen] = useState(false);
    const [proceso, setProceso] = useState('Contrato de Afiliación de Comercios a red CNB');

    // Manual: Firmante form
    const [identificacion, setIdentificacion] = useState('');
    const [direccion, setDireccion] = useState('');
    const [correo, setCorreo] = useState('');
    const [celular, setCelular] = useState('');
    const [firmantes, setFirmantes] = useState([]);
    const [editingIdx, setEditingIdx] = useState(null);

    // CSV upload
    const [csvFile, setCsvFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [csvProcessed, setCsvProcessed] = useState(false);
    const [csvRecordCount, setCsvRecordCount] = useState(0);
    const csvInputRef = useRef(null);

    const areas = ['R.R.H.H.', 'Financiero', 'Legal', 'Ventas', 'Operaciones'];
    const procesos = ['Contrato de Afiliación de Comercios a red CNB', 'Envio Acta de Reunión', 'Contrato de Servicios'];

    const addFirmante = () => {
        if (!identificacion.trim()) return;
        const newFirmante = {
            id: Date.now(),
            identificacion,
            direccion,
            correo,
            celular,
            name: correo ? correo.split('@')[0] : `Firmante ${firmantes.length + 1}`,
        };

        if (editingIdx !== null) {
            const updated = [...firmantes];
            updated[editingIdx] = { ...updated[editingIdx], ...newFirmante };
            setFirmantes(updated);
            setEditingIdx(null);
        } else {
            setFirmantes([...firmantes, newFirmante]);
        }
        setIdentificacion('');
        setDireccion('');
        setCorreo('');
        setCelular('');
    };

    const editFirmante = (idx) => {
        const f = firmantes[idx];
        setIdentificacion(f.identificacion);
        setDireccion(f.direccion);
        setCorreo(f.correo);
        setCelular(f.celular);
        setEditingIdx(idx);
    };

    const removeFirmante = (idx) => {
        setFirmantes(firmantes.filter((_, i) => i !== idx));
        if (editingIdx === idx) {
            setEditingIdx(null);
            setIdentificacion('');
            setDireccion('');
            setCorreo('');
            setCelular('');
        }
    };

    const handleCsvDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files).filter(f => f.name.endsWith('.csv') || f.name.endsWith('.xlsx') || f.name.endsWith('.xls'));
        if (files.length > 0) {
            setCsvFile(files[0]);
            setCsvProcessed(false);
        }
    };

    const handleCsvSelect = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            setCsvFile(files[0]);
            setCsvProcessed(false);
        }
        e.target.value = '';
    };

    const handleDownloadTemplate = () => {
        // Generate a sample CSV template
        const headers = 'Identificacion,Nombre,Apellido,Correo,Celular,Direccion';
        const sampleRows = [
            '0924454085,Juan,Perez,juan@email.com,0991234567,Av. 9 de Octubre',
            '0703685669,Maria,Lopez,maria@email.com,0997654321,Calle Chile',
        ];
        const csvContent = [headers, ...sampleRows].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'plantilla_carga_masiva.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    const handleProcessCsv = () => {
        if (!csvFile) return;
        // Simulate processing
        const randomCount = Math.floor(Math.random() * 80) + 10;
        setCsvRecordCount(randomCount);
        setCsvProcessed(true);
    };

    const formatFileSize = (bytes) => {
        if (!bytes) return '00.21 kb';
        if (bytes < 1024) return bytes + ' b';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' kb';
        return (bytes / (1024 * 1024)).toFixed(2) + ' mb';
    };

    const handleEnviarSolicitud = () => {
        const now = new Date();
        const fecha = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.000`;

        let firmanteName = 'Usuario';
        if (activeTab === 'manual' && firmantes.length > 0) {
            firmanteName = firmantes[0].name.toUpperCase();
        } else if (activeTab === 'csv' && csvFile) {
            firmanteName = 'CARGA MASIVA';
        }

        const newSolicitud = {
            secuencia: String(Math.floor(Math.random() * 9000000) + 1000000),
            grupo: 'Banco Bo.',
            compania: 'Banco Bo.',
            proceso: proceso.length > 20 ? proceso.substring(0, 20) + '...' : proceso,
            identificacion: activeTab === 'manual' && firmantes.length > 0 ? firmantes[0].identificacion : '0000000000',
            firmante: firmanteName,
            estado: 'En espera',
            fecha,
        };

        navigate('/seguimiento', {
            state: {
                newSolicitud,
                showToast: true,
                toastTitle: 'Solicitud creada',
                toastMessage: `Se envió una solicitud de firma al usuario "${firmanteName}".`,
            },
        });
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Top Bar */}
            <div className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
                <button
                    onClick={() => navigate('/')}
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
            <div className="max-w-[900px] mx-auto py-10 px-8">
                <h1 className="text-[26px] font-bold text-slate-900 mb-2">Crear solicitud</h1>
                <p className="text-[14px] text-slate-500 mb-6">Defina la organización y el proceso.</p>

                {/* Tabs */}
                <div className="flex border-b border-gray-200 mb-8">
                    <button
                        onClick={() => setActiveTab('manual')}
                        className={`px-4 py-3 text-[14px] font-medium transition-colors relative
                            ${activeTab === 'manual' ? 'text-slate-900' : 'text-gray-400 hover:text-slate-600'}`}
                    >
                        Carga Manual
                        {activeTab === 'manual' && <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#0C9997] rounded-t-full" />}
                    </button>
                    <button
                        onClick={() => setActiveTab('csv')}
                        className={`px-4 py-3 text-[14px] font-medium transition-colors relative ml-2
                            ${activeTab === 'csv' ? 'text-slate-900' : 'text-gray-400 hover:text-slate-600'}`}
                    >
                        Carga desde excel
                        {activeTab === 'csv' && <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#0C9997] rounded-t-full" />}
                    </button>
                </div>

                {/* ============ MANUAL TAB ============ */}
                {activeTab === 'manual' && (
                    <div className="space-y-8 fade-in">
                        {/* Carga manual section */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <div className="flex items-center mb-6">
                                <div className="w-6 h-6 rounded-full bg-[#E5F5F4] text-[#0C9997] flex items-center justify-center mr-3">
                                    <Link2 className="w-3.5 h-3.5" />
                                </div>
                                <h2 className="text-[16px] font-bold text-slate-900">Carga manual</h2>
                            </div>

                            <div className="space-y-5">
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

                                <div>
                                    <label className="block text-[13px] font-medium text-slate-600 mb-2">Proceso</label>
                                    <div className="relative">
                                        <select
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] appearance-none bg-white cursor-pointer focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                            value={proceso}
                                            onChange={(e) => setProceso(e.target.value)}
                                        >
                                            {procesos.map((p) => (
                                                <option key={p}>{p}</option>
                                            ))}
                                        </select>
                                        <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Firmante section */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <div className="flex items-center mb-6">
                                <div className="w-6 h-6 rounded-full bg-[#E5F5F4] text-[#0C9997] flex items-center justify-center mr-3">
                                    <Link2 className="w-3.5 h-3.5" />
                                </div>
                                <h2 className="text-[16px] font-bold text-slate-900">Firmante</h2>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                                {/* Form */}
                                <div className="lg:col-span-3 space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-[13px] font-medium text-slate-600 mb-2">Identificación</label>
                                            <input
                                                type="text"
                                                placeholder="Colocar nro. de identificación"
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                                value={identificacion}
                                                onChange={(e) => setIdentificacion(e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[13px] font-medium text-slate-600 mb-2">Dirección</label>
                                            <input
                                                type="text"
                                                placeholder="Colocar dirección"
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                                value={direccion}
                                                onChange={(e) => setDireccion(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-[13px] font-medium text-slate-600 mb-2">Correo electrónico</label>
                                            <input
                                                type="email"
                                                placeholder="Colocar correo electrónico"
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                                value={correo}
                                                onChange={(e) => setCorreo(e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[13px] font-medium text-slate-600 mb-2">Nro. de celular</label>
                                            <input
                                                type="text"
                                                placeholder="00000000000"
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                                value={celular}
                                                onChange={(e) => setCelular(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    <button
                                        onClick={addFirmante}
                                        className="mt-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-[13px] font-semibold rounded-lg flex items-center transition-colors"
                                    >
                                        <Plus className="w-4 h-4 mr-2" />
                                        {editingIdx !== null ? 'Actualizar firmante' : 'Agregar a la lista'}
                                    </button>
                                </div>

                                {/* Firmantes List */}
                                <div className="lg:col-span-2">
                                    <div className="border border-[#0C9997] rounded-xl p-4 h-full min-h-[180px]">
                                        <h3 className="text-[14px] font-bold text-slate-800 mb-3">
                                            Lista de firmantes ({firmantes.length})
                                        </h3>
                                        {firmantes.length === 0 ? (
                                            <p className="text-[12px] text-slate-400 italic">No hay firmantes agregados.</p>
                                        ) : (
                                            <div className="space-y-2">
                                                {firmantes.map((f, idx) => (
                                                    <div key={f.id} className="flex items-center justify-between py-1.5">
                                                        <span className="text-[13px] text-slate-700 font-medium">{f.name || f.identificacion}</span>
                                                        <div className="flex space-x-1">
                                                            <button
                                                                onClick={() => editFirmante(idx)}
                                                                className="text-gray-400 hover:text-slate-600 p-1 transition-colors"
                                                            >
                                                                <Edit2 className="w-3.5 h-3.5" />
                                                            </button>
                                                            <button
                                                                onClick={() => removeFirmante(idx)}
                                                                className="text-gray-400 hover:text-red-600 p-1 transition-colors"
                                                            >
                                                                <Trash2 className="w-3.5 h-3.5" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ============ CSV TAB ============ */}
                {activeTab === 'csv' && (
                    <div className="space-y-8 fade-in">
                        {/* Selectors */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <div className="flex items-center mb-6">
                                <div className="w-6 h-6 rounded-full bg-[#E5F5F4] text-[#0C9997] flex items-center justify-center mr-3">
                                    <Link2 className="w-3.5 h-3.5" />
                                </div>
                                <h2 className="text-[16px] font-bold text-slate-900">Carga desde excel</h2>
                            </div>

                            <div className="space-y-5">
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
                                            <select
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] appearance-none bg-white cursor-pointer focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                                value={area}
                                                onChange={(e) => setArea(e.target.value)}
                                            >
                                                <option value="">Seleccione un área</option>
                                                {areas.map((a) => (
                                                    <option key={a}>{a}</option>
                                                ))}
                                            </select>
                                            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[13px] font-medium text-slate-600 mb-2">Proceso</label>
                                    <div className="relative">
                                        <select
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] appearance-none bg-white cursor-pointer focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                            value={proceso}
                                            onChange={(e) => setProceso(e.target.value)}
                                        >
                                            {procesos.map((p) => (
                                                <option key={p}>{p}</option>
                                            ))}
                                        </select>
                                        <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* CSV Upload */}
                        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center">
                                    <div className="w-6 h-6 rounded-full bg-[#E5F5F4] text-[#0C9997] flex items-center justify-center mr-3">
                                        <Link2 className="w-3.5 h-3.5" />
                                    </div>
                                    <h2 className="text-[16px] font-bold text-slate-900">Carga tu CSV</h2>
                                </div>
                                <button
                                    onClick={handleDownloadTemplate}
                                    className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-[13px] font-medium text-slate-600 hover:bg-gray-50 transition-colors"
                                >
                                    Descargar plantilla de excel <Download className="w-4 h-4 ml-2" />
                                </button>
                            </div>

                            <div className="rounded-xl bg-gray-50 border border-gray-200 p-8">
                                <div className="text-center mb-4">
                                    <h3 className="text-[16px] font-bold text-slate-800 mb-1">Carga masiva</h3>
                                    <p className="text-[13px] text-slate-500">Selecciona el tipo de compañía, área y tipo de proceso, para descargar la plantilla y luego cargar tu CSV.</p>
                                </div>

                                {/* Uploaded file */}
                                {csvFile && (
                                    <div className="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-white mb-4">
                                        <div className="flex items-center">
                                            <div className="w-8 h-8 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center mr-3">
                                                <FileIcon className="w-4 h-4 text-slate-400" />
                                            </div>
                                            <div>
                                                <span className="text-[13px] font-medium text-slate-700">{csvFile.name}</span>
                                                <span className="text-[11px] text-slate-400 ml-2">{formatFileSize(csvFile.size)}</span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => { setCsvFile(null); setCsvProcessed(false); }}
                                            className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center justify-center transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                )}

                                {/* Success feedback */}
                                {csvProcessed && (
                                    <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 border border-green-200 mb-4">
                                        <div className="flex items-center">
                                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-3">
                                                <CheckCircle className="w-5 h-5 text-green-600" />
                                            </div>
                                            <span className="text-[14px] font-semibold text-green-800">Registro exitosos</span>
                                        </div>
                                        <span className="text-[28px] font-bold text-green-600">{csvRecordCount}</span>
                                    </div>
                                )}

                                {/* Drop zone */}
                                {!csvFile && (
                                    <div
                                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                        onDragLeave={() => setIsDragging(false)}
                                        onDrop={handleCsvDrop}
                                        onClick={() => csvInputRef.current?.click()}
                                        className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all mb-5
                                            ${isDragging ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-gray-400 bg-white'}`}
                                    >
                                        <UploadCloud className={`w-10 h-10 mb-3 ${isDragging ? 'text-primary-500' : 'text-gray-400'}`} />
                                        <p className="text-[14px] font-semibold text-slate-700">Arrastra y suelta / o dale clic</p>
                                        <p className="text-[12px] text-slate-400 mt-1">Carga archivo csv</p>
                                        <input
                                            ref={csvInputRef}
                                            type="file"
                                            accept=".csv,.xlsx,.xls"
                                            className="hidden"
                                            onChange={handleCsvSelect}
                                        />
                                    </div>
                                )}

                                <div className="flex justify-center">
                                    <button
                                        onClick={handleProcessCsv}
                                        disabled={!csvFile}
                                        className={`flex items-center px-5 py-2.5 border border-gray-300 rounded-lg text-[13px] font-medium transition-colors
                                            ${csvFile ? 'text-slate-600 hover:bg-white cursor-pointer' : 'text-gray-300 cursor-not-allowed'}`}
                                    >
                                        Progresar excel <CheckCircle className="w-4 h-4 ml-2" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Bottom Actions */}
                <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-200">
                    <button
                        onClick={() => navigate('/')}
                        className="flex items-center text-[13px] font-medium text-slate-500 hover:text-slate-800 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Atrás
                    </button>
                    <div className="flex space-x-3">
                        <button
                            onClick={() => navigate('/')}
                            className="px-6 py-2.5 text-[13px] font-semibold text-slate-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={handleEnviarSolicitud}
                            className="px-6 py-2.5 bg-[#0C9997] hover:bg-[#0a8785] text-white text-[13px] font-semibold rounded-lg flex items-center shadow-sm transition-colors"
                        >
                            Enviar solicitud <ArrowRight className="w-4 h-4 ml-2" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
