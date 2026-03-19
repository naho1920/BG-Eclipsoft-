import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Settings, FileText, Mail, Send, Inbox, Upload, ChevronDown, ChevronRight as ChevronRightIcon, X, Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, AlignJustify, Save, UploadCloud, FileIcon, Trash2, Eye, CheckCircle2 } from 'lucide-react';

const MOCK_PLANTILLAS = [
    { id: 1, name: 'Contrato de Afiliación', expanded: false, children: ['Contrato de Afiliación de Comercios a red CNB.doc'] },
    { id: 2, name: 'KYC Proveedor', expanded: false, children: [] },
    { id: 3, name: 'Documento de Identidad', expanded: false, children: [] },
];

const CONTENIDO_CONTRATO_AFILIACION = `CONTRATO DE CORRESPONSALIA NO BANCARIA
 
Conste por el presente instrumento, que suscriben de una parte, el BANCO DE GUAYAQUIL con R.U.C. No. 0190055965001, con domicilio principal en la ciudad de Cuenca; debidamente representado por quien suscribe este documento; parte a la que adelante se podrá denominar como “EL BANCO”; y por  la otra parte, el/la Señor(a/ita) _____________________________, con Cédula/RUC ___________________, con correo electrónico ___________________________________ en calidad de representante legal de ____________________________ (solo en caso de persona jurídica) con RUC ______________________a quien en adelante se podrá denominar simplemente como el “CORRESPONSAL NO BANCARIO”, con domicilio principal en el cantón ________________________ provincia de ______________________.  Los demás generales de ley que corresponden a las partes contratantes (en conjunto las “PARTES”), son de conocimiento de las personas que suscriben el presente instrumento, bajo las siguientes condiciones: I. CLÁUSULA PRIMERA. - DE LAS PARTES. 1.1. El BANCO es una institución del sistema financiero privado, constituido al amparo de las leyes ecuatorianas y cuyo objeto es realizar las operaciones determinadas en el Código Orgánico Monetario y Financiero, el cual según la Resolución No. [*] de la Superintendencia de Bancos, se encuentra autorizado para prestar sus servicios a través de corresponsales no bancarios, conservando la responsabilidad directa frente al cliente y/o usuario que realice transacciones a través de dichos canales. 1.2. El CORRESPONSAL NO BANCARIO, por su parte, declara que tiene como principal actividad __________________________, la misma que desarrolla bajo el nombre comercial de ____________________________, en el establecimiento ubicado en ________________________________________________________________. El CORRESPONSAL NO BANCARIO declara que para el desarrollo de tal actividad cumple con todas las exigencias impuestas en las normas y por las autoridades competentes, incluyendo las de orden municipal y que además cuenta con la infraestructura necesaria para la prestación del servicio de corresponsalía al que se refiere el presente Contrato, bajo las condiciones de seguridad requeridas. II. III. CLÁUSULA SEGUNDA. - DEFINICIONES Para la mejor interpretación de los efectos y alcances del presente Contrato, los términos que a continuación se detallan tendrán el significado que se establece en esta cláusula, salvo que el contexto implique claramente lo contrario, debiéndose considerar que las referencias del singular incluyen el plural y viceversa, y que la mención de un género incluye al otro: 2.1 EL BANCO: Es una institución del sistema financiero privado, constituido al amparo de las leyes ecuatorianas y cuyo objeto es realizar las operaciones determinadas en el Código Orgánico Monetario y Financiero. 2.2. CONTRATO: Es el presente instrumento, sus anexos and posteriores reformas o adendas, que en conjunto conforman el CONTRATO DE CORRESPONSALÍA NO BANCARIA. 2.3. CORRESPONSAL NO BANCARIO: Es la persona natural o jurídica identificada en este CONTRATO, que a través  de instalaciones propias o de terceros ubicadas dentro del país, actúa como canal transaccional autorizado de EL BANCO, bajo la modalidad de corresponsal no bancario, para prestar a los USUARIOS determinados servicios bancarios, misma que cuenta con un establecimiento que cumple con los requisitos señalados en las leyes y demás regulaciones aplicables, así como en las normas internas de EL BANCO. El Corresponsal No Bancario para su funcionamiento estará conectado con EL BANCO, mediante sistemas de transmisión de datos enlazados en línea con la plataforma tecnológica de EL BANCO. 2.4 SERVICIOS y/o TRANSACCIONES: Son las operaciones y/o servicios que EL BANCO brinda a los USUARIOS, de acuerdo con la ley. 2.5 USUARIO: Es la persona natural o jurídica, cliente o no de EL BANCO, que utiliza el canal transaccional ofrecido por el CORRESPONSAL NO BANCARIO para realizar aquellas transacciones permitidas por la ley y el presente CONTRATO. CLÁUSULA TERCERA. - OBJETO DEL CONTRATO. A través de este instrumento EL BANCO, por la interpuesta persona de su representante, y en vista de la calificación previamente concedida, aprueba la incorporación / afiliación del nuevo CORRESPONSAL NO BANCARIO para que, en dicha calidad, facilite 1 a los USUARIOS los SERVICIOS y/o TRANSACCIONES permitidas por la ley y normativa que rigen para el sistema financiero, de conformidad con este CONTRATO. El CORRESPONSAL NO BANCARIO podrá entregar documentación e información relacionada con los SERVICIOS y/o TRANSACCIONES previstos en la normatividad vigente, incluyendo aquella relativa a la apertura de cuentas corrientes, de ahorros y depósitos a plazo, así como la relacionada con solicitudes de crédito. Así mismo, el corresponsal no bancario podrá promover y publicitar los SERVICIOS y/o TRANSACCIONES previstos en este contrato. 3.1. En el presente caso los SERVICIOS y/o TRANSACCIONES que EL BANCO autoriza que sean efectivamente implementados y prestados por el CORRESPONSAL NO BANCARIO, así como los cupos y límites por cada TRANSACCIÓN, serán los detallados en el ANEXO 1. 3.2 Los SERVICIOS y/o TRANSACCIONES podrán modificarse según reformas a la ley y normativa pertinentes o a las políticas y planes de desarrollo tecnológico de EL BANCO, lo que será comunicado por escrito al CORRESPONSAL NO BANCARIO, por alguno de los medios previstos y aceptados en este CONTRATO. Es facultad de EL BANCO, ampliar o restringir los SERVICIOS y/o TRANSACCIONES autorizados al CORRESPONSAL NO BANCARIO que constan en el ANEXO 1, lo que desde ya acepta expresamente el CORRESPONSAL NO BANCARIO. 3.3 Se aclara además que EL BANCO brindará los SERVICIOS y/o TRANSACCIONES a través del CORRESPONSAL NO BANCARIO bajo su entera y exclusiva responsabilidad, debiendo por ende responder frente a los USUARIOS por los SERVICIOS y/o TRANSACCIONES prestados. Para ello se han identificado los riesgos asociados y se han establecido las medidas de mitigación, conforme se indica en la siguiente cláusula CUARTA 3.4 El BANCO podrá contratar con otras personas jurídicas autorizadas y que posean los medios tecnológicos requeridos, la operación necesaria para el enlace con el CORRESPONSAL NO BANCARIO, sin que ello lo exima de la responsabilidad directa para con los USUARIOS o con las entidades de control. IV. V. CLÁUSULA CUARTA.- DE LOS RIESGOS ASOCIADOS Y MEDIDAS DE MITIGACIÓN. EL BANCO brindará los SERVICIOS y/o TRANSACCIONES a través del CORRESPONSAL NO BANCARIO bajo su entera y exclusiva responsabilidad, debiendo por ende responder frente a los USUARIOS por los SERVICIOS y/o TRANSACCIONES prestados. Para ello se han identificado los riesgos asociados y ha establecido las medidas de mitigación, incluyendo los relacionados con lavado de activos, para lo cual EL BANCO ha definido un esquema de límites transaccionales y monitoreo transaccional para la prevención del lavado de activos y fraudes hacia los clientes finales del servicio, así como el control de cupos transaccionales,  de acuerdo a lo establecido en el Anexo 1 y capacitaciones relacionadas con el riesgo de lavado de activos y financiamiento al terrorismo. No obstante, será obligación del CORRESPONSAL NO BANCARIO responder frente a EL BANCO, por aquellos riesgos asociados a su actuación. El CORRESPONSAL NO BANCARIO es responsable frente al EL BANCO por el manejo de efectivo que reciba producto de los SERVICIOS y/o TRANSACCIONES, para lo cual se debe mantener un cupo inicial a ser analizado de acuerdo con la capacidad de cada negocio, que permita a los participantes resarcirse de una pérdida o fraude efectuado.  El CORRESPONSAL NO BANCARIO debe custodiar adecuadamente la infraestructura física, equipos, hardware, software, sistemas de comunicaciones, equipos electrónicos y/o terminales utilizados para la prestación del servicio y es responsable frente al EL BANCO ante los daños y/o perjuicios que se les hubieren ocasionado por el descuido o negligencia en su conservación o manejo. El CORRESPONSAL NO BANCARIO autoriza al EL BANCO para que, en caso de que se inicien en su contra investigaciones vinculadas con las actividades relacionadas al lavado de activos y financiamiento del terrorismo y para los demás casos determinados en la legislación ecuatoriana, pueda proporcionar a las autoridades judiciales competentes, así como la Superintendencia de Bancos y a la Unidad de Análisis Financiero y Económico UAFE, las informaciones que estos demanden. CLÁUSULA QUINTA. - REGISTRO DE OPERACIONES Y FONDO DE OPERACIÓN. 5.1 El CORRESPONSAL NO BANCARIO deberá procesar los SERVICIOS y/o TRANSACCIONES únicamente a través de los equipos electrónicos entregados para el efecto, que están conectados en línea con EL BANCO y son los detallados en el 2 ANEXO 3 de este CONTRATO. Los SERVICIOS y/o TRANSACCIONES que soliciten los USUARIOS se deberán llevar a cabo de conformidad con las instrucciones que imparta EL BANCO.  5.2 EL CORRESPONSAL NO BANCARIO deberá contar con saldo disponible en la plataforma del BANCO para poder realizar los SERVICIOS y/o TRANSACCIONES correspondientes. El incumplimiento a esta disposición, se entenderá como causal de terminación del CONTRATO.  VI. CLÁUSULA SEXTA. - OBLIGACIONES DEL BANCO. 6.1 Proporcionar al CORRESPONSAL NO BANCARIO las terminales transaccionales para la prestación y realización de los SERVICIOS y/o.`;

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
    const [company, setCompany] = useState('Banco de Guayaquil');
    const [area, setArea] = useState('');
    const [areaOpen, setAreaOpen] = useState(false);
    const [selectedPlantillas, setSelectedPlantillas] = useState([1]);
    const [expandedPlantilla, setExpandedPlantilla] = useState(1);
    const [gerente, setGerente] = useState('');

    // Preview Drawer State
    const [showPreviewDrawer, setShowPreviewDrawer] = useState(false);
    const [previewContent, setPreviewContent] = useState('');
    const [previewTitle, setPreviewTitle] = useState('');

    // Feedback Toast State
    const [localToast, setLocalToast] = useState({ visible: false, message: '', title: '' });

    const showLocalToast = (title, message) => {
        setLocalToast({ visible: true, title, message });
        setTimeout(() => setLocalToast({ visible: false, message: '', title: '' }), 3000);
    };

    // Email Envío modal
    const [showEmailModal, setShowEmailModal] = useState(false);
    const [emailContent] = useState(
        `Hola, {{nombre_apellido}}

Esperamos que estés teniendo un excelente día.

Te contactamos desde Banco de Guayaquil para informarte que tenemos un documento pendiente de tu firma electrónica relacionado con {{razon}} . Este paso es indispensable para completar tu solicitud con éxito.

¿Cómo realizar la firma? Solo debes hacer clic en el siguiente botón, el cual te llevará a nuestra plataforma segura:

[Botón: Firmar Documento Aquí] (Vínculo: {{url}})

Si tienes alguna duda, puedes comunicarte con tu asesor asignado o llamarnos al (04) 230-5000.

Saludos cordiales, Equipo de Servicios Digitales Banco de Guayaquil`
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

Gracias por confiar en Banco de Guayaquil`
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
        varSpan.className = 'inline-flex items-center bg-[#FCEBF4] text-[#D2006E] text-[12px] font-semibold px-2 py-0.5 rounded-md mx-1 border border-[#B2DFDB]';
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
                            <div className="w-10 h-10 bg-[#FCEBF4] text-[#D2006E] rounded-lg flex items-center justify-center mr-4">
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
                                <button className="px-3 py-1.5 bg-[#D2006E] text-white text-[12px] font-semibold rounded-lg flex items-center hover:bg-[#A80058] transition-colors">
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
                                        <span className="mr-1.5 text-[#D2006E]">::</span> {v.label} <span className="ml-1.5 text-gray-400">⋮</span>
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
                                    dangerouslySetInnerHTML={{ __html: content.replace(/\{\{(\w+)\}\}/g, '<span class="inline-flex items-center bg-[#FCEBF4] text-[#D2006E] text-[12px] font-semibold px-2 py-0.5 rounded-md mx-1 border border-[#B2DFDB]" contenteditable="false">{{$1}}</span>') }}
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
                                            <div className="w-9 h-9 bg-[#D2006E] rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
                                                BG
                                            </div>
                                            <div>
                                                <div className="text-[13px] font-bold text-slate-800">Banco de Guayaquil</div>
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
                            className="px-6 py-2.5 bg-[#D2006E] hover:bg-[#A80058] text-white text-[13px] font-semibold rounded-lg flex items-center shadow-sm transition-colors"
                        >
                            Guardar plantilla <Save className="w-4 h-4 ml-2" />
                        </button>
                    </div>
                </div >
            </div >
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

                <img src="/Logoheader.png" alt="Banco de Guayaquil" className="h-[28px] object-contain" />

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
                                <div className="w-7 h-7 rounded-lg bg-[#FCEBF4] text-[#D2006E] flex items-center justify-center mr-3">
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
                                                <option>Banco de Guayaquil</option>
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
                                <div className="w-7 h-7 rounded-lg bg-[#FCEBF4] text-[#D2006E] flex items-center justify-center mr-3">
                                    <FileText className="w-4 h-4" />
                                </div>
                                <h2 className="text-[16px] font-bold text-slate-900">Vinculación de Plantillas</h2>
                            </div>

                            <label className="block text-[13px] font-medium text-slate-600 mb-3">Seleccionar Plantillas</label>

                            <div className="space-y-0 border border-gray-200 rounded-lg overflow-hidden">
                                {MOCK_PLANTILLAS.map((plantilla) => (
                                    <div key={plantilla.id}>
                                        <div className={`w-full flex items-center justify-between px-4 py-3 text-[14px] border-b border-gray-100 last:border-b-0 transition-colors
                                            ${selectedPlantillas.includes(plantilla.id) ? 'bg-gray-50' : 'bg-white hover:bg-gray-50'}`}>
                                            <div
                                                className="flex-1 flex items-center cursor-pointer"
                                                onClick={() => {
                                                    togglePlantilla(plantilla.id);
                                                    setExpandedPlantilla(expandedPlantilla === plantilla.id ? null : plantilla.id);
                                                }}
                                            >
                                                <span className="text-slate-700 font-medium">{plantilla.name}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setPreviewTitle(plantilla.name);
                                                        setPreviewContent(plantilla.name === 'Contrato de Afiliación' ? CONTENIDO_CONTRATO_AFILIACION : 'Vista previa no disponible para este documento.');
                                                        setShowPreviewDrawer(true);
                                                    }}
                                                    className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-white rounded-md transition-all sm:opacity-0 group-hover:opacity-100"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                {plantilla.children.length > 0 && (
                                                    <ChevronDown
                                                        onClick={() => setExpandedPlantilla(expandedPlantilla === plantilla.id ? null : plantilla.id)}
                                                        className={`w-4 h-4 text-gray-400 transition-transform cursor-pointer ${expandedPlantilla === plantilla.id ? 'rotate-180' : ''}`}
                                                    />
                                                )}
                                            </div>
                                        </div>
                                        {expandedPlantilla === plantilla.id && plantilla.children.length > 0 && (
                                            <div className="bg-gray-50 border-b border-gray-100">
                                                {plantilla.children.map((child, idx) => (
                                                    <div key={idx} className="px-8 py-2.5 flex items-center justify-between group/item">
                                                        <div className="text-[13px] text-primary-600 font-medium border-l-2 border-primary-500 pl-3">
                                                            {child}
                                                        </div>
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                setPreviewTitle(child);
                                                                setPreviewContent(child.includes('CNB.doc') ? CONTENIDO_CONTRATO_AFILIACION : 'Vista previa no disponible para este documento.');
                                                                setShowPreviewDrawer(true);
                                                            }}
                                                            className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-white rounded-md transition-all opacity-0 group-hover/item:opacity-100"
                                                        >
                                                            <Eye className="w-4 h-4" />
                                                        </button>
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
                                <div className="w-7 h-7 rounded-lg bg-[#FCEBF4] text-[#D2006E] flex items-center justify-center mr-3">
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
                                        <div className="w-9 h-9 bg-[#FCEBF4] text-[#D2006E] rounded-lg flex items-center justify-center mr-3">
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
                                        <div className="w-9 h-9 bg-[#FCEBF4] text-[#D2006E] rounded-lg flex items-center justify-center mr-3">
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
                                        <div className="w-9 h-9 bg-[#FCEBF4] text-[#D2006E] rounded-lg flex items-center justify-center mr-3">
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
                            onClick={() => navigate('/procesos', {
                                state: {
                                    showSuccessToast: true,
                                    toastMessage: 'Proceso creado con éxito',
                                    processName: processName
                                }
                            })}
                            className="px-6 py-2.5 bg-[#D2006E] hover:bg-[#A80058] text-white text-[13px] font-semibold rounded-lg flex items-center shadow-sm transition-colors"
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
                        <p className="mb-2">Te contactamos desde <strong>Banco de Guayaquil</strong> para informarte que tenemos un documento pendiente de tu firma electrónica. Este paso es indispensable para completar tu solicitud con éxito.</p>
                        <ul className="list-disc pl-4 mb-2">
                            <li>Documento: <strong>Contrato de Afiliación de Comercios a</strong></li>
                        </ul>
                        <p className="mb-2">¿Cómo realizar la firma? Solo debes hacer clic en el siguiente botón, el cual te llevará a nuestra plataforma segura:</p>
                        <p className="mb-3">
                            <a href="#" className="text-primary-600 underline text-[11px] break-all">https://bancobolivariano-onb.id4ec.com/requestId=67d08cfac433a054-ca3729ae</a>
                        </p>
                        <p className="mb-2">Si tienes alguna duda, puedes comunicarte con tu asesor asignado o llamarnos al (04) 230-5000.</p>
                        <p className="text-slate-500">Saludos cordiales, Equipo de Servicios Digitales Banco de Guayaquil</p>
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
                        <p className="text-slate-500">Gracias por confiar en Banco de Guayaquil</p>
                    </>
                ),
            })}

            {/* Carga de Anexos Modal */}
            {showAnexosModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-xl w-[560px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                        {/* Modal Header */}
                        <div className="p-6 flex items-start justify-between border-b border-gray-100">
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-[#FCEBF4] text-[#D2006E] rounded-lg flex items-center justify-center mr-4">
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
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileSelect}
                                    className="hidden"
                                    accept=".pdf"
                                    multiple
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
                                onClick={() => {
                                    setShowAnexosModal(false);
                                    showLocalToast('Éxito', 'Anexos cargados con éxito');
                                }}
                                className="px-6 py-2.5 bg-[#D2006E] hover:bg-[#A80058] text-white text-[13px] font-semibold rounded-lg flex items-center shadow-sm transition-colors"
                            >
                                Guardar Anexos <Save className="w-4 h-4 ml-2" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Local Toast Component */}
            {localToast.visible && (
                <div className="fixed bottom-6 right-6 z-[200] animate-in slide-in-from-bottom-5 duration-300">
                    <div className="bg-[#F3F8E9] border border-[#385A10] rounded-lg shadow-lg flex items-start p-4 w-[360px]">
                        <div className="shrink-0 mr-3">
                            <div className="w-6 h-6 rounded-full border-2 border-[#385A10] flex items-center justify-center text-[#385A10]">
                                <CheckCircle2 className="w-4 h-4 stroke-[3]" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-[15px] font-bold text-[#1a2f08] mb-1 leading-tight">{localToast.title}</h3>
                            <p className="text-[13px] text-[#55694c] leading-snug">
                                {localToast.message}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Document Preview Drawer */}
            {showPreviewDrawer && (
                <div className="fixed inset-0 z-[100] flex justify-end overflow-hidden">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/35 transition-opacity duration-300"
                        onClick={() => setShowPreviewDrawer(false)}
                    />

                    {/* Drawer Content */}
                    <div className="relative w-[790px] bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
                        {/* Header */}
                        <div className="px-10 py-6 flex items-center justify-between border-b border-gray-100 shrink-0">
                            <div className="flex items-center space-x-3">
                                <h2 className="text-[18px] font-bold text-slate-900">{previewTitle}</h2>
                                <span className="px-3 py-1 border border-[#D2006E] text-[#071E40] text-[12px] font-medium rounded-full">
                                    12 Páginas
                                </span>
                            </div>
                            <button
                                onClick={() => setShowPreviewDrawer(false)}
                                className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Scrollable Document Area */}
                        <div className="flex-1 overflow-y-auto bg-[#F1F5F9] p-8 custom-scrollbar">
                            <div className="max-w-[678px] mx-auto space-y-4 pb-12">
                                <div className="bg-white border border-[#ABABAB] rounded-[14px] p-8 shadow-sm min-h-[877px]">
                                    <div className="text-[14px] text-black text-justify whitespace-pre-wrap font-montserrat leading-[1.5]">
                                        {previewContent}
                                    </div>
                                </div>
                                <div className="bg-white border border-[#ABABAB] rounded-[14px] p-8 shadow-sm h-[877px] flex items-center justify-center">
                                    <p className="text-gray-400 italic">Páginas adicionales...</p>
                                </div>
                            </div>
                        </div>

                        {/* Custom Scrollbar CSS */}
                        <style dangerouslySetInnerHTML={{
                            __html: `
                            .custom-scrollbar::-webkit-scrollbar {
                                width: 5px;
                            }
                            .custom-scrollbar::-webkit-scrollbar-track {
                                background: #ececec;
                                border-radius: 47px;
                            }
                            .custom-scrollbar::-webkit-scrollbar-thumb {
                                background: #d9d9d9;
                                border-radius: 47px;
                            }
                        `}} />
                    </div>
                </div>
            )}
        </div>
    );
}
