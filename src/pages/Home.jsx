// import { useState } from 'react'
// import { useMutation } from '@tanstack/react-query'
// import { useNavigate, Link } from 'react-router-dom'
// import { useState } from 'react'
// import { useQuery } from '@tanstack/react-query'
import { Helmet } from 'react-helmet-async'
// import { PostList } from '../components/PostList.jsx'
import { CreatePost } from '../components/CreatePost.jsx'
// import { PostFilter } from '../components/PostFilter.jsx'
// import { PostSorting } from '../components/PostSorting.jsx'
import { Header } from '../components/Header.jsx'
// import { getPosts } from '../api/posts.js'
import './Blog.css'
import { Blog } from './Blog.jsx'
// import { signup } from '../api/users.js'

export function Home() {
  //   const [author, setAuthor] = useState('')
  //   const [sortBy, setSortBy] = useState('createdAt')
  //   const [sortOrder, setSortOrder] = useState('descending')

  //   const postsQuery = useQuery({
  //     queryKey: ['posts', { author, sortBy, sortOrder }],
  //     queryFn: () => getPosts({ author, sortBy, sortOrder }),
  //   })
  //   const posts = postsQuery.data ?? []

  //   const [username, setUsername] = useState('')
  //   const [password, setPassword] = useState('')

  //   const navigate = useNavigate()

  //   const signupMutation = useMutation({
  //     mutationFn: () => signup({ username, password }),
  //     onSuccess: () => navigate('/login'),
  //     onError: () => alert('failed to sign up!'),
  //   })

  //   const handleSubmit = (e) => {
  //     e.preventDefault()
  //     signupMutation.mutate()
  //   }

  return (
    <div className='home-wrapper'>
      <div className='top-nav-wrapper'>
        {/* Helmet used to update title  */}
        <Helmet>
          <title>Full-Stack React Blog</title>
          <meta
            name='description'
            content='A blog full of articles about full-stack React development.'
          />
        </Helmet>
        {/* <Header /> */}
        {/* Top Nav */}
      </div>
      <div className='side-nav-wrapper'>
        <CreatePost />
      </div>
      <div className='home-body'>
        <Blog />
      </div>
    </div>
    // <form onSubmit={handleSubmit}>
    //   <Link to='/'>Back to main page</Link>
    //   <hr />
    //   <br />
    //   <div>
    //     <label htmlFor='create-username'>Username: </label>
    //     <input
    //       type='text'
    //       name='create-username'
    //       id='create-username'
    //       value={username}
    //       onChange={(e) => setUsername(e.target.value)}
    //     />
    //   </div>
    //   <br />
    //   <div>
    //     <label htmlFor='create-password'>Password: </label>
    //     <input
    //       type='password'
    //       name='create-password'
    //       id='create-password'
    //       value={password}
    //       onChange={(e) => setPassword(e.target.value)}
    //     />
    //   </div>
    //   <br />
    //   <input
    //     type='submit'
    //     value={signupMutation.isPending ? 'Signing up...' : 'Sign Up'}
    //     disabled={!username || !password || signupMutation.isPending}
    //   />
    // </form>
  )
}
