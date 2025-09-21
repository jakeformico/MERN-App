// import { useState } from 'react'
// import { useQuery } from '@tanstack/react-query'
// import { Helmet } from 'react-helmet-async'
// import { PostList } from '../components/PostList.jsx'
// import { CreatePost } from '../components/CreatePost.jsx'
// import { PostFilter } from '../components/PostFilter.jsx'
// import { PostSorting } from '../components/PostSorting.jsx'
// import { Header } from '../components/Header.jsx'
// import { getPosts } from '../api/posts.js'
// import './Blog.css'

// export function Blog() {
//   const [author, setAuthor] = useState('')
//   const [sortBy, setSortBy] = useState('createdAt')
//   const [sortOrder, setSortOrder] = useState('descending')

//   const postsQuery = useQuery({
//     queryKey: ['posts', { author, sortBy, sortOrder }],
//     queryFn: () => getPosts({ author, sortBy, sortOrder }),
//   })
//   const posts = postsQuery.data ?? []

//   return (
//     <div className='blog-body'>
//       <div className='top-nav-wrapper'>
//         {/* Helmet used to update title  */}
//         <Helmet>
//           <title>Full-Stack React Blog</title>
//           <meta
//             name='description'
//             content='A blog full of articles about full-stack React development.'
//           />
//         </Helmet>
//         <Header />
//         <br />
//         <hr />
//       </div>

//       <div className='side-nav-wrapper'>
//         <br />
//         <CreatePost />
//         <br />
//         <hr />
//       </div>

//       <div className='blog-container'>
//         Filter by:
//         <PostFilter
//           field='author'
//           value={author}
//           onChange={(value) => setAuthor(value)}
//         />
//         <br />
//         <PostSorting
//           fields={['createdAt', 'updatedAt']}
//           value={sortBy}
//           onChange={(value) => setSortBy(value)}
//           orderValue={sortOrder}
//           onOrderChange={(orderValue) => setSortOrder(orderValue)}
//         />
//         <hr />
//         <PostList posts={posts} />
//       </div>
//     </div>
//   )
// }

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
// import { Helmet } from 'react-helmet-async'
import { PostList } from '../components/PostList.jsx'
// import { CreatePost } from '../components/CreatePost.jsx'
import { PostFilter } from '../components/PostFilter.jsx'
import { PostSorting } from '../components/PostSorting.jsx'
// import { Header } from '../components/Header.jsx'
import { getPosts } from '../api/posts.js'
import './Blog.css'

export function Blog() {
  const [author, setAuthor] = useState('')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState('descending')

  const postsQuery = useQuery({
    queryKey: ['posts', { author, sortBy, sortOrder }],
    queryFn: () => getPosts({ author, sortBy, sortOrder }),
  })
  const posts = postsQuery.data ?? []

  return (
    <div>
      <div>
        Filter by:
        <PostFilter
          field='author'
          value={author}
          onChange={(value) => setAuthor(value)}
        />
        <br />
        <PostSorting
          fields={['createdAt', 'updatedAt']}
          value={sortBy}
          onChange={(value) => setSortBy(value)}
          orderValue={sortOrder}
          onOrderChange={(orderValue) => setSortOrder(orderValue)}
        />
        <hr />
        <PostList posts={posts} />
      </div>
    </div>
  )
}
