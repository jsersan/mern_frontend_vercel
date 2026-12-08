import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Alerta from '../components/Alerta'
import clienteAxios from '../config/clienteAxios'
import useAuth from '../hooks/useAuth'
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google'

// Google limita el ancho de su botón a 400px como máximo
const GOOGLE_MAX_WIDTH = 400

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [alerta, setAlerta] = useState({})
  const [anchoGoogle, setAnchoGoogle] = useState(GOOGLE_MAX_WIDTH)

  const googleRef = useRef(null)

  const { setAuth } = useAuth()

  const navigate = useNavigate()

  // Ajusta el botón de Google al ancho disponible (con el tope de 400px)
  useEffect(() => {
    const ajustarAncho = () => {
      if (googleRef.current) {
        setAnchoGoogle(
          Math.min(GOOGLE_MAX_WIDTH, googleRef.current.clientWidth)
        )
      }
    }
    ajustarAncho()
    window.addEventListener('resize', ajustarAncho)
    return () => window.removeEventListener('resize', ajustarAncho)
  }, [])

  const handleSubmit = async e => {
    e.preventDefault()

    if ([email, password].includes('')) {
      setAlerta({
        msg: 'Todos los campos son obligatorios',
        error: true
      })
      return
    }

    try {
      const { data } = await clienteAxios.post('/usuarios/login', {
        email,
        password
      })
      setAlerta({})
      localStorage.setItem('token', data.token)
      setAuth(data)
      navigate('/proyectos')
    } catch (error) {
      setAlerta({
        msg: error.response?.data?.msg || 'No se pudo iniciar sesión',
        error: true
      })
    }
  }

  const handleGoogle = async ({ credential }) => {
    try {
      const { data } = await clienteAxios.post('/usuarios/google', {
        credential
      })
      setAlerta({})
      localStorage.setItem('token', data.token)
      setAuth(data)
      navigate('/proyectos')
    } catch (error) {
      setAlerta({
        msg:
          error.response?.data?.msg || 'No se pudo iniciar sesión con Google',
        error: true
      })
    }
  }

  const { msg } = alerta

  return (
    <>
      <h1 className='text-sky-600 font-black text-6xl capitalize'>
        Inicia sesión y administra tus {''}
        <span className='text-slate-700'>proyectos</span>
      </h1>

      {msg && <Alerta alerta={alerta} />}

      <form
        className='my-10 bg-white shadow rounded-lg p-10'
        onSubmit={handleSubmit}
      >
        {/* Campos y botones comparten ancho: 400px, el máximo del botón de Google */}
        <div className='w-full max-w-[400px] mx-auto'>
        <div className='my-5'>
          <label
            className='uppercase text-gray-600 block text-xl font-bold'
            htmlFor='email'
          >
            Email
          </label>
          <input
            id='email'
            type='email'
            placeholder='Email de Registro'
            className='w-full mt-3 p-3 border rounded-xl bg-gray-50'
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>
        <div className='my-5'>
          <label
            className='uppercase text-gray-600 block text-xl font-bold'
            htmlFor='password'
          >
            Password
          </label>
          <input
            id='password'
            type='password'
            placeholder='Password de Registro'
            className='w-full mt-3 p-3 border rounded-xl bg-gray-50'
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>

        <input
          type='submit'
          value='Iniciar Sesión'
          className='bg-sky-700 mb-5 w-full h-10 text-white uppercase font-bold rounded hover:cursor-pointer hover:bg-sky-800 transition-colors'
        />

        <div ref={googleRef} className='flex justify-center w-full'>
          <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
            <GoogleLogin
              onSuccess={handleGoogle}
              onError={() =>
                setAlerta({
                  msg: 'Error al iniciar sesión con Google',
                  error: true
                })
              }
              size='large'
              width={anchoGoogle}
            />
          </GoogleOAuthProvider>
        </div>
        </div>
      </form>

      <nav className='lg:flex lg:justify-between'>
        <Link
          className='block text-center my-5 text-slate-500 uppercase text-sm'
          to='/registrar'
        >
          ¿No tienes una cuenta? Regístrate
        </Link>

        <Link
          className='block text-center my-5 text-slate-500 uppercase text-sm'
          to='/olvide-password'
        >
          Olvide Mi Password
        </Link>
      </nav>
    </>
  )
}

export default Login