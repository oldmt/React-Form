import { useState } from 'react';
import './form.css';
import { FaLock, FaUser } from 'react-icons/fa';

export function FormLogin() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function HandleSubmit(event) {
    event.preventDefault();

    alert(`Entrando... email: ${email} - senha: ${senha}`);
  }

  return (
    <form onSubmit={HandleSubmit}>
      <h1>Login</h1>

      <div className='field'>
        <input
          type='email'
          placeholder='e-mail'
          onChange={(e) => setEmail(e.target.value)}
        />

        <FaUser className='icon' />
      </div>

      <div className='field'>
        <input
          type='password'
          placeholder='senha'
          onChange={(e) => setSenha(e.target.value)}
        />

        <FaLock className='icon' />
      </div>

      <div className='remember-field'>
        <label className='label-remember-field'>
          <input type='checkbox' />
          Manter conectado
        </label>

        <label className='label-remember-field'>
          Esqueceu a senha?
          <a className='password-forget-click' href='#'>
            Clique aqui!
          </a>
        </label>
      </div>

      <div className='button-div'>
        <button>Entrar</button>
      </div>

      <div className='sign-up-div'>
        <label className='label-sign-up'>
          Não tem conta?
          <a className='sign-up-click' href='#'>
            Cadastre-se!
          </a>
        </label>
      </div>
    </form>
  );
}
