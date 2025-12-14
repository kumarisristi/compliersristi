"use client";

import { useState } from 'react';
import { Search, Code, Database, Globe, Menu, X, Play, Github, Twitter, Linkedin } from 'lucide-react';
import CodeEditor from './CodeEditor';

const languages = [
  { name: 'Python', emoji: '🐍' },
  { name: 'Java', emoji: '☕' },
  { name: 'JavaScript', emoji: '🟨' },
  { name: 'C++', emoji: '⚡' },
  { name: 'C', emoji: '🔧' },
  { name: 'Ruby', emoji: '💎' },
  { name: 'Go', emoji: '🐹' },
  { name: 'Rust', emoji: '🦀' },
  { name: 'PHP', emoji: '🐘' },
  { name: 'Swift', emoji: '🦉' },
];

const webTech = [
  { name: 'HTML/CSS/JS', emoji: '🌐' },
  { name: 'React', emoji: '⚛️' },
  { name: 'Vue.js', emoji: '💚' },
  { name: 'Angular', emoji: '🅰️' },
  { name: 'Node.js', emoji: '🟢' },
  { name: 'TypeScript', emoji: '🔷' },
];

const databases = [
  { name: 'MySQL', emoji: '🗄️' },
  { name: 'PostgreSQL', emoji: '🐘' },
  { name: 'MongoDB', emoji: '🍃' },
  { name: 'SQLite', emoji: '📱' },
  { name: 'Redis', emoji: '🔴' },
];

const languageMap: { [key: string]: string } = {
  'Python': 'python',
  'Java': 'java',
  'JavaScript': 'javascript',
  'C++': 'cpp',
  'C': 'c',
  'Ruby': 'ruby',
  'Go': 'go',
  'Rust': 'rust',
  'PHP': 'php',
  'Swift': 'swift',
  'HTML/CSS/JS': 'html',
  'React': 'javascript',
  'Vue.js': 'javascript',
  'Angular': 'javascript',
  'Node.js': 'javascript',
  'TypeScript': 'typescript',
  'MySQL': 'sql',
  'PostgreSQL': 'sql',
  'MongoDB': 'javascript',
  'SQLite': 'sql',
  'Redis': 'javascript',
};

