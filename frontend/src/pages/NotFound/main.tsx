import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="text-center py-20">
      <h2 className="text-3xl font-bold mb-2">Página não encontrada</h2>
      <p className="text-gray-600 mb-6">A página que você tentou acessar não existe.</p>
      <Link to="/" className="px-4 py-2 bg-blue-600 text-white rounded">
        Voltar para o início
      </Link>
    </div>
  );
};

export default NotFoundPage;
