import React from 'react';

export class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, info: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, info) {
        this.setState({ info });
        console.error("Caught by ErrorBoundary: ", error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="p-8 bg-red-50 text-red-900 min-h-screen">
                    <h1 className="text-2xl font-bold mb-4">¡Ups! Ocurrió un error inesperado</h1>
                    <p className="mb-4 text-red-700">Por favor, envíame este mensaje exacto para corregirlo:</p>
                    <pre className="bg-white p-4 rounded shadow mt-4 text-sm overflow-auto text-red-600 border border-red-200">
                        {this.state.error?.toString()}
                    </pre>
                    <pre className="bg-white p-4 rounded shadow mt-2 text-xs overflow-auto text-gray-500 border border-red-200 whitespace-pre-wrap">
                        {this.state.info?.componentStack}
                    </pre>
                    <button
                        onClick={() => window.location.href = '/'}
                        className="mt-6 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                        Volver al Inicio
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}
