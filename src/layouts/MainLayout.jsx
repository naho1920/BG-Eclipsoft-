import { Home, Users, FileText, Building2, LayoutGrid, ClipboardList, Mail, Package, LogOut } from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

const navigationGroups = [
    {
        items: [
            { name: 'Dashboard', href: '/', icon: LayoutGrid },
        ]
    },
    {
        title: 'SISTEMA',
        items: [
            { name: 'Usuarios y roles', href: '/usuarios', icon: Users },
            { name: 'Plantillas', href: '/plantillas', icon: FileText },
        ]
    },
    {
        title: 'ORGANIZACIÓN',
        items: [
            { name: 'Compañía', href: '/compania', icon: Building2 },
            { name: 'Areas', href: '/areas', icon: StoreIcon }, // Store/Building alternative
            { name: 'Tipo de procesos', href: '/procesos', icon: ClipboardList },
        ]
    },
    {
        title: 'OPERACIONES',
        items: [
            { name: 'Nueva solicitud', href: '/solicitudes/nueva', icon: Mail },
            { name: 'Historial y seguimiento', href: '/seguimiento', icon: Package },
        ]
    }
];

// Helper to provide the correct icon based on the new design (using lucide-react approximations)
function StoreIcon(props) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
    )
}

export default function MainLayout() {
    const navigate = useNavigate();

    const handleLogout = () => {
        // Here you could clear tokens/storage if needed
        navigate('/login');
    };
    return (
        <div className="flex h-screen overflow-hidden bg-background">
            {/* Sidebar */}
            <div className="w-64 flex flex-col bg-gradient-to-b from-[#18AFA3] to-[#1CB5AB] text-white overflow-hidden relative shadow-xl">

                {/* Branding Header */}
                <div className="pt-6 pb-4 px-6 relative z-10 flex flex-col items-center border-b border-light-teal border-opacity-20">
                    <img
                        src="/Frame 2147224254.png"
                        alt="Logo"
                        className="h-10 object-contain"
                    />
                </div>

                <div className="flex-1 overflow-y-auto py-4 custom-scrollbar relative z-10">

                    {navigationGroups.map((group, groupIdx) => (
                        <div key={groupIdx} className={`${groupIdx > 0 ? 'mt-4 pt-4 border-t border-white/10' : ''}`}>
                            {group.title && (
                                <div className="px-6 mb-2 text-[9px] font-medium text-white/70 uppercase tracking-widest pl-7">
                                    {group.title}
                                </div>
                            )}

                            <nav className="space-y-0.5">
                                {group.items.map((item) => (
                                    <div key={item.name} className="px-3">
                                        <NavLink
                                            to={item.href}
                                            className={({ isActive }) =>
                                                `group flex items-center px-4 py-2 text-[13px] font-medium transition-all duration-200 outline-none
                                                ${isActive
                                                    ? 'bg-white/20 rounded-r-xl border-l-[3px] border-white text-white'
                                                    : 'text-white/80 hover:bg-white/10 rounded-xl hover:text-white border-l-[3px] border-transparent'
                                                }`
                                            }
                                        >
                                            {({ isActive }) => (
                                                <>
                                                    <item.icon
                                                        className={`flex-shrink-0 mr-3 h-[16px] w-[16px] transition-opacity duration-200 ${isActive ? 'opacity-100 stroke-[2.5px]' : 'opacity-80 group-hover:opacity-100 stroke-[2px]'
                                                            }`}
                                                        aria-hidden="true"
                                                    />
                                                    <span className="truncate">{item.name}</span>
                                                </>
                                            )}
                                        </NavLink>
                                    </div>
                                ))}
                            </nav>
                        </div>
                    ))}
                </div>

                {/* Footer / Logout */}
                <div className="p-4 border-t border-white/20 relative z-10 mt-auto">
                    <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-[13px] font-semibold text-white transition-opacity hover:opacity-80"
                    >
                        <LogOut className="mr-3 h-[18px] w-[18px] opacity-90 stroke-[2.5px]" />
                        Cerrar sesión
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex flex-col flex-1 overflow-hidden">
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-border flex items-center justify-between px-8">
                    <div className="flex items-center text-sm">
                        {/* Breadcrumbs or additional header context can go here */}
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-3">
                            <div className="h-8 w-8 rounded-full bg-primary-500 text-white flex items-center justify-center font-semibold text-sm">
                                A
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-medium text-text-main">Administrador</span>
                                <span className="text-xs text-text-muted">admin@empresa.com</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto w-full">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
