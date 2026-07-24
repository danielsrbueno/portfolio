import axios from 'axios'
import { redirect } from 'next/navigation'

axios.defaults.baseURL = process.env.BASE_API_URL

axios.interceptors.response.use(
  (res) => res,
  () => redirect("/not-found")
)
        
export default axios;