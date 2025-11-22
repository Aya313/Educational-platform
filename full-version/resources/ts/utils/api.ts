import { ofetch } from 'ofetch'
const myToken ="12|eY3rpS7M6k2d2Aj41wrpGvKtauSvzExk7Hbmyvx748601a45"
export const $api = ofetch.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  async onRequest({ options }) {
    const accessToken = useCookie('accessToken').value
    if (accessToken)
         options.headers.append('Authorization', `Bearer ${myToken}`)

     // options.headers.append('Authorization', `Bearer ${accessToken}`)
  },
})
export const $backend_api = ofetch.create({
  async onRequest({ options }) {
    if (!options.headers) options.headers = new Headers()
    options.headers.set('Authorization', `Bearer ${myToken}`)
  },
})

// export const $backend_api = ofetch.create({
//   baseURL: import.meta.env.VITE_BACKEND_URL,
//   async onRequest({ options }) {
//     if (!options.headers) options.headers = new Headers()
//     options.headers.append('Authorization', `Bearer ${myToken}`)
//   },
// })
