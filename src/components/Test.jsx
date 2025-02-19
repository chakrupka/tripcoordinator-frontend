import React from 'react';
import { useParams } from 'react-router';

const Test = () => {
  const { id } = useParams();
  return <div>ID: {id}</div>;
};

export default Test;
