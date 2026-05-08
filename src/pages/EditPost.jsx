import React, {useEffect , useState} from 'react';
import { Container , PostForm} from '../components/index'
import appwriteService from '../appwrite/config'
import { useParams, useNavigate } from 'react-router-dom';


function EditPost() {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if(slug){
      appwriteService.getPost(slug).then((post) => {
        if(post){
          setPost(post);
        }else{
          navigate('/404');
        }
      });
    }else{
        navigate('/')
    }
  }, [slug,navigate]);

  return post ? (
    <div className='py-8'>
        <Container>
            <PostForm post={post} />
        </Container>
    </div>
  ) : (
    <div className='py-8'>
        <Container>
            <p>Loading...</p>
        </Container>
    </div>
  )
}

export default EditPost
