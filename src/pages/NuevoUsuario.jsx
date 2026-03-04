import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, User, Eye, EyeOff, Image, Upload, UploadCloud, Link2, FolderOpen, X, Save, Check } from 'lucide-react';

const PROCESS_OPTIONS = [
    'Aprobación de Contratos',
    'Envio Acta de Reunión',
    'Contrato de Afiliación',
    'KYC Proveedor',
    'Gestión de Pagos',
    'Onboarding',
];

export default function NuevoUsuario() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);

    // Step 1 - Cuenta
    const [username, setUsername] = useState('');
    const [rol, setRol] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [profileImage, setProfileImage] = useState(null);
    const [isGerencia, setIsGerencia] = useState(false);
    const profileInputRef = useRef(null);

    // Step 2 - Datos Personales
    const [tipoIdentificacion, setTipoIdentificacion] = useState('');
    const [numIdentificacion, setNumIdentificacion] = useState('');
    const [nombres, setNombres] = useState('');
    const [apellidos, setApellidos] = useState('');
    const [correoElectronico, setCorreoElectronico] = useState('');
    const [empresaAsignada, setEmpresaAsignada] = useState('');
    const [tipoPersona, setTipoPersona] = useState('');
    const [firmaFile, setFirmaFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const firmaInputRef = useRef(null);

    // Step 3 - Permisos
    const [selectedProcesses, setSelectedProcesses] = useState([]);
    const [processDropdownOpen, setProcessDropdownOpen] = useState(false);

    const roles = ['Administrador', 'Gerente', 'Operador', 'Visualizador'];
    const tiposId = ['Cédula', 'RUC', 'Pasaporte'];
    const empresas = ['Banco Bolivariano', 'Corp. Favorita', 'Holcim Ecuador'];
    const tiposPersona = ['Natural', 'Jurídica'];

    const handleProfileSelect = (e) => {
        if (e.target.files[0]) setProfileImage(e.target.files[0]);
    };

    const handleFirmaDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files);
        if (files.length > 0) setFirmaFile(files[0]);
    };

    const handleFirmaSelect = (e) => {
        if (e.target.files[0]) setFirmaFile(e.target.files[0]);
        e.target.value = '';
    };

    const addProcess = (proc) => {
        if (!selectedProcesses.includes(proc)) {
            setSelectedProcesses([...selectedProcesses, proc]);
        }
        setProcessDropdownOpen(false);
    };

    const removeProcess = (proc) => {
        setSelectedProcesses(selectedProcesses.filter(p => p !== proc));
    };

    const handleGuardarUsuario = () => {
        navigate('/usuarios', {
            state: {
                newUser: {
                    id: Date.now(),
                    name: nombres ? `${nombres} ${apellidos}`.trim() : username,
                    email: correoElectronico || 'correo@gmail.com',
                    razonSocial: tipoPersona === 'Jurídica' ? 'Persona jurídica' : 'Persona natural',
                    identificacion: numIdentificacion || '0000000000',
                    status: 'Activo',
                },
                showToast: true,
                toastMessage: 'Se añadió con éxito el nuevo usuario.',
            },
        });
    };

    const steps = [
        { num: 1, label: 'CUENTA', icon: <User className="w-4 h-4" /> },
        { num: 2, label: 'DATOS PERSONALES', icon: <Image className="w-4 h-4" /> },
        { num: 3, label: 'PERMISOS', icon: <FolderOpen className="w-4 h-4" /> },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Top Bar */}
            <div className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
                <button
                    onClick={() => navigate('/usuarios')}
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
                    <div className="h-8 w-8 rounded-full bg-primary-600 text-white flex items-center justify-center font-semibold text-sm">M</div>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-text-main">Miguel Manrique</span>
                        <span className="text-xs text-text-muted">miguel@gmail.com</span>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-[900px] mx-auto py-10 px-8">
                <h1 className="text-[26px] font-bold text-slate-900 mb-2">Nuevo Usuario</h1>
                <p className="text-[14px] text-slate-500 mb-8">Complete los pasos para crear un nuevo perfil de acceso.</p>

                {/* Stepper */}
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mb-8">
                    <div className="flex items-center justify-between px-4">
                        {steps.map((s, idx) => (
                            <React.Fragment key={s.num}>
                                <div className="flex flex-col items-center">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm transition-all
                                        ${step > s.num ? 'bg-[#0C9997]' : step === s.num ? 'bg-[#0C9997]' : 'bg-gray-300'}`}>
                                        {step > s.num ? <Check className="w-5 h-5" /> : s.icon}
                                    </div>
                                    <span className={`text-[11px] font-bold mt-2 uppercase tracking-wider
                                        ${step >= s.num ? 'text-slate-800' : 'text-gray-400'}`}>
                                        {s.label}
                                    </span>
                                </div>
                                {idx < steps.length - 1 && (
                                    <div className={`flex-1 h-[3px] mx-4 rounded-full transition-all ${step > s.num ? 'bg-[#0C9997]' : 'bg-gray-200'}`} />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                {/* Step Content */}
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mb-8">
                    <div className="flex items-center mb-6">
                        <div className="w-6 h-6 rounded-full bg-[#E5F5F4] text-[#0C9997] flex items-center justify-center mr-3">
                            <Link2 className="w-3.5 h-3.5" />
                        </div>
                        <h2 className="text-[16px] font-bold text-slate-900">Credenciales de Acceso</h2>
                    </div>

                    {/* ====== STEP 1: CUENTA ====== */}
                    {step === 1 && (
                        <div className="space-y-5 fade-in">
                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-600 mb-2">Nombre de Usuario</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Colocar nombre de usuario"
                                            className="w-full px-4 py-2.5 pr-10 border border-gray-300 rounded-lg text-[14px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                        />
                                        <User className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-600 mb-2">Rol Asignado</label>
                                    <div className="relative">
                                        <select
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] appearance-none bg-white cursor-pointer focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                            value={rol}
                                            onChange={(e) => setRol(e.target.value)}
                                        >
                                            <option value="">Seleccionar el Tipo de Usuario</option>
                                            {roles.map(r => <option key={r}>{r}</option>)}
                                        </select>
                                        <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-600 mb-2">Contraseña</label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            placeholder="Colocar contraseña"
                                            className="w-full px-4 py-2.5 pr-10 border border-gray-300 rounded-lg text-[14px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        >
                                            {showPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-600 mb-2">Imagen de Perfil</label>
                                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                                        <div
                                            onClick={() => profileInputRef.current?.click()}
                                            className="w-10 h-10 bg-gray-100 flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors flex-shrink-0"
                                        >
                                            <Image className="w-4 h-4 text-gray-400" />
                                        </div>
                                        <span className="flex-1 px-3 text-[14px] text-gray-400 truncate">
                                            {profileImage ? profileImage.name : 'Seleccionar imagen...'}
                                        </span>
                                        <button
                                            onClick={() => profileInputRef.current?.click()}
                                            className="px-3 py-2.5 text-gray-400 hover:text-gray-600"
                                        >
                                            <Upload className="w-4 h-4" />
                                        </button>
                                        <input
                                            ref={profileInputRef}
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={handleProfileSelect}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-600 mb-2">Confirmar contraseña</label>
                                    <div className="relative">
                                        <input
                                            type={showConfirmPassword ? 'text' : 'password'}
                                            placeholder="Colocar contraseña"
                                            className="w-full px-4 py-2.5 pr-10 border border-gray-300 rounded-lg text-[14px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        >
                                            {showConfirmPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>
                                <div className="flex items-end pb-1">
                                    <label className="flex items-center cursor-pointer select-none">
                                        <input
                                            type="checkbox"
                                            checked={isGerencia}
                                            onChange={(e) => setIsGerencia(e.target.checked)}
                                            className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 mr-3 cursor-pointer"
                                        />
                                        <span className="text-[14px] text-slate-700">Usuario de gerencia</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ====== STEP 2: DATOS PERSONALES ====== */}
                    {step === 2 && (
                        <div className="space-y-5 fade-in">
                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-600 mb-2">Tipo identificación</label>
                                    <div className="relative">
                                        <select
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] appearance-none bg-white cursor-pointer focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                            value={tipoIdentificacion}
                                            onChange={(e) => setTipoIdentificacion(e.target.value)}
                                        >
                                            <option value="">Seleccionar tipo de identificación</option>
                                            {tiposId.map(t => <option key={t}>{t}</option>)}
                                        </select>
                                        <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-600 mb-2">Número de identificación</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Colocar nro de identificación"
                                            className="w-full px-4 py-2.5 pr-10 border border-gray-300 rounded-lg text-[14px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                            value={numIdentificacion}
                                            onChange={(e) => setNumIdentificacion(e.target.value)}
                                        />
                                        <Image className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-600 mb-2">Nombres</label>
                                    <input
                                        type="text"
                                        placeholder="Nombres completos"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                        value={nombres}
                                        onChange={(e) => setNombres(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-600 mb-2">Apellidos</label>
                                    <input
                                        type="text"
                                        placeholder="Apellidos completos"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                        value={apellidos}
                                        onChange={(e) => setApellidos(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[13px] font-medium text-slate-600 mb-2">Correo electrónico</label>
                                <input
                                    type="email"
                                    placeholder="Correo electrónico"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                    value={correoElectronico}
                                    onChange={(e) => setCorreoElectronico(e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-600 mb-2">Empresa asignada</label>
                                    <div className="relative">
                                        <select
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] appearance-none bg-white cursor-pointer focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                            value={empresaAsignada}
                                            onChange={(e) => setEmpresaAsignada(e.target.value)}
                                        >
                                            <option value="">Seleccionar empresa</option>
                                            {empresas.map(e => <option key={e}>{e}</option>)}
                                        </select>
                                        <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-600 mb-2">Tipo de Persona</label>
                                    <div className="relative">
                                        <select
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] appearance-none bg-white cursor-pointer focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                            value={tipoPersona}
                                            onChange={(e) => setTipoPersona(e.target.value)}
                                        >
                                            <option value="">Seleccionar tipo de persona</option>
                                            {tiposPersona.map(t => <option key={t}>{t}</option>)}
                                        </select>
                                        <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    </div>
                                </div>
                            </div>

                            {/* Firma drag & drop */}
                            <div
                                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                onDragLeave={() => setIsDragging(false)}
                                onDrop={handleFirmaDrop}
                                onClick={() => firmaInputRef.current?.click()}
                                className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all
                                    ${isDragging ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-gray-400 bg-white'}`}
                            >
                                <UploadCloud className={`w-8 h-8 mb-2 ${isDragging ? 'text-primary-500' : 'text-gray-400'}`} />
                                <p className="text-[14px] font-semibold text-slate-700">
                                    {firmaFile ? firmaFile.name : 'Arrastra y suelta / o dale clic'}
                                </p>
                                <p className="text-[12px] text-slate-400 mt-1">Carga archivo p2p de firma</p>
                                <input
                                    ref={firmaInputRef}
                                    type="file"
                                    className="hidden"
                                    onChange={handleFirmaSelect}
                                />
                            </div>
                        </div>
                    )}

                    {/* ====== STEP 3: PERMISOS ====== */}
                    {step === 3 && (
                        <div className="fade-in">
                            <div className="rounded-xl bg-gray-50 border border-gray-200 p-8 flex flex-col items-center">
                                <div className="w-14 h-14 bg-[#E5F5F4] rounded-xl flex items-center justify-center mb-4">
                                    <FolderOpen className="w-7 h-7 text-[#0C9997]" />
                                </div>
                                <h3 className="text-[16px] font-bold text-slate-800 mb-1">Permisos</h3>
                                <p className="text-[13px] text-slate-500 text-center max-w-md mb-6">Seleccione los procesos específicos a los que este usuario tendrá acceso de gestión.</p>

                                {/* Process selector */}
                                <div className="w-full max-w-md relative mb-4">
                                    <button
                                        onClick={() => setProcessDropdownOpen(!processDropdownOpen)}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] text-left bg-white flex items-center justify-between cursor-pointer focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                                    >
                                        <span className="text-gray-400">Seleccione proceso</span>
                                        <ChevronDown className="w-4 h-4 text-gray-400" />
                                    </button>
                                    {processDropdownOpen && (
                                        <div className="absolute top-full left-0 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 py-1 max-h-48 overflow-auto">
                                            {PROCESS_OPTIONS.filter(p => !selectedProcesses.includes(p)).map((p) => (
                                                <button
                                                    key={p}
                                                    onClick={() => addProcess(p)}
                                                    className="w-full text-left px-4 py-2.5 text-[14px] text-slate-700 hover:bg-gray-50 transition-colors"
                                                >
                                                    {p}
                                                </button>
                                            ))}
                                            {PROCESS_OPTIONS.filter(p => !selectedProcesses.includes(p)).length === 0 && (
                                                <div className="px-4 py-2.5 text-[13px] text-slate-400 italic">Todos los procesos han sido seleccionados</div>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Selected process chips */}
                                {selectedProcesses.length > 0 && (
                                    <div className="flex flex-wrap gap-2 justify-center">
                                        {selectedProcesses.map((proc) => (
                                            <span
                                                key={proc}
                                                className="inline-flex items-center px-4 py-2 bg-[#0C9997] text-white text-[13px] font-medium rounded-full"
                                            >
                                                {proc}
                                                <button
                                                    onClick={() => removeProcess(proc)}
                                                    className="ml-2 hover:bg-white/20 rounded-full p-0.5 transition-colors"
                                                >
                                                    <X className="w-3.5 h-3.5" />
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Bottom Actions */}
                <div className="flex items-center justify-between pt-2">
                    <button
                        onClick={() => step > 1 ? setStep(step - 1) : navigate('/usuarios')}
                        className="flex items-center text-[13px] font-medium text-slate-500 hover:text-slate-800 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Atrás
                    </button>
                    <div className="flex space-x-3">
                        <button
                            onClick={() => navigate('/usuarios')}
                            className="px-6 py-2.5 text-[13px] font-semibold text-slate-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            Cancelar
                        </button>

                        {step < 3 ? (
                            <button
                                onClick={() => setStep(step + 1)}
                                className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-[13px] font-semibold rounded-lg flex items-center shadow-sm transition-colors"
                            >
                                Siguiente <ArrowRight className="w-4 h-4 ml-2" />
                            </button>
                        ) : (
                            <button
                                onClick={handleGuardarUsuario}
                                className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-[13px] font-semibold rounded-lg flex items-center shadow-sm transition-colors"
                            >
                                Guardar usuario <Save className="w-4 h-4 ml-2" />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
