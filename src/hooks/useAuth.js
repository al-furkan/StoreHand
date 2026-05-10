import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import { fetchMe } from '@/redux/authSlice'

export function useAuth(requireAuth = true) {
  const dispatch = useDispatch()
  const router = useRouter()
  const { user, loading, token } = useSelector(state => state.auth)

  useEffect(() => {
    const storedToken = localStorage.getItem('sh_token')
    if (storedToken && !user) dispatch(fetchMe())
  }, [dispatch, user])

  useEffect(() => {
    if (!loading && requireAuth && !user) {
      router.replace('/login')
    }
  }, [user, loading, requireAuth, router])

  return { user, loading, isAuthenticated: !!user }
}