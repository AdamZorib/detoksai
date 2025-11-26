import React, { useState } from 'react';
import { generateDomainIdeas } from '../services/geminiService';
import { BusinessIdea, LoadingState } from '../types';
import { BrainCircuit, Loader2, Lightbulb } from 'lucide-react';
import Button from './Button';

const IdeaGenerator: React.FC = () => {
  const [ideas, setIdeas] = useState<BusinessIdea[]>([]);
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);

  const handleGenerate = async () => {
    setStatus(LoadingState.LOADING);
    const result = await generateDomainIdeas();
    setIdeas(result);
    setStatus(LoadingState.SUCCESS);
  };

  return (
    <section className="py-24 px-4 relative z-10 max-w-6xl mx-auto">
      <div className="glass-panel rounded-2xl p-8 md:p-12 border border-emerald-500/20 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none"></div>

        <div className="flex flex-col md:flex-row gap-10 items-start">
          
          {/* Left Column: CTA */}
          <div className="md:w-1/3">
            <div className="bg-emerald-500/10 p-3 rounded-lg inline-block mb-4">
              <BrainCircuit className="text-emerald-400" size={32} />
            </div>
            <h2 className="text-3xl font-bold mb-4">Nie masz jeszcze pomysłu?</h2>
            <p className="text-gray-400 mb-6">
              Sprawdź potencjał biznesowy domeny <strong>detoksAI.pl</strong>. 
              Wykorzystaj naszą sztuczną inteligencję, aby wygenerować unikalne koncepcje startupów dopasowane do tej nazwy.
            </p>
            <Button 
              onClick={handleGenerate} 
              disabled={status === LoadingState.LOADING}
              variant="outline"
              className="w-full md:w-auto"
            >
              {status === LoadingState.LOADING ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Analizowanie rynku...
                </>
              ) : (
                <>
                  Generuj Pomysły z AI
                </>
              )}
            </Button>
          </div>

          {/* Right Column: Results */}
          <div className="md:w-2/3 w-full">
            {status === LoadingState.IDLE && (
              <div className="h-full min-h-[300px] flex items-center justify-center border-2 border-dashed border-gray-800 rounded-xl bg-gray-900/50">
                <p className="text-gray-600 text-center">
                  Kliknij przycisk, aby zobaczyć <br/>potencjał tej domeny.
                </p>
              </div>
            )}

            {status === LoadingState.LOADING && (
              <div className="h-full min-h-[300px] flex flex-col items-center justify-center space-y-4">
                <Loader2 className="animate-spin text-emerald-500" size={48} />
                <p className="text-emerald-500/80 animate-pulse">AI przetwarza dane rynkowe...</p>
              </div>
            )}

            {status === LoadingState.SUCCESS && (
              <div className="grid gap-4">
                {ideas.map((idea, index) => (
                  <div 
                    key={index} 
                    className="bg-gray-900/80 border border-gray-800 p-6 rounded-xl hover:border-emerald-500/30 transition-colors animate-fade-in-up"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-1">
                        <Lightbulb className="text-yellow-500" size={20} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white mb-1">{idea.title}</h3>
                        <p className="text-gray-400 text-sm mb-3">{idea.description}</p>
                        <div className="inline-block bg-gray-800 px-2 py-1 rounded text-xs text-emerald-400 font-mono">
                          Cel: {idea.targetAudience}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IdeaGenerator;