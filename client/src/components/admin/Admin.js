import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import AdminAction from './AdminAction';
import { getCurrentProfile, deleteAccount } from '../../actions/profile';

const Admin = ({
  getCurrentProfile,
  deleteAccount,
  auth: { user },
 
}) => {
  useEffect(() => {
    getCurrentProfile();
  }, [getCurrentProfile]);

  return (
    <section className="container">
      <h1 className="large text-primary">Dashboard</h1>
      <p className="lead">
        <i className="fas fa-user" /> Welcome {user && user.name}
      </p>
      {user? (
        <>
          <AdminAction />
          <div className="my-2">
            <button className="btn btn-danger" onClick={() => deleteAccount()}>
              <i className="fas fa-user-minus" /> Delete My Account
            </button>
          </div>
        </>
      ) : (
        <>
          <p>You have not logged in yet. please login.</p>
          <Link to="/login" className="btn btn-light">
          Login
        </Link>
        </>
      )}
    </section>
  );
};

Admin.propTypes = {
  getCurrentProfile: PropTypes.func.isRequired,
  deleteAccount: PropTypes.func.isRequired,
  auth: PropTypes.object.isRequired,

};

const mapStateToProps = (state) => ({
  auth: state.auth,

});

export default connect(mapStateToProps, { getCurrentProfile, deleteAccount })(
    Admin
);
