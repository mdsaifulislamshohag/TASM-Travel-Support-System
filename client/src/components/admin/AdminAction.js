import React from 'react';
import { Link } from 'react-router-dom';

const AdminAction = () => {
  return (
    <div className='dash-buttons'>
      <Link to='/edit-profile' className='btn btn-light'>
        <i className='fas fa-user-circle text-primary' /> Edit Profile
      </Link>
      <Link to='/posts' className='btn btn-light'>
        <i className='fab fa-black-tie text-primary' /> Check Posts
      </Link>
      <Link to='/profiles' className='btn btn-light'>
        <i className='fas fa-graduation-cap text-primary' /> Check Developer's Profile
      </Link>
    </div>
  );
};

export default AdminAction;
