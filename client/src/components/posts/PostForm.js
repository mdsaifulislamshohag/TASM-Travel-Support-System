import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { addPost } from '../../actions/post';
import countries from "../country-list";
import { Formik, Form, Field } from "formik";


const PostForm = ({ addPost }) => {
  const [text, setText] = useState('');
  const [country, setCountry] = useState("Bnagladesh");
  const initialValues = {  
    country: "Bangladesh"
  };


  return (
    <div className='post-form'>
      <div className='bg-primary p'>
        <h3>Say Something...</h3>
      </div>
      <Formik initialValues={initialValues}>
        <Form
        className='form my-1'
        onSubmit={e => {
          console.log("ccc",country)
          console.log("eee",text)
          e.preventDefault();
          addPost({ text ,country});
          setText('');
        }}
      >
        <textarea
          name='text'
          cols='30'
          rows='5'
          placeholder='Create a post'
          value={text}
          onChange={e => setText(e.target.value)}
          required
        />
        <div>
        <label>Country</label>                    
                  <Field  as="select"
                            name="country"
                            className="form-control"
                            value={country}
                            onChange={e => setCountry(e.target.value)}>
                              <option value="">Select Country</option>
                            {countries.map((country) => (
                              <option
                                key={country.country_code}
                                value={country.country_name}
                              >
                                {country.country_name}
                              </option>
                             ))}
                    </Field>  
        </div>
        <input type='submit' className='btn btn-dark my-1' value='Submit' />
      </Form>
        </Formik>
      
    </div>
  );
};

PostForm.propTypes = {
  addPost: PropTypes.func.isRequired
};

export default connect(
  null,
  { addPost }
)(PostForm);
