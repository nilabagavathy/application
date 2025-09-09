import React from 'react';
import { Link } from 'react-router-dom';
import { useLoaderData } from 'react-router-dom';
const Homepage = () => {
  const location=useLocation()
  console.log(location)
  const {id}=useParams();

  return (
    <div>
        <h1>Welcome to homepage</h1>
        <Link to='/'>Reg</Link>
    </div>
  )
}

export default Homepage