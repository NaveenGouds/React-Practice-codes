
import React from "react";


export function UpperCase() {
  function handleNameChange(e) {
    // Update the input value with the uppercase version
    e.target.value = e.target.value.toUpperCase();
  }

  return (
    <div className="container-fluid">
      <dl>
        <dt>UserName</dt>
        <dd>
          <input type="text" onKeyUp={handleNameChange} />
        </dd>
      </dl>
    </div>
  );
}
