import { useLoaderData } from 'react-router-dom'
import {
  QueryClient,
  dehydrate,
  HydrationBoundary,
} from '@tanstack/react-query'

import { Blog } from './pages/Blog.jsx'
import { Signup } from './pages/Signup.jsx'
import { Login } from './pages/Login.jsx'
import { ViewPost } from './pages/ViewPost.jsx'
import { getPosts, getPostById } from './api/posts.js'
import { getUserInfo } from './api/users.js'
import { Event } from './pages/Event.jsx'
// import { getEvents } from './api/events.js'
import { Home } from './pages/Home.jsx'

export const routes = [
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/Blog',
    // element: <Blog />,

    //Server side rendering
    loader: async () => {
      // used to prefetch requests, dehydrate, pass through loader, and hydrate again
      const queryClient = new QueryClient()

      //Simulating a getPosts request
      const author = ''
      const sortBy = 'createdAt'
      const sortOrder = 'descending'
      const posts = await getPosts({ author, sortBy, sortOrder })

      await queryClient.prefetchQuery({
        queryKey: ['posts', { author, sortBy, sortOrder }],
        queryFn: () => posts,
      })
      const uniqueAuthors = posts
        .map((post) => post.author)
        .filter((value, index, array) => array.indexOf(value) === index)
      for (const userId of uniqueAuthors) {
        await queryClient.prefetchQuery({
          queryKey: ['users', userId],
          queryFn: () => getUserInfo(userId),
        })
      }
      return dehydrate(queryClient)
    },
    Component() {
      const dehydratedState = useLoaderData()
      return (
        <HydrationBoundary state={dehydratedState}>
          {/* <Home /> */}
          <Blog />
          {/* <Event /> */}
        </HydrationBoundary>
      )
    },
  },
  {
    path: '/signup',
    element: <Signup />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/event',
    element: <Event />,
  },
  {
    path: '/posts/:postId/:slug?',
    loader: async ({ params }) => {
      const postId = params.postId

      const queryClient = new QueryClient()

      const post = await getPostById(postId)
      await queryClient.prefetchQuery({
        queryKey: ['post', postId],
        queryFn: () => post,
      })

      if (post?.author) {
        await queryClient.prefetchQuery({
          queryKey: ['users', post.author],
          queryFn: () => getUserInfo(post.author),
        })
      }

      return { dehydratedState: dehydrate(queryClient), postId }
    },
    // Pass dehydrated state and postId as props to ViewPost
    Component() {
      const { dehydratedState, postId } = useLoaderData()
      return (
        <HydrationBoundary state={dehydratedState}>
          <ViewPost postId={postId} />
        </HydrationBoundary>
      )
    },
  },
]
