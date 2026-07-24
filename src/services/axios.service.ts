import axios, { AxiosError } from 'axios'
import { redirect } from 'next/navigation'

axios.defaults.baseURL = process.env.NEXT_PUBLIC_BASE_API_URL
console.log(axios.defaults.baseURL)

axios.interceptors.response.use(
  (res) => res,
  (error: AxiosError) => {
    if (!error.response)
      return redirect("/not-found")

    const { status } = error.response
    switch (status) {
      case 400:
        redirect("/not-found")
        
      case 401:
        redirect("/not-found")
          
      case 404:
        redirect("/not-found")
          
      case 500:
        redirect("/not-found")

    }
            
    return Promise.reject(error)
  }
)
        
export default axios;