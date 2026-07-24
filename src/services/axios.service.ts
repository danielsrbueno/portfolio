import axios, { AxiosError } from 'axios'
import { redirect } from 'next/navigation'

axios.defaults.baseURL = process.env.BASE_API_URL

axios.interceptors.response.use(
  (res) => res,
  (error: AxiosError) => {
    if (!error.response)
      return redirect("/not-found")

    const { data, status } = error.response
    switch (status) {
      case 400:
        console.error(data)
        break
        
      case 401:
        console.error('unauthorised')
        break
          
      case 404:
        console.error('/not-found')
        break
          
      case 500:
        console.error('/server-error')
        break

    }
            
    return Promise.reject(error)
  }
)
        
export default axios;