export default function CodeCompiler() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'languages' | 'web' | 'databases'>('all');
  const [showEditor, setShowEditor] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('');

  const filteredLanguages = languages.filter(lang =>
    lang.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredWebTech = webTech.filter(tech =>
    tech.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredDatabases = databases.filter(db =>
    db.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openEditor = (language: string) => {
    setSelectedLanguage(language);
    setShowEditor(true);
  };

  const closeEditor = () => {
    setShowEditor(false);
    setSelectedLanguage('');
  };

  if (showEditor) {
    return <CodeEditor selectedLanguage={selectedLanguage} onBack={closeEditor} />;
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Code className="h-8 w-8 text-purple-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">CodeCompiler</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="hover:text-purple-600 transition-colors text-gray-700">Home</a>
              <a href="#" className="hover:text-purple-600 transition-colors text-gray-700">Docs</a>
              <a href="#" className="hover:text-purple-600 transition-colors text-gray-700">About</a>
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors">Login</button>
              <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition-colors">Sign Up</button>
            </div>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <a href="#" className="block py-2 hover:text-purple-600 transition-colors text-gray-700">Home</a>
              <a href="#" className="block py-2 hover:text-purple-600 transition-colors text-gray-700">Docs</a>
              <a href="#" className="block py-2 hover:text-purple-600 transition-colors text-gray-700">About</a>
              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg mt-2 transition-colors">Login</button>
              <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg mt-2 transition-colors">Sign Up</button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Write, Run & Share Code Online
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Experience the power of coding with our interactive compiler. Support for multiple languages, instant execution, and seamless sharing.
          </p>
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
            Try it now
          </button>
        </div>
      </section>

      {/* Search Bar */}
      <section className="pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search languages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 placeholder-gray-500"
            />
          </div>
        </div>
      </section>

      {/* Category Buttons */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center space-x-4 flex-wrap">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-6 py-2 rounded-lg transition-colors ${activeTab === 'all' ? 'bg-purple-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
            >
              All
            </button>
            <button
              onClick={() => setActiveTab('languages')}
              className={`px-6 py-2 rounded-lg transition-colors ${activeTab === 'languages' ? 'bg-purple-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
            >
              Programming Languages
            </button>
            <button
              onClick={() => setActiveTab('web')}
              className={`px-6 py-2 rounded-lg transition-colors ${activeTab === 'web' ? 'bg-purple-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
            >
              Web Technologies
            </button>
            <button
              onClick={() => setActiveTab('databases')}
              className={`px-6 py-2 rounded-lg transition-colors ${activeTab === 'databases' ? 'bg-purple-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
            >
              Databases
            </button>
          </div>
        </div>
      </section>

      {/* All Items Combined */}
      {activeTab === 'all' && (
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {[...filteredLanguages, ...filteredWebTech, ...filteredDatabases].map((item, index) => (
                <div
                  key={item.name}
                  className="bg-gray-50 border border-gray-200 rounded-xl p-6 hover:bg-gray-100 hover:scale-105 transition-all duration-300 cursor-pointer group shadow-md"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="text-4xl mb-4 text-center">{item.emoji}</div>
                  <h3 className="text-xl font-semibold text-center mb-4 text-gray-900">{item.name}</h3>
                  <button
                    onClick={() => openEditor(languageMap[item.name] || 'javascript')}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center group-hover:shadow-lg"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Run Code
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Programming Languages */}
      {activeTab === 'languages' && (
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Popular Programming Languages</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredLanguages.map((lang, index) => (
                <div
                  key={lang.name}
                  className="bg-gray-50 border border-gray-200 rounded-xl p-6 hover:bg-gray-100 hover:scale-105 transition-all duration-300 cursor-pointer group shadow-md"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-4xl mb-4 text-center">{lang.emoji}</div>
                  <h3 className="text-xl font-semibold text-center mb-4 text-gray-900">{lang.name}</h3>
                  <button
                    onClick={() => openEditor(languageMap[lang.name] || 'javascript')}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center group-hover:shadow-lg"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Run Code
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Web Technologies */}
      {activeTab === 'web' && (
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Web Development</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredWebTech.map((tech, index) => (
                <div
                  key={tech.name}
                  className="bg-gray-50 border border-gray-200 rounded-xl p-6 hover:bg-gray-100 hover:scale-105 transition-all duration-300 cursor-pointer group shadow-md"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-4xl mb-4 text-center">{tech.emoji}</div>
                  <h3 className="text-xl font-semibold text-center mb-4 text-gray-900">{tech.name}</h3>
                  <button
                    onClick={() => openEditor(languageMap[tech.name] || 'javascript')}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center group-hover:shadow-lg"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Run Code
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Databases */}
      {activeTab === 'databases' && (
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Databases</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredDatabases.map((db, index) => (
                <div
                  key={db.name}
                  className="bg-gray-50 border border-gray-200 rounded-xl p-6 hover:bg-gray-100 hover:scale-105 transition-all duration-300 cursor-pointer group shadow-md"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-4xl mb-4 text-center">{db.emoji}</div>
                  <h3 className="text-xl font-semibold text-center mb-4 text-gray-900">{db.name}</h3>
                  <button
                    onClick={() => openEditor(languageMap[db.name] || 'javascript')}
                    className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center group-hover:shadow-lg"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Run Code
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-100 border-t border-gray-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <Code className="h-8 w-8 text-purple-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">CodeCompiler</span>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-purple-600 transition-colors text-gray-600">
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-purple-600 transition-colors text-gray-600">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-purple-600 transition-colors text-gray-600">
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="mt-8 text-center text-gray-500">
            <p>&copy; 2024 CodeCompiler. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}