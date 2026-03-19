import React, { useState, useRef } from 'react';
import { ArrowLeft, Eye, MoreVertical, GripVertical, Plus, PenTool, Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, Type, ChevronDown, Save, Edit2, Trash2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const INITIAL_VARIABLES = [
    { id: 'var-1', content: '{{nombre_apellido}}', label: 'Nombre y Apellido' },
    { id: 'var-2', content: '{{DNI}}', label: 'DNI / Documento' },
];

const SIGNATURE_BLOCKS = [
    { id: 'sig-1', content: '[Firma del cliente]', label: 'Firma del cliente' },
    { id: 'sig-2', content: '[Firma del Gerente]', label: 'Firma del Gerente' },
];

export default function EditorPlantilla() {
    const navigate = useNavigate();
    const textEditorRef = useRef(null);
    const documentRef = useRef(null);

    // States
    const [variables, setVariables] = useState(INITIAL_VARIABLES);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Modal Form States
    const [newVarName, setNewVarName] = useState('');
    const [newVarDesc, setNewVarDesc] = useState('');
    const [newVarOrder, setNewVarOrder] = useState('');
    const [newVarIsSignature, setNewVarIsSignature] = useState('no');
    const [newVarSignerOption, setNewVarSignerOption] = useState('');
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [editingVarId, setEditingVarId] = useState(null);

    // Document Title State
    const [documentTitle, setDocumentTitle] = useState('Contrato Estándar');
    const [isEditingTitle, setIsEditingTitle] = useState(false);

    // Preview State
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [previewContent, setPreviewContent] = useState('');

    // Make sure we focus the editor occasionally if needed
    const focusEditor = () => {
        if (textEditorRef.current) {
            textEditorRef.current.focus();
        }
    };

    const handleOpenPreview = () => {
        if (documentRef.current) {
            setPreviewContent(documentRef.current.innerHTML);
            setIsPreviewOpen(true);
        }
    };

    const handleDragStart = (e, item, isSignature = false) => {
        // Native HTML5 Drag and Drop: 
        // We construct a styled HTML span block that looks exactly like our variables.
        // We set contenteditable="false" on the pill so the user can't type inside the variable pill itself,
        // but can type around it.
        const bgColor = isSignature ? '#0f172a' : '#A80058'; // Use dark gray for signatures, brand color for variables

        const htmlPayload = `<span class="inline-flex items-center text-white pl-2 pr-1 py-1 rounded shadow-sm text-[12px] font-medium mx-1 align-baseline cursor-default select-none transition-all" style="background-color: ${bgColor};" contenteditable="false" data-id="${item.id}">${item.content}<span class="delete-var-btn ml-1 px-1 cursor-pointer text-white/70 hover:text-white rounded-full hover:bg-white/20 inline-flex items-center justify-center font-bold" title="Eliminar variable">&times;</span></span>&nbsp;`;

        e.dataTransfer.setData('text/html', htmlPayload);
        e.dataTransfer.setData('text/plain', item.content);
        e.dataTransfer.effectAllowed = 'copy';
    };

    const closeModal = () => {
        setNewVarName('');
        setNewVarDesc('');
        setNewVarOrder('');
        setNewVarIsSignature('no');
        setEditingVarId(null);
        setIsModalOpen(false);
    };

    const handleSaveVariable = () => {
        if (!newVarName) return;

        const formattedContent = `{{${newVarName.replace(/\\s+/g, '_').toLowerCase()}}}`;

        if (editingVarId) {
            setVariables(variables.map(v => v.id === editingVarId ? {
                ...v,
                content: formattedContent,
                label: newVarName
            } : v));
        } else {
            const newVariable = {
                id: `var-${Date.now()}`,
                content: formattedContent,
                label: newVarName
            };
            setVariables([...variables, newVariable]);
        }

        closeModal();
    };

    const handleEditClick = (item) => {
        setNewVarName(item.label);
        setNewVarDesc('');
        setNewVarOrder('');
        setNewVarIsSignature('no');
        setEditingVarId(item.id);
        setActiveDropdown(null);
        setIsModalOpen(true);
    };

    const handleDeleteVariable = (id) => {
        setVariables(variables.filter(v => v.id !== id));
        setActiveDropdown(null);
    };

    // Basic formatting commands via execCommand (standard for simple rich text editors)
    const applyFormat = (command, value = null) => {
        document.execCommand(command, false, value);
        focusEditor();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const htmlPayload = e.dataTransfer.getData('text/html');

        if (htmlPayload) {
            focusEditor();

            // Set caret to the exact drop position based on mouse coordinates
            if (document.caretRangeFromPoint) {
                // Standard for WebKit/Blink (Chrome, Safari, Edge)
                const range = document.caretRangeFromPoint(e.clientX, e.clientY);
                if (range) {
                    const sel = window.getSelection();
                    sel.removeAllRanges();
                    sel.addRange(range);
                }
            } else if (e.rangeParent) {
                // Standard for Firefox
                const sel = window.getSelection();
                sel.collapse(e.rangeParent, e.rangeOffset);
            }

            // Insert the HTML at the new caret position
            document.execCommand('insertHTML', false, htmlPayload);
        }
    };

    return (
        <div className="h-screen flex flex-col bg-background overflow-hidden font-sans relative">
            {/* Header Toolbar */}
            <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 shrink-0 z-10 w-full">
                <div className="flex items-center gap-6">
                    <button
                        onClick={() => navigate('/plantillas')}
                        className="px-4 py-2 bg-white border border-gray-300 rounded-lg flex items-center text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Regresar
                    </button>

                    <div className="flex items-center gap-3">
                        <div className="w-5 h-6 bg-gray-200 rounded flex items-center justify-center">
                            <FileIcon />
                        </div>
                        <div>
                            {isEditingTitle ? (
                                <input
                                    type="text"
                                    value={documentTitle}
                                    onChange={(e) => setDocumentTitle(e.target.value)}
                                    onBlur={() => setIsEditingTitle(false)}
                                    onKeyDown={(e) => { if (e.key === 'Enter') setIsEditingTitle(false); }}
                                    autoFocus
                                    className="text-[18px] font-bold text-text-main leading-tight border-b-2 border-primary-500 focus:outline-none bg-transparent"
                                />
                            ) : (
                                <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setIsEditingTitle(true)}>
                                    <h1 className="text-[18px] font-bold text-text-main leading-tight">
                                        Editor de Plantilla: {documentTitle}
                                    </h1>
                                    <button className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary-600">
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                            <p className="text-[12px] text-gray-400 mt-0.5">Editando v1 • Proceso de guardado</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center mr-4">
                        <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mr-2">Vista Previa Real</span>
                        <span className="flex items-center text-[10px] font-bold text-emerald-500">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5 animate-pulse"></span>
                            LIVE
                        </span>
                    </div>

                    <button
                        onClick={handleOpenPreview}
                        className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-[12px] font-semibold text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
                    >
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                    </button>
                    <button
                        onClick={() => navigate('/plantillas', {
                            state: {
                                showToast: true,
                                toastMessage: 'Plantilla añadida con éxito.',
                                newTemplate: {
                                    id: Date.now(),
                                    name: documentTitle,
                                    category: 'General',
                                    status: 'Activo',
                                    date: new Date().toISOString().replace('T', ' ').substring(0, 23),
                                },
                            },
                        })}
                        className="bg-[#24272E] hover:bg-black text-white px-6 py-2 rounded-lg text-[12px] font-semibold transition-colors"
                    >
                        Guardar plantilla
                    </button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden h-full">

                {/* Editor Workspace */}
                <div className="flex-1 bg-slate-50 overflow-y-auto p-12 flex flex-col items-center">

                    {/* Formatting toolbar */}
                    <div className="w-[794px] bg-white rounded-lg shadow-sm border border-gray-200 mb-6 flex items-center px-4 py-2 gap-4 sticky top-0 z-20">
                        <div className="flex gap-1 border-r border-gray-200 pr-4">
                            <button onClick={() => applyFormat('bold')} className="p-1.5 hover:bg-gray-100 rounded text-gray-700"><Bold className="w-4 h-4" /></button>
                            <button onClick={() => applyFormat('italic')} className="p-1.5 hover:bg-gray-100 rounded text-gray-700"><Italic className="w-4 h-4" /></button>
                            <button onClick={() => applyFormat('underline')} className="p-1.5 hover:bg-gray-100 rounded text-gray-700"><Underline className="w-4 h-4" /></button>
                        </div>

                        <div className="flex items-center gap-2 border-r border-gray-200 pr-4 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded">
                            <span className="text-sm text-gray-700">Inter (Sans Serif)</span>
                            <ChevronDown className="w-3 h-3 text-gray-500" />
                        </div>

                        <div className="flex items-center gap-2 border-r border-gray-200 pr-4 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded">
                            <span className="text-sm text-gray-700">12</span>
                            <ChevronDown className="w-3 h-3 text-gray-500" />
                        </div>

                        <div className="flex gap-1 border-r border-gray-200 pr-4 text-gray-700">
                            <button onClick={() => applyFormat('justifyLeft')} className="p-1.5 hover:bg-gray-100 rounded"><AlignLeft className="w-4 h-4" /></button>
                            <button onClick={() => applyFormat('justifyCenter')} className="p-1.5 hover:bg-gray-100 rounded"><AlignCenter className="w-4 h-4" /></button>
                            <button onClick={() => applyFormat('justifyRight')} className="p-1.5 hover:bg-gray-100 rounded"><AlignRight className="w-4 h-4" /></button>
                        </div>
                    </div>

                    {/* A4 Paper Canvas */}
                    <div
                        ref={documentRef}
                        className="w-[794px] min-h-[1123px] bg-white shadow-sm border border-gray-200 p-20 shrink-0 cursor-text focus-within:ring-2 focus-within:ring-primary-500 focus-within:ring-opacity-50 transition-shadow flex flex-col"
                        onClick={(e) => {
                            // Focus editor only if clicking outside the signature blocks
                            if (!e.target.closest('.signature-block-container')) {
                                focusEditor();
                            }
                        }}
                    >
                        {/* Main Text Area */}
                        <div
                            ref={textEditorRef}
                            contentEditable={true}
                            suppressContentEditableWarning={true}
                            className="w-full flex-1 outline-none leading-loose text-[14px] text-gray-800 break-words whitespace-pre-wrap min-h-[600px]"
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={handleDrop}
                            onClick={(e) => {
                                if (e.target.closest('.delete-var-btn')) {
                                    const pill = e.target.closest('span[data-id]');
                                    if (pill) pill.remove();
                                }
                            }}
                        >
                            CONTRATO DE CORRESPONSALIA NO BANCARIA<br /><br />Conste por el presente instrumento, que suscriben de una parte, el BANCO DE GUAYAQUIL con R.U.C. No. 0190055965001, con domicilio principal en la ciudad de Cuenca; debidamente representado por quien suscribe este documento; parte a la que adelante se podrá denominar como "EL BANCO"; y por la otra parte, el/la Señor(a/ita)&nbsp;
                        </div>

                        {/* Fixed Signature Section */}
                        <div className="mt-16 pt-8 signature-block-container" contentEditable={false} suppressContentEditableWarning={true}>
                            <div className="flex gap-8 justify-between w-full h-[100px]">
                                {/* Correspondent Signature */}
                                <div className="flex-1 flex flex-col">
                                    <h5 className="text-[12px] font-bold text-gray-700 tracking-wider mb-3">FIRMA CORRESPONSAL NO BANCARIO</h5>
                                    <div
                                        className="flex-1 border-2 border-dashed border-[#8eb0da] rounded-lg bg-slate-50 flex items-center justify-center text-[12px] text-slate-400 font-medium"
                                        onDragOver={(e) => e.preventDefault()}
                                        onDrop={(e) => {
                                            e.preventDefault();
                                            const htmlPayload = e.dataTransfer.getData('text/html');
                                            if (htmlPayload && htmlPayload.includes('FIRMA_CORRESPONSAL')) { // Custom logic or just drop it
                                                e.currentTarget.innerHTML = htmlPayload;
                                            } else {
                                                e.currentTarget.innerHTML = htmlPayload || e.dataTransfer.getData('text/plain');
                                            }
                                        }}
                                    >
                                        Arrastre el bloque de firma aquí
                                    </div>
                                </div>

                                {/* Manager Signature */}
                                <div className="flex-1 flex flex-col">
                                    <h5 className="text-[12px] font-bold text-gray-700 tracking-wider mb-3">FIRMA GERENTE</h5>
                                    <div
                                        className="flex-1 border-2 border-dashed border-[#8eb0da] rounded-lg bg-slate-50 flex items-center justify-center text-[12px] text-slate-400 font-medium"
                                        onDragOver={(e) => e.preventDefault()}
                                        onDrop={(e) => {
                                            e.preventDefault();
                                            const htmlPayload = e.dataTransfer.getData('text/html');
                                            e.currentTarget.innerHTML = htmlPayload || e.dataTransfer.getData('text/plain');
                                        }}
                                    >
                                        Arrastre el bloque de firma aquí
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <aside className="w-[320px] bg-white border-l border-border flex flex-col shrink-0 h-full overflow-y-auto z-10">
                    <div className="p-6 border-b border-border">
                        <h2 className="text-[16px] font-bold text-slate-900 flex items-center gap-2">
                            <Type className="w-5 h-5 text-gray-500" />
                            Draggable Variables
                        </h2>
                    </div>

                    <div className="p-4 flex flex-col gap-6">

                        {/* VARIABLES SECTION */}
                        <section>
                            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                                Variables Arrastrables
                            </h3>
                            <div className="space-y-3">
                                {variables.map((item) => (
                                    <div
                                        key={item.id}
                                        draggable="true"
                                        onDragStart={(e) => handleDragStart(e, item, false)}
                                        className="relative bg-white border border-[#6d8fbd] rounded-lg p-3 flex items-center justify-between cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <GripVertical className="w-4 h-4 text-gray-400 opacity-50 group-hover:opacity-100 transition-opacity" />
                                            <span className="text-[14px] text-slate-900 font-mono">
                                                {item.content}
                                            </span>
                                        </div>
                                        <button onClick={() => setActiveDropdown(activeDropdown === item.id ? null : item.id)}>
                                            <MoreVertical className="w-4 h-4 text-gray-400 opacity-50 hover:opacity-100 group-hover:opacity-100 transition-opacity" />
                                        </button>

                                        {activeDropdown === item.id && (
                                            <>
                                                <div className="fixed inset-0 z-40" onClick={() => setActiveDropdown(null)}></div>
                                                <div className="absolute right-0 top-10 mt-1 w-36 bg-white rounded-md shadow-lg border border-gray-100 z-50 overflow-hidden">
                                                    <button
                                                        onClick={() => handleEditClick(item)}
                                                        className="w-full text-left px-4 py-2 text-[12px] text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                                    >
                                                        <Edit2 className="w-3 h-3" /> Editar
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteVariable(item.id)}
                                                        className="w-full text-left px-4 py-2 text-[12px] text-red-600 hover:bg-red-50 flex items-center gap-2"
                                                    >
                                                        <Trash2 className="w-3 h-3" /> Eliminar
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="mt-4 w-full py-3 bg-slate-50 border border-slate-300 border-dashed rounded-lg text-[12px] font-semibold text-slate-500 hover:bg-slate-100 hover:text-primary-600 hover:border-primary-400 transition-colors flex items-center justify-center tracking-wide"
                            >
                                Añadir nueva variable <Plus className="w-4 h-4 ml-2" />
                            </button>
                        </section>

                        {/* SIGNATURES SECTION */}
                        <section>
                            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3 mt-4">
                                Bloques de Firma
                            </h3>
                            <div className="space-y-2">
                                {SIGNATURE_BLOCKS.map((item) => (
                                    <div
                                        key={item.id}
                                        draggable="true"
                                        onDragStart={(e) => handleDragStart(e, item, true)}
                                        className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center gap-3 cursor-grab active:cursor-grabbing hover:bg-slate-100 hover:border-slate-300 hover:shadow-sm transition-all group"
                                    >
                                        <div className="w-8 h-8 bg-white border border-slate-200 rounded-lg flex items-center justify-center shadow-sm shrink-0 group-hover:border-slate-300 transition-colors">
                                            <PenTool className="w-4 h-4 text-gray-500 group-hover:text-gray-700" />
                                        </div>
                                        <span className="text-[12px] font-medium text-slate-600 group-hover:text-slate-900">
                                            {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* TIP SECTION */}
                        <section className="bg-slate-50 border border-[#6d8fbd] rounded-xl p-4 mt-4">
                            <h4 className="text-[12px] font-bold text-slate-900 mb-2">Tip para editar</h4>
                            <p className="text-[12px] text-slate-500 leading-relaxed mb-4">
                                Arrastre cualquier variable al texto para insertarla en la posición exacta. También puede aplicar estilos usando la barra superior.
                            </p>
                            <button
                                onClick={handleOpenPreview}
                                className="w-full bg-[#24272E] text-white py-2.5 rounded-lg text-[12px] font-semibold flex items-center justify-center hover:bg-black transition-colors shadow-md hover:shadow-lg"
                            >
                                Ver preview <Eye className="w-4 h-4 ml-2 opacity-80" />
                            </button>
                        </section>

                    </div>
                </aside>
            </div>

            {/* Modal "Crear nueva variable" overlay */}
            {isModalOpen && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-[10px] w-[472px] p-[32px] shadow-2xl animate-in fade-in zoom-in duration-200">
                        <h2 className="text-[18px] font-semibold text-black mb-6">
                            {editingVarId ? 'Editar variable' : 'Crear nueva variable'}
                        </h2>

                        <div className="flex flex-col gap-[18px] mb-8">
                            <input
                                type="text"
                                placeholder="Nombre de la variable"
                                value={newVarName}
                                onChange={e => setNewVarName(e.target.value)}
                                className="w-full bg-white border border-[#c2c7ca] text-[#48525b] text-[14px] px-[16px] py-[10px] rounded-[10px] focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-mono"
                            />

                            <input
                                type="text"
                                placeholder="Descripción técnica"
                                value={newVarDesc}
                                onChange={e => setNewVarDesc(e.target.value)}
                                className="w-full bg-white border border-[#c2c7ca] text-[#48525b] text-[14px] px-[16px] py-[10px] rounded-[10px] focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                            />

                            <input
                                type="number"
                                placeholder="Orden del campo"
                                value={newVarOrder}
                                onChange={e => setNewVarOrder(e.target.value)}
                                className="w-full bg-white border border-[#c2c7ca] text-[#48525b] text-[14px] px-[16px] py-[10px] rounded-[10px] focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                            />

                            <div className="relative">
                                <select className="w-full bg-white border border-[#c2c7ca] text-[#7e868d] text-[14px] px-[16px] py-[10px] rounded-[10px] appearance-none focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all cursor-pointer">
                                    <option value="">Tipo de dato</option>
                                    <option value="texto">Texto</option>
                                    <option value="numero">Número</option>
                                    <option value="fecha">Fecha</option>
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                            </div>

                            <div className="flex flex-col gap-2 mt-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-[14px] text-[#48525b]">¿Variable de firmante?</span>
                                    <div className="flex gap-4">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="isSignature"
                                                value="si"
                                                checked={newVarIsSignature === 'si'}
                                                onChange={() => setNewVarIsSignature('si')}
                                                className="w-4 h-4 border-[#b5bbbe] text-primary-600 focus:ring-primary-500"
                                            />
                                            <span className="text-[14px] text-[#48525b]">Sí</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="isSignature"
                                                value="no"
                                                checked={newVarIsSignature === 'no'}
                                                onChange={() => {
                                                    setNewVarIsSignature('no');
                                                    setNewVarSignerOption('');
                                                }}
                                                className="w-4 h-4 border-[#b5bbbe] text-primary-600 focus:ring-primary-500"
                                            />
                                            <span className="text-[14px] text-[#48525b]">No</span>
                                        </label>
                                    </div>
                                </div>

                                {newVarIsSignature === 'si' && (
                                    <div className="relative mt-2 animate-in fade-in slide-in-from-top-1 duration-200">
                                        <select
                                            value={newVarSignerOption}
                                            onChange={(e) => setNewVarSignerOption(e.target.value)}
                                            className="w-full bg-white border border-[#c2c7ca] text-[#48525b] text-[14px] px-[16px] py-[10px] rounded-[10px] appearance-none focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all cursor-pointer"
                                        >
                                            <option value="">Seleccione opción de firmante</option>
                                            <option value="Cedula firmante">Cedula firmante</option>
                                            <option value="Celular firmante">Celular firmante</option>
                                            <option value="Email firmante">Email firmante</option>
                                            <option value="Dirección firmante">Dirección firmante</option>
                                            <option value="Otro">Otro</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={closeModal}
                                className="flex-1 px-6 py-3 bg-white border border-[#c2c7ca] text-[#48525b] text-[12px] font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleSaveVariable}
                                className={`flex-1 px-6 py-3 border border-transparent text-[12px] font-semibold rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm ${newVarName ? 'bg-primary-600 text-white hover:bg-primary-700 hover:shadow-md cursor-pointer' : 'bg-[#f5f6f7] text-[#91989e] cursor-not-allowed'
                                    }`}
                                disabled={!newVarName}
                            >
                                Guardar variable
                                <Save className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Right-Side Document Preview Panel */}
            {isPreviewOpen && (
                <div className="absolute inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm transition-opacity">
                    <div className="bg-white w-[790px] h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300 relative">
                        {/* Header */}
                        <div className="h-[105px] border-b border-gray-100 flex items-center justify-between px-12 shrink-0">
                            <div className="flex items-center gap-4">
                                <h2 className="text-[24px] font-semibold font-montserrat text-[#24272E] truncate max-w-[400px]">
                                    {documentTitle}
                                </h2>
                                <Edit2 className="w-6 h-6 text-gray-400 shrink-0" />
                                <div className="border border-[#D2006E] text-[#071E40] rounded-[28px] px-4 py-1.5 text-[12px] font-medium font-montserrat shrink-0">
                                    12 Páginas
                                </div>
                            </div>
                            <button
                                onClick={() => setIsPreviewOpen(false)}
                                className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
                            >
                                <X className="w-7 h-7" />
                            </button>
                        </div>

                        {/* Document Content */}
                        <div className="flex-1 overflow-y-auto px-12 py-8 bg-slate-50 flex justify-center items-start">
                            <div
                                className="w-[678px] min-h-[877px] bg-white border border-[#ababab] shadow-sm rounded-[20px] p-20 text-[14px] text-gray-800 leading-[22px] break-words whitespace-pre-wrap select-text preview-document"
                                dangerouslySetInnerHTML={{ __html: previewContent }}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Override styles in preview to make variables look like normal text */}
            <style>{`
                .preview-document .delete-var-btn {
                    display: none !important;
                }
                .preview-document span[data-id] {
                    background-color: transparent !important;
                    color: inherit !important;
                    padding: 0 !important;
                    margin: 0 !important;
                    font-weight: normal !important;
                    border-radius: 0 !important;
                    box-shadow: none !important;
                }
            `}</style>
        </div>
    );
}

// Helper SVG component for the header icon
function FileIcon() {
    return (
        <svg width="12" height="15" viewBox="0 0 12 15" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.5 0H1.5C0.675 0 0.0075 0.675 0.0075 1.5L0 13.5C0 14.325 0.6675 15 1.4925 15H10.5C11.325 15 12 14.325 12 13.5V4.5L7.5 0ZM9 12H3V10.5H9V12ZM9 9H3V7.5H9V9ZM6.75 5.25V1.125L10.875 5.25H6.75Z" fill="#9CA3AF" />
        </svg>
    )
}
