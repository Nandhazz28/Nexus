
import axios from 'axios'

const API = axios.create({

  baseURL: 'http://127.0.0.1:8000',

  headers: {

    'Content-Type': 'application/json'
  }
})


API.interceptors.request.use(

  (config) => {

    const token = localStorage.getItem('token')

    if (token) {

      config.headers.Authorization =
        `Bearer ${token}`
    }

    return config
  },

  (error) => {

    return Promise.reject(error)
  }
)


API.interceptors.response.use(

  (response) => response,

  (error) => {

    console.log(

      'API ERROR:',
      error.response || error
    )

    return Promise.reject(error)
  }
)



export const registerUser = async (data) => {

  return await API.post(
    '/register',
    data
  )
}


export const loginUser = async (data) => {

  return await API.post(
    '/login',
    data
  )
}



export const startScan = async (target) => {

  return await API.post(

    '/scan',

    {
      target
    }
  )
}



export const generateReport = async (scanId) => {

  return await API.get(

    `/report/${scanId}`,

    {
      responseType: 'blob'
    }
  )
}



export const nessusStatus = async () => {

  return await API.get(
    '/nessus'
  )
}



export const openvasStatus = async () => {

  return await API.get(
    '/openvas'
  )
}



export const qualysStatus = async () => {

  return await API.get(
    '/qualys'
  )
}


export default API