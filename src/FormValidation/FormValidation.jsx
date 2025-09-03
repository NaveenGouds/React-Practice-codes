import React, { useState } from 'react';

export function FormValidation() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({ name: '', age: '', email: '' });

  const handleSubmit = (e) => {
    e.preventDefault();

    const errorsObj = { name: '', age: '', email: '' };

    if (!name.trim()) {
      errorsObj.name = "Name is required";
    }

    const emailPattern = /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/;
    if (!email.trim()) {
      errorsObj.email = "Email is required";
    } else if (!emailPattern.test(email)) {
      errorsObj.email = "Invalid email";
    }

    if (!age.trim()) {
      errorsObj.age = "Age is required";
    } else if (isNaN(age) || age <= 0) {
      errorsObj.age = "Invalid age";
    }

    setErrors(errorsObj);

    if (!errorsObj.name && !errorsObj.age && !errorsObj.email) {
      const values = {
        name,
        age,
        email,
      };
      alert(JSON.stringify(values));
    }
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
    setErrors({ ...errors, name: '' });
  };

  const handleAgeChange = (e) => {
    setAge(e.target.value);
    setErrors({ ...errors, age: '' });
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setErrors({ ...errors, email: '' });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <dl>
          <dt>Name</dt>
          <dd>
            <input type="text" value={name} onChange={handleNameChange} />
            {errors.name && <span style={{ color: 'red' }}>{errors.name}</span>}
          </dd>
          <dt>Age</dt>
          <dd>
            <input type="number" value={age} onChange={handleAgeChange} />
            {errors.age && <span style={{ color: 'red' }}>{errors.age}</span>}
          </dd>
          <dt>Email</dt>
          <dd>
            <input type="text" value={email} onChange={handleEmailChange} />
            {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}
          </dd>
        </dl>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
