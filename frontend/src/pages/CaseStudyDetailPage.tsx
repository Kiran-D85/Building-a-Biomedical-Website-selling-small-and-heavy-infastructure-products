import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Target, Lightbulb, TrendingUp, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { caseStudies } from '@/lib/data';

export default function CaseStudyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const study = caseStudies.find(s => s.id === id);

  if (!study) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Case Study Not Found</h1>
        <Button onClick={() => navigate('/case-studies')} className="bg-purple-600 hover:bg-purple-700 text-white">
          Back to Case Studies
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner with Background Image */}
      <div 
        className="relative pt-32 pb-40 px-4 flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${study.image})` }}
      >
        <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-sm" />
        <div className="container mx-auto relative z-10 text-center max-w-4xl">
          <button onClick={() => navigate('/case-studies')} className="inline-flex items-center text-white/80 hover:text-white font-medium mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to all case studies
          </button>
          <p className="text-pink-400 font-bold uppercase tracking-widest mb-4">Client: {study.client}</p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-md">
            {study.title}
          </h1>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="container mx-auto px-4 -mt-20 relative z-20 pb-20">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-8 md:p-12 flex flex-col lg:flex-row gap-12">
          
          {/* Left Column: The Narrative (Challenge & Solution) */}
          <div className="lg:w-2/3 space-y-12">
            <section>
              <div className="flex items-center mb-4">
                <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center mr-4">
                  <Target className="h-5 w-5 text-red-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">The Challenge</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed border-l-4 border-gray-200 pl-6">
                {study.challenge}
              </p>
            </section>

            <section>
              <div className="flex items-center mb-4">
                <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center mr-4">
                  <Lightbulb className="h-5 w-5 text-purple-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Our Solution</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed border-l-4 border-purple-200 pl-6">
                {study.solution}
              </p>
            </section>
          </div>

          {/* Right Column: Metrics & Results */}
          <div className="lg:w-1/3 bg-gray-50 rounded-xl p-8 border border-gray-100 h-fit">
            <div className="flex items-center mb-6">
              <TrendingUp className="h-6 w-6 text-green-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">Key Results</h3>
            </div>
            
            <ul className="space-y-4 mb-10">
              {study.results.map((result, idx) => (
                <li key={idx} className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-green-500 mr-3 shrink-0" />
                  <span className="text-gray-700 font-medium">{result}</span>
                </li>
              ))}
            </ul>

            <div className="pt-8 border-t border-gray-200">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Project Metrics</h4>
              <div className="space-y-4">
                {Object.entries(study.metrics).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center">
                    <span className="text-gray-600">{key}</span>
                    <span className="font-bold text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button className="w-full mt-10 bg-purple-600 hover:bg-purple-700 text-white h-12" asChild>
              <Link to="/contact">Transform Your Facility <ArrowRight className="h-4 w-4 ml-2" /></Link>
            </Button>
          </div>

        </div>
      </div>
    </div>
  );
}