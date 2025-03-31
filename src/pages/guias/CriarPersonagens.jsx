import React from 'react';
import GuideNavigation from '../../components/GuideNavigation';

const CriarPersonagens = () => (
    <>
        <GuideNavigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-16">
            <h1 className="text-3xl sm:text-4xl font-bold mb-6 sm:mb-8 bg-gradient-to-br from-amber-400 to-amber-600 bg-clip-text text-transparent">Criar Personagens</h1>
            
            <div className="flex flex-col gap-8">
                <div className="p-6 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                    <h2 className="text-xl font-semibold text-amber-400 mb-3">Aviso Importante</h2>
                    <p className="text-slate-300">Nesta primeira versão, as personagens serão criadas através do jogo, sem definir uma história de fundo. Na próxima versão, as personagens serão criadas pelo portal e será obrigatório criar uma história de fundo.</p>
                </div>

                <p className="text-slate-300 text-lg">Descobre como dar vida à tua personagem e criar uma história que ficará gravada na memória de todos.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-4 p-6 bg-white/5 rounded-lg border border-white/10">
                        <h2 className="text-2xl font-semibold text-amber-500">1. História de Origem</h2>
                        <ul className="flex flex-col gap-3 text-slate-300">
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Desenvolve uma história de fundo realista para a tua personagem</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Cria laços familiares que enriqueçam a tua narrativa</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Define motivações claras para as ações da tua personagem</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Considera o passado e como ele influencia o presente</span>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col gap-4 p-6 bg-white/5 rounded-lg border border-white/10">
                        <h2 className="text-2xl font-semibold text-amber-500">2. Personalidade</h2>
                        <ul className="flex flex-col gap-3 text-slate-300">
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Desenvolve traços de caráter consistentes</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Cria maneirismos ou hábitos que tornem a tua personagem memorável</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Estabelece os valores e princípios da tua personagem</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Considera as forças e fraquezas que definem a tua personagem</span>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col gap-4 p-6 bg-white/5 rounded-lg border border-white/10">
                        <h2 className="text-2xl font-semibold text-amber-500">3. Interação com o Mundo</h2>
                        <ul className="flex flex-col gap-3 text-slate-300">
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Reflete sobre como a tua personagem vê o mundo à sua volta</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Decide como ela reage a diferentes situações e pessoas</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Estabelece objetivos a curto e longo prazo</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Considera as relações que queres desenvolver dentro do servidor</span>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col gap-4 p-6 bg-white/5 rounded-lg border border-white/10">
                        <h2 className="text-2xl font-semibold text-amber-500">4. Evolução da Personagem</h2>
                        <ul className="flex flex-col gap-3 text-slate-300">
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Permite que a tua personagem cresça e mude com as experiências</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Adapta-te às circunstâncias e eventos do servidor</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Desenvolve arcos narrativos pessoais ao longo do tempo</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500/80 mt-1">•</span>
                                <span>Mantém a consistência enquanto permites o crescimento</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <p className="text-slate-400 italic mt-4">Lembra-te que o roleplay é uma experiência colaborativa – a tua personagem existe num mundo partilhado com outros jogadores.</p>
            </div>
        </div>
    </>
);

export default CriarPersonagens;