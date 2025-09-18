import { useState } from 'react';
import './Login.css';

function Login() {
    const [cpf, setCpf] = useState('');
    const [password, setPassword] = useState('');
    const [cpfError, setCpfError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    // Função para formatar CPF
    const formatCpf = (value) => {
        const numbers = value.replace(/\D/g, '');
        const limited = numbers.slice(0, 11);

        if (limited.length <= 3) {
            return limited;
        } else if (limited.length <= 6) {
            return `${limited.slice(0, 3)}.${limited.slice(3)}`;
        } else if (limited.length <= 9) {
            return `${limited.slice(0, 3)}.${limited.slice(3, 6)}.${limited.slice(6)}`;
        } else {
            return `${limited.slice(0, 3)}.${limited.slice(3, 6)}.${limited.slice(6, 9)}-${limited.slice(9)}`;
        }
    };

    const handleCpfChange = (e) => {
        const formattedCpf = formatCpf(e.target.value);
        setCpf(formattedCpf);
    };

    // Validação da senha
    const validatePassword = (password) => {
        if (password.length < 6) {
            return 'A senha deve ter pelo menos 6 caracteres';
        }
        if (!/[A-Z]/.test(password)) {
            return 'A senha deve conter pelo menos uma letra maiúscula';
        }
        if (!/[a-z]/.test(password)) {
            return 'A senha deve conter pelo menos uma letra minúscula';
        }
        if (!/[0-9]/.test(password)) {
            return 'A senha deve conter pelo menos um número';
        }
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            return 'A senha deve conter pelo menos um caractere especial';
        }
        return '';
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setCpfError('');
        setPasswordError('');
        setSuccessMessage('');

        let isValid = true;

        // Validação do CPF → precisa ter 11 dígitos numéricos
        const rawCpf = cpf.replace(/\D/g, '');
        if (rawCpf.length !== 11) {
            setCpfError('O CPF deve conter 11 dígitos');
            isValid = false;
        }

        // Validação da senha
        const passwordValidation = validatePassword(password);
        if (passwordValidation) {
            setPasswordError(passwordValidation);
            isValid = false;
        }

        if (isValid) {
            console.log('Login válido:', { cpf: rawCpf, password });
            setSuccessMessage('✅ Login realizado com sucesso!');
            // Aqui você pode chamar a API, redirecionar, etc.
        }
    };

    return (
        <div className="page-wrapper">
            <div className="login-container">
                <h2>Login</h2>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="cpf">CPF:</label>
                        <input
                            type="text"
                            id="cpf"
                            name="cpf"
                            value={cpf}
                            onChange={handleCpfChange}
                            placeholder="000.000.000-00"
                            inputMode="numeric"
                            maxLength={14}
                        />
                        {cpfError && <span className="error-message">{cpfError}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Senha:</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        {passwordError && <span className="error-message">{passwordError}</span>}
                    </div>

                    <button type="submit" className="submit-btn">Login</button>
                </form>

                {successMessage && <div className="success-message">{successMessage}</div>}
            </div>
        </div>
    );
}

export default Login;
