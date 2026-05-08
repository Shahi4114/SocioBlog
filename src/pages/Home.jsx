import React, {use, useEffect, useState} from 'react'
import appwriteService from '../appwrite/config'
import { Container,PostCard } from '../components/index'

function Home() {
    const [posts, setPosts] = useState([])
    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if(posts){
                setPosts(posts.documents)
            }
        })
    }, [])

  if(posts.length === 0){
    return (
        <div className='w-full py-8'>
            <Container>
                <p className='text-center text-gray-500 text-2xl'>No posts found.</p>
            </Container>
        </div>
    )
  }
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                {posts.map((post) => (
                    <div key={post.$id} className='w-full md:w-1/2 lg:w-1/3 p-4'>
                        <PostCard {...post} />
                    </div>
                ))}
                </div>
            </Container>
        </div>
    )
}

export default Home
