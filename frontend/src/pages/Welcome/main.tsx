import React from 'react';

const WelcomePage = () => {
  return (
    <div className="py-12">
      <div className="bg-white rounded shadow p-8">
        <h1 className="text-2xl font-bold mb-2">
          Bem-vindo ao Sistema de Gerenciamento de Transporte Escolar
        </h1>
        <p className="text-gray-600 mb-4">
          Plataforma preparada para gerenciar frota, motoristas, escolas e estudantes. Esta é a base
          inicial pronta para receber os recursos do sistema.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 border rounded">
            <h3 className="font-medium">Dashboard</h3>
            <p className="text-sm text-gray-500">
              Visão consolidada dos recursos ativos e monitoramento.
            </p>
          </div>

          <div className="p-4 border rounded">
            <h3 className="font-medium">Cadastro</h3>
            <p className="text-sm text-gray-500">
              Estruturas de cadastro para veículos, motoristas, escolas e estudantes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
