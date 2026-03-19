import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff } from 'lucide-react';

export default function Login() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate login
        setTimeout(() => {
            setLoading(false);
            navigate('/dashboard');
        }, 800);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col relative overflow-hidden font-sans">
            {/* Top Teal Header Section */}
            <div className="h-[40vh] bg-[#D2006E] flex items-center justify-center pt-8">
                <img
                    src="/Bancologo.png"
                    alt="Banco de Guayaquil"
                    className="h-16 object-contain"
                />
            </div>

            {/* Login Card Container */}
            <div className="flex-1 flex justify-center -mt-24 px-4 sm:px-0 relative z-10 mb-12">
                <div className="bg-white p-8 sm:p-12 rounded-[20px] shadow-2xl w-full max-w-[500px] border border-gray-100 flex flex-col">
                    <h2 className="text-[28px] font-extrabold text-slate-800 mb-8">
                        Iniciar sesión
                    </h2>

                    <form className="space-y-6" onSubmit={handleLogin}>
                        {/* Usuario Field */}
                        <div className="space-y-2">
                            <label className="text-[13px] font-bold text-gray-400 uppercase tracking-wide">
                                Usuario
                            </label>
                            <div className="relative border-b-2 border-gray-200 focus-within:border-[#D2006E] transition-colors pb-1 flex items-center">
                                <Mail className="h-5 w-5 text-slate-400 mr-3" />
                                <input
                                    type="text"
                                    required
                                    className="block w-full text-[16px] text-slate-700 placeholder-gray-400 bg-transparent outline-none py-2"
                                    placeholder="Usuario"
                                />
                            </div>
                        </div>

                        {/* Contraseña Field */}
                        <div className="space-y-2">
                            <label className="text-[13px] font-bold text-gray-400 uppercase tracking-wide">
                                Contraseña
                            </label>
                            <div className="relative border-b-2 border-gray-200 focus-within:border-[#D2006E] transition-colors pb-1 flex items-center">
                                <Lock className="h-5 w-5 text-slate-400 mr-3" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    className="block w-full text-[16px] text-slate-700 placeholder-gray-400 bg-transparent outline-none py-2"
                                    placeholder="Contraseña"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="p-1 focus:outline-none text-gray-400 hover:text-slate-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                </button>
                            </div>
                        </div>

                        {/* Options */}
                        <div className="flex items-center justify-between pt-2">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 text-[#D2006E] focus:ring-[#D2006E] border-gray-300 rounded cursor-pointer"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-[13px] font-medium text-slate-500 cursor-pointer">
                                    Recordarme
                                </label>
                            </div>

                            <div className="text-[13px]">
                                <a href="#" className="font-semibold text-slate-500 hover:text-slate-700 transition-colors tracking-tight">
                                    Olvidé mi contraseña
                                </a>
                            </div>
                        </div>

                        {/* Login Button */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex justify-center py-4 px-4 rounded-xl shadow-lg shadow-[#D2006E]/20 text-[16px] font-bold text-white bg-[#D2006E] hover:bg-[#A80058] focus:outline-none transition-all duration-300 transform active:scale-[0.98] disabled:opacity-70"
                            >
                                {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
                            </button>
                        </div>
                    </form>

                    {/* Support Footer */}
                    <div className="mt-10 pt-6">
                        <p className="text-center text-[14px] text-slate-500 leading-relaxed font-medium">
                            Si presentas un inconveniente, comunícate con{' '}
                            <a href="#" className="text-[#D2006E] font-bold hover:underline">
                                soporte.
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
