import React, { useEffect, useContext } from 'react';
import { Context } from '../../context/AppContext';
function Empty() {
  const { state, local_login } = useContext(Context);
  useEffect(() => {
    console.log("here")
    local_login();
  }, []);
  return null;
}

export default Empty;
