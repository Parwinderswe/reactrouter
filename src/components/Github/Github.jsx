import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData();
//     const [data, setData] = useState([])
// useEffect(() => {
//     fetch('https://api.github.com/users/hiteshchoudhary')

//     .then((res) => res.json())
//     .then((data) => {
//         console.log(data)
//         setData(data)
//     })
// },[])

  return (
    <div className='p-4 m-4 text-3xl text-center text-white bg-gray-600'>Github followers:{data.followers}
    <img className='lg:w-1/6 md:w-1/6' src={data.avatar_url} alt='Git picture'></img></div>
  )
}

export default Github

export const GithubInfoLoader = async() => {
const response =await fetch('https://api.github.com/users/hiteshchoudhary')
return response.json()
}