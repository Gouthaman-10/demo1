import React from 'react';

const CertificateItem = (props) => {

  return (
    <div 
      className="certificate-data"
      onClick={() => props.setSelectedImg(props.img)}
    >

      <img 
        src={props.img} 
        alt={props.name} 
        className="certificate-img"
      />

      <h3 className="certificate-name">{props.name}</h3>
      <p className="certificate-duration">{props.duration}</p>

    </div>
  );
};

export default CertificateItem;