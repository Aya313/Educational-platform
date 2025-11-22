import { createFetch } from '@vueuse/core'
import { destr } from 'destr'

//TODO: add errors types
const myToken = "12|eY3rpS7M6k2d2Aj41wrpGvKtauSvzExk7Hbmyvx748601a45"

export const useApi = createFetch({
  // baseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  fetchOptions: {
    headers: {
      Accept: 'application/json',
    },
  },
  options: {
    refetch: true,
    async beforeFetch({ options }) {
      const accessToken = useCookie('accessToken').value
      if (accessToken) {
        options.headers = {
          ...options.headers,
          Authorization: `Bearer ${myToken}`, // Using the hardcoded token for now
        }
      }

      return { options }
    },
    afterFetch(ctx) {
      const { data, response } = ctx

      // Parse data if it's JSON
      let parsedData = null
      try {
        parsedData = destr(data)
      }
      catch (error) {
        console.error(error)
      }

      return { data: parsedData, response }
    },
    onFetchError({ data, response }) {
      let message = 'An unexpected error occurred'

      if (response!.status === 401) {
        message = '⚠️ Unauthorized. Please log in again'
      } else if (response!.status === 403) {
        message = '🚫 Forbidden. You do not have the required permissions'
      } else if (response!.status === 422) {
        message = '⚠️ Validation Error'

        // If detailed field errors are available
        if (data?.errors) {
          console.warn('[useApi] Field error details:')
          for (const field in data.errors) {
            console.warn(`- ${field}: ${data.errors[field].join(', ')}`)
          }
        }
      } else if (response!.status >= 500) {
        message = '❌ Server Error. Please try again later'
      }

      // ✅ Log the error to the console
      console.error(`[useApi] ❌ ${response!.status} | ${message}`)

      return { data, error: new Error(message) }
    }
  },
})
