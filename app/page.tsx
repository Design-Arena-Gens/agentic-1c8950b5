'use client';

import { useState } from 'react';

export default function Home() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [showBlockageForm, setShowBlockageForm] = useState(false);

  const questions = [
    {
      id: 1,
      text: "Quel est ton plus grand défi actuel ?",
      options: [
        { id: 'a', text: "Pas assez de leads/clients", result: "🎯 Ton frein : ACQUISITION - Tu as besoin d'une stratégie de génération de leads" },
        { id: 'b', text: "Taux de conversion faible", result: "💰 Ton frein : CONVERSION - Ton offre ou ton message doit être optimisé" },
        { id: 'c', text: "Clients qui ne reviennent pas", result: "🔄 Ton frein : RÉTENTION - Tu dois créer de la valeur récurrente" },
        { id: 'd', text: "Débordé par les opérations", result: "⚙️ Ton frein : SYSTÈMES - Il te faut de l'automatisation et de la délégation" }
      ]
    }
  ];

  const handleSelect = (optionId: string) => {
    setSelectedOption(optionId);
  };

  const handleSubmit = () => {
    setShowResult(true);
  };

  const getResult = () => {
    const option = questions[0].options.find(opt => opt.id === selectedOption);
    return option?.result || '';
  };

  const handleBlockageClick = () => {
    setShowBlockageForm(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Pourquoi ton business ne grandit plus
              <span className="block text-purple-400 mt-2">(la vraie raison)</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 font-semibold">
              "La plupart des entreprises pensent grandir… mais elles ne savent même pas pourquoi elles stagnent."
            </p>
          </div>

          {/* Video Section */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-12 border border-white/20">
            <div className="aspect-video bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative z-10 text-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:scale-110 transition-transform">
                  <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-purple-600 border-b-[12px] border-b-transparent ml-1"></div>
                </div>
                <p className="text-white text-lg font-semibold">Regarde la vidéo complète</p>
              </div>
            </div>

            <div className="text-white space-y-4">
              <p className="text-lg leading-relaxed">
                <strong>Si ton business ne grandit plus, ce n'est pas parce que ton produit est mauvais.</strong>
              </p>
              <p className="text-lg leading-relaxed">
                C'est souvent parce que tu n'as pas identifié ton vrai frein.
              </p>
              <p className="text-lg leading-relaxed">
                Aujourd'hui, je te montre <span className="text-purple-300 font-semibold">le test en 1 minute</span> que j'utilise avec mes clients pour débloquer <span className="text-purple-300 font-semibold">+20 à +40% de croissance en 90 jours.</span>
              </p>
            </div>
          </div>

          {/* Quiz Section */}
          {!showResult && (
            <div className="bg-white rounded-2xl p-8 shadow-2xl mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">
                🎯 Test en 1 minute
              </h2>
              <p className="text-gray-600 mb-8 text-center">Identifie ton frein principal</p>

              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-6">
                  {questions[0].text}
                </h3>

                <div className="space-y-4">
                  {questions[0].options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleSelect(option.id)}
                      className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-200 ${
                        selectedOption === option.id
                          ? 'border-purple-600 bg-purple-50 shadow-lg transform scale-[1.02]'
                          : 'border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50/50'
                      }`}
                    >
                      <span className="text-lg font-medium text-gray-800">{option.text}</span>
                    </button>
                  ))}
                </div>
              </div>

              {selectedOption && (
                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-8 rounded-xl text-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                >
                  Voir mon résultat 🚀
                </button>
              )}
            </div>
          )}

          {/* Result Section */}
          {showResult && (
            <div className="bg-white rounded-2xl p-8 shadow-2xl mb-12 border-4 border-purple-500">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                Ton Diagnostic
              </h2>

              <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-6 rounded-xl mb-8">
                <p className="text-2xl font-bold text-gray-900 text-center">
                  {getResult()}
                </p>
              </div>

              <div className="space-y-4 mb-8 text-gray-700">
                <p className="text-lg">
                  <strong>La bonne nouvelle ?</strong> Maintenant que tu connais ton frein principal, tu peux agir dessus de manière ciblée.
                </p>
                <p className="text-lg">
                  C'est exactement ce que je fais avec mes clients pour débloquer <strong>+20 à +40% de croissance en 90 jours.</strong>
                </p>
              </div>

              <button
                onClick={handleBlockageClick}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-5 px-8 rounded-xl text-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
              >
                Je veux débloquer ma croissance 💪
              </button>
            </div>
          )}

          {/* Blockage Form */}
          {showBlockageForm && (
            <div className="bg-white rounded-2xl p-8 shadow-2xl mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                Prêt à passer à l'action ?
              </h2>

              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Ton nom
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-gray-900"
                    placeholder="Jean Dupont"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Ton email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-gray-900"
                    placeholder="jean@entreprise.com"
                  />
                </div>

                <div>
                  <label htmlFor="business" className="block text-sm font-semibold text-gray-700 mb-2">
                    Ton business (optionnel)
                  </label>
                  <input
                    type="text"
                    id="business"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-gray-900"
                    placeholder="Mon Entreprise SAS"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-8 rounded-xl text-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                >
                  Commente BLOCAGE - Je veux ton aide 🚀
                </button>
              </form>

              <p className="text-center text-gray-600 mt-6 text-sm">
                Je te recontacte dans les 24h pour t'aider à identifier ton frein caché
              </p>
            </div>
          )}

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-center text-white shadow-2xl">
            <h2 className="text-3xl font-bold mb-4">
              Prêt à débloquer ta croissance ?
            </h2>
            <p className="text-xl mb-6">
              Commente <strong>BLOCAGE</strong> et je t'aide à identifier ton frein caché
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={handleBlockageClick}
                className="bg-white text-purple-600 font-bold py-4 px-8 rounded-xl text-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.05]"
              >
                Commente BLOCAGE 💬
              </button>
            </div>
          </div>

          {/* SEO Footer */}
          <div className="mt-12 text-center text-gray-300 text-sm">
            <p className="mb-2">
              <strong>Mots-clés :</strong> Stratégies de croissance pour entreprises | Comment débloquer la croissance | Business scaling tips | Conseils marketing pour PME
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
