import React, { useState } from 'react';
import { certificate } from '../../Data';
import './Certificate.css';
import CertificateItem from '../../components/CertificateItem';

import { FaTimes } from 'react-icons/fa';

export default function Certificate() {

  const [filter, setFilter] = useState('all');
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section className='section container'>
      <div className='certificate'>

        <h2 className="section-title">
          My <span>Certificates</span>
        </h2>

        <div className="certificate-nav">
          <button 
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            All
          </button>

          <button 
            className={filter === 'course' ? 'active' : ''}
            onClick={() => setFilter('course')}
          >
            Course
          </button>

          <button 
            className={filter === 'intern' ? 'active' : ''}
            onClick={() => setFilter('intern')}
          >
            Internship
          </button>

          <button 
            className={filter === 'achievement' ? 'active' : ''}
            onClick={() => setFilter('achievement')}
          >
            Achievements
          </button>
        </div>

        {(filter === 'all' || filter === 'course') && (
          <div className='certificate-course'>
            <h3 className="section-subtitle">Course Certificate</h3>

            <div className="certificate-info">
              {certificate
                .filter(item => item.mode === 'course')
                .map(item => (
                  <CertificateItem 
                    key={item.id} 
                    {...item}
                    setSelectedImg={setSelectedImg}
                  />
              ))}
            </div>
          </div>
        )}

        {(filter === 'all' || filter === 'intern') && (
          <div className='certificate-intern'>
            <h3 className="section-subtitle">Internship Certificate</h3>

            <div className="certificate-info">
              {certificate
                .filter(item => item.mode === 'intern')
                .map(item => (
                  <CertificateItem 
                    key={item.id} 
                    {...item}
                    setSelectedImg={setSelectedImg}
                  />
              ))}
            </div>
          </div>
        )}

        {(filter === 'all' || filter === 'achievement') && (
          <div className='certificate-intern'>
            <h3 className="section-subtitle">Achievements</h3>

            <div className="certificate-info">
              {certificate
                .filter(item => item.mode === 'achievement')
                .map(item => (
                  <CertificateItem 
                    key={item.id} 
                    {...item}
                    setSelectedImg={setSelectedImg}
                  />
              ))}
            </div>
          </div>
        )}

        {selectedImg && (
          <div className="certificate-modal">
            
            <button 
              className="close-btn"
              onClick={() => setSelectedImg(null)}
            >
              <FaTimes />
            </button>

            <img 
              src={selectedImg} 
              alt="preview"
              className="modal-img"
            />
          </div>
        )}

      </div>
    </section>
  );
}