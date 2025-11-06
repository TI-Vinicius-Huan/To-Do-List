import React from 'react';
import './Tecnologias.css';

// Importe os ícones que você já tem
import reactIcon from '../assets/icons/react.png';
import nodeIcon from '../assets/icons/nodejs.png';
import typeScriptIcon from '../assets/icons/typescript.png';
import javaScriptIcon from '../assets/icons/javascript.png';
import htmlIcon from '../assets/icons/html.png';
import cssIcon from '../assets/icons/css.png';
import postgresqlIcon from '../assets/icons/PostgreSQL.png';
import expoIcon from '../assets/icons/Expo.png';

const Tecnologias = () => {
  const tecnologias = [
    { nome: 'React', icone: reactIcon },
    { nome: 'React Native', icone: reactIcon }, // Usando o mesmo ícone do React
    { nome: 'Node.js', icone: nodeIcon },
    { nome: 'TypeScript', icone: typeScriptIcon },
    { nome: 'JavaScript', icone: javaScriptIcon },
    { nome: 'HTML', icone: htmlIcon },
    { nome: 'CSS', icone: cssIcon },
    { nome: 'PostgreSQL', icone: postgresqlIcon },
    { nome: 'Expo', icone: expoIcon }
  ];

  return (
    <section className="tecnologias-container">
      <h2>Tecnologias</h2>
      <div className="tecnologias-grid">
        {tecnologias.map((tech, index) => (
          <div key={index} className="tecnologia-item">
            <img src={tech.icone} alt={`${tech.nome} icon`} className="tecnologia-icone" />
            <p className="tecnologia-nome">{tech.nome}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Tecnologias;