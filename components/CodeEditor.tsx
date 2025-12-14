"use client";

import { useState, useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import {
  Play,
  Share,
  Save,
  FileText,
  User,
  Settings,
  Moon,
  Sun,
  ChevronDown,
  Search,
  X,
  Copy,
  Download,
  Upload,
  Github,
  Zap,
  Terminal,
  AlertCircle,
  CheckCircle,
  Clock,
  HardDrive,
  Code as CodeIcon,
  Menu,
  Maximize,
  Minimize,
  RotateCcw,
  Eye,
  EyeOff
} from 'lucide-react';

const languages = [
  { name: 'Python', value: 'python', emoji: '🐍', extension: 'py', judge0Id: 71 },
  { name: 'Java', value: 'java', emoji: '☕', extension: 'java', judge0Id: 62 },
  { name: 'JavaScript', value: 'javascript', emoji: '🟨', extension: 'js', judge0Id: 63 },
  { name: 'C++', value: 'cpp', emoji: '⚡', extension: 'cpp', judge0Id: 54 },
  { name: 'C', value: 'c', emoji: '🔧', extension: 'c', judge0Id: 50 },
  { name: 'Ruby', value: 'ruby', emoji: '💎', extension: 'rb', judge0Id: 72 },
  { name: 'Go', value: 'go', emoji: '🐹', extension: 'go', judge0Id: 60 },
  { name: 'Rust', value: 'rust', emoji: '🦀', extension: 'rs', judge0Id: 73 },
  { name: 'PHP', value: 'php', emoji: '🐘', extension: 'php', judge0Id: 68 },
  { name: 'Swift', value: 'swift', emoji: '🦉', extension: 'swift', judge0Id: 83 },
  { name: 'Kotlin', value: 'kotlin', emoji: '🎯', extension: 'kt', judge0Id: 78 },
  { name: 'TypeScript', value: 'typescript', emoji: '🔷', extension: 'ts', judge0Id: 74 },
  { name: 'C#', value: 'csharp', emoji: '💜', extension: 'cs', judge0Id: 51 },
  { name: 'R', value: 'r', emoji: '📊', extension: 'r', judge0Id: 80 },
  { name: 'Perl', value: 'perl', emoji: '🐪', extension: 'pl', judge0Id: 85 },
  { name: 'HTML', value: 'html', emoji: '🌐', extension: 'html', judge0Id: null },
  { name: 'SQL', value: 'sql', emoji: '🗄️', extension: 'sql', judge0Id: 82 },
];

const themes = [
  { name: 'VS Code Dark', value: 'vs-dark' },
  { name: 'VS Code Light', value: 'vs' },
  { name: 'Monokai', value: 'monokai' },
  { name: 'Dracula', value: 'dracula' },
  { name: 'GitHub', value: 'github' },
];

const templates = {
  python: `# Hello World in Python
print("Hello, World!")

# Your code here
`,
  java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        // Your code here
    }
}
`,
  javascript: `// Hello World in JavaScript
console.log("Hello, World!");

// Your code here
`,
  cpp: `#include <iostream>

int main() {
    std::cout << "Hello, World!" << std::endl;
    // Your code here
    return 0;
}
`,
  c: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    // Your code here
    return 0;
}
`,
  php: `<?php
// Hello World in PHP
echo "Hello, World!\\n";

// Your PHP code here

// Example: Variables and output
$name = "PHP Developer";
echo "Welcome, " . $name . "!\\n";

// Example: Arrays
$languages = array("PHP", "JavaScript", "Python");
echo "Languages: " . implode(", ", $languages) . "\\n";
?>
`,
  ruby: `# Hello World in Ruby
puts "Hello, World!"

# Your Ruby code here

# Example: Variables and methods
name = "Ruby Developer"
puts "Welcome, #{name}!"

# Example: Arrays
languages = ["Ruby", "Python", "JavaScript"]
puts "Languages: #{languages.join(', ')}"
`,
  go: `package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
    // Your Go code here

    // Example: Variables
    name := "Go Developer"
    fmt.Printf("Welcome, %s!\\n", name)

    // Example: Slices
    languages := []string{"Go", "Rust", "C++"}
    fmt.Printf("Languages: %v\\n", languages)
}
`,
  rust: `fn main() {
    println!("Hello, World!");
    // Your Rust code here

    // Example: Variables
    let name = "Rust Developer";
    println!("Welcome, {}!", name);

    // Example: Vectors
    let languages = vec!["Rust", "Go", "C++"];
    println!("Languages: {:?}", languages);
}
`,
  swift: `// Hello World in Swift
print("Hello, World!")

// Your Swift code here

// Example: Variables and strings
let name = "Swift Developer"
print("Welcome, \\(name)!")

// Example: Arrays
let languages = ["Swift", "Kotlin", "TypeScript"]
print("Languages: \\(languages.joined(separator: ", "))")
`,
  kotlin: `fun main() {
    println("Hello, World!")
    // Your Kotlin code here

    // Example: Variables
    val name = "Kotlin Developer"
    println("Welcome, \$name!")

    // Example: Lists
    val languages = listOf("Kotlin", "Java", "Swift")
    println("Languages: \${languages.joinToString(\", \")}")
}
`,
  typescript: `// Hello World in TypeScript
console.log("Hello, World!");

// Your TypeScript code here

// Example: Variables with types
const name: string = "TypeScript Developer";
console.log(\`Welcome, \${name}!\`);

// Example: Arrays
const languages: string[] = ["TypeScript", "JavaScript", "Node.js"];
console.log(\`Languages: \${languages.join(\", \")}\`);

// Example: Interfaces
interface Developer {
    name: string;
    language: string;
}

const dev: Developer = { name: "You", language: "TypeScript" };
console.log(dev);
`,
  csharp: `using System;

class Program {
    static void Main(string[] args) {
        Console.WriteLine("Hello, World!");
        // Your C# code here

        // Example: Variables
        string name = "C# Developer";
        Console.WriteLine(\$\"Welcome, {name}!\");

        // Example: Arrays
        string[] languages = { "C#", "F#", ".NET" };
        Console.WriteLine(\$\"Languages: {string.Join(\", \", languages)}\`);
    }
}
`,
  r: `# Hello World in R
print("Hello, World!")

# Your R code here

# Example: Variables
name <- "R Developer"
cat("Welcome,", name, "!\\n")

# Example: Vectors
languages <- c("R", "Python", "Julia")
cat("Languages:", paste(languages, collapse = ", "), "\\n")
`,
  perl: `#!/usr/bin/perl
# Hello World in Perl
print "Hello, World!\\n";

# Your Perl code here

# Example: Variables
my \$name = "Perl Developer";
print "Welcome, \$name!\\n";

# Example: Arrays
my @languages = ("Perl", "Python", "Ruby");
print "Languages: " . join(", ", @languages) . "\\n";
`,
  html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Web Page</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #f0f0f0;
        }
        h1 {
            color: #333;
        }
    </style>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>This is my first web page.</p>

    <!-- Your HTML code here -->
</body>
</html>
`,
  sql: `-- SQL Query Example
-- Select all users from a table
SELECT * FROM users;

-- Insert a new user
-- INSERT INTO users (name, email) VALUES ('John Doe', 'john@example.com');

-- Update user information
-- UPDATE users SET name = 'Jane Doe' WHERE id = 1;

-- Delete a user
-- DELETE FROM users WHERE id = 1;

-- Your SQL queries here
`,
  // Add more templates as needed
};

interface CodeEditorProps {
  selectedLanguage: string;
  onBack: () => void;
}

export default function CodeEditor({ selectedLanguage, onBack }: CodeEditorProps) {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState(selectedLanguage);
  const [theme, setTheme] = useState('vs-dark');
  const [output, setOutput] = useState('');
  const [input, setInput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [fontSize, setFontSize] = useState(14);
  const [tabSize, setTabSize] = useState(4);
  const [wordWrap, setWordWrap] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [activeTab, setActiveTab] = useState<'output' | 'errors' | 'input'>('output');
  const [executionTime, setExecutionTime] = useState<number | null>(null);
  const [memoryUsage, setMemoryUsage] = useState<number | null>(null);
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 });
  const [isFullscreen, setIsFullscreen] = useState(false);

  const editorRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const lang = languages.find(l => l.value === language);
    if (lang && templates[lang.value as keyof typeof templates]) {
      setCode(templates[lang.value as keyof typeof templates]);
    }
  }, [language]);

  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor;

    // Configure Monaco
    monaco.editor.defineTheme('monokai', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '75715e' },
        { token: 'keyword', foreground: 'f92672' },
        { token: 'string', foreground: 'e6db74' },
      ],
      colors: {
        'editor.background': '#272822',
      }
    });

    monaco.editor.defineTheme('dracula', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6272a4' },
        { token: 'keyword', foreground: 'ff79c6' },
        { token: 'string', foreground: 'f1fa8c' },
      ],
      colors: {
        'editor.background': '#282a36',
      }
    });

    monaco.editor.defineTheme('github', {
      base: 'vs',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6a737d' },
        { token: 'keyword', foreground: 'd73a49' },
        { token: 'string', foreground: '032f62' },
      ],
      colors: {
        'editor.background': '#ffffff',
      }
    });

    editor.onDidChangeCursorPosition((e: any) => {
      setCursorPosition({ line: e.position.lineNumber, column: e.position.column });
    });
  };

  const runCode = async () => {
    setIsRunning(true);
    setExecutionTime(null);
    setMemoryUsage(null);
    setOutput('');
    setActiveTab('output');

    const currentLang = languages.find(l => l.value === language);
    if (!currentLang) {
      setOutput('Error: Language not supported');
      setIsRunning(false);
      return;
    }

    if (language === 'html') {
      // For HTML, render the code directly
      setExecutionTime(0);
      setMemoryUsage(0);
      setOutput(code);
      setIsRunning(false);
      return;
    }

    try {
      // Step 1: Submit code to Judge0
      const RAPIDAPI_KEY = process.env.NEXT_PUBLIC_RAPIDAPI_KEY || 'YOUR_RAPIDAPI_KEY_HERE';

      if (RAPIDAPI_KEY === 'YOUR_RAPIDAPI_KEY_HERE') {
        setOutput(`🔑 API Key Required!\\n\\nSetup Instructions:\\n1. Visit rapidapi.com/judge0-official/api/judge0-ce\\n2. Subscribe to FREE plan (50 requests/day)\\n3. Copy your X-RapidAPI-Key\\n4. Create .env.local file and add: NEXT_PUBLIC_RAPIDAPI_KEY=your_key_here\\n\\nThen refresh and try again.`);
        setIsRunning(false);
        return;
      }

      const submitResponse = await fetch('https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=false', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-RapidAPI-Key': RAPIDAPI_KEY,
          'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
        },
        body: JSON.stringify({
          language_id: currentLang.judge0Id,
          source_code: code,
          stdin: input
        })
      });

      if (!submitResponse.ok) {
        throw new Error(`API Error: ${submitResponse.status} ${submitResponse.statusText}`);
      }

      const submitData = await submitResponse.json();
      const token = submitData.token;

      // Step 2: Poll for results
      let attempts = 0;
      const maxAttempts = 10;

      while (attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 1000));

        const resultResponse = await fetch(`https://judge0-ce.p.rapidapi.com/submissions/${token}?base64_encoded=false`, {
          headers: {
            'X-RapidAPI-Key': RAPIDAPI_KEY,
            'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
          }
        });

        if (!resultResponse.ok) {
          throw new Error(`API Error: ${resultResponse.status} ${resultResponse.statusText}`);
        }

        const resultData = await resultResponse.json();

        if (resultData.status.id > 2) {
          // Execution completed
          const time = resultData.time ? parseFloat(resultData.time) * 1000 : 0;
          const memory = resultData.memory || 0;

          setExecutionTime(time);
          setMemoryUsage(memory / 1024); // Convert KB to MB

          let outputText = '';

          if (resultData.status.id === 3) {
            // Accepted/Success
            outputText = resultData.stdout || 'Program executed successfully (no output)';
          } else if (resultData.status.id === 6) {
            // Compilation Error
            setActiveTab('errors');
            outputText = `Compilation Error:\\n${resultData.compile_output || 'Unknown compilation error'}`;
          } else {
            // Other errors
            setActiveTab('errors');
            outputText = `Error (${resultData.status.description}):\\n${resultData.stderr || resultData.compile_output || 'Unknown error'}`;
          }

          setOutput(outputText);
          break;
        }

        attempts++;
      }

      if (attempts >= maxAttempts) {
        setOutput('Error: Execution timeout. Please try again.');
      }

    } catch (error) {
      setOutput(`Network Error: ${error instanceof Error ? error.message : 'Unknown error occurred'}`);
    } finally {
      setIsRunning(false);
    }
  };

  const clearOutput = () => {
    setOutput('');
    setExecutionTime(null);
    setMemoryUsage(null);
  };

  const downloadCode = () => {
    const lang = languages.find(l => l.value === language);
    const extension = lang?.extension || 'txt';
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code.${extension}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const uploadFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCode(e.target?.result as string);
      };
      reader.readAsText(file);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    // Show toast notification
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
    setTheme(isDark ? 'vs' : 'vs-dark');
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'} transition-colors duration-300`}>
      {/* Top Navigation */}
      <nav className={`flex items-center justify-between px-4 py-3 border-b ${isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'} shadow-sm`}>
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="text-purple-400 hover:text-purple-300 transition-colors">
            ← Back
          </button>
          <CodeIcon className="h-8 w-8 text-purple-400" />
          <span className="text-xl font-bold">CodeCompiler</span>
        </div>

        <div className="flex items-center space-x-2">
          {/* Language Selector */}
          <div className="relative">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className={`px-3 py-2 rounded-lg border ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-purple-500`}
            >
              {languages.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.emoji} {lang.name}
                </option>
              ))}
            </select>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {/* Run Button */}
          <button
            onClick={runCode}
            disabled={isRunning}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors disabled:opacity-50"
          >
            <Play className="h-4 w-4" />
            <span>{isRunning ? 'Running...' : 'Run'}</span>
          </button>

          {/* Other Buttons */}
          <button className={`p-2 rounded-lg ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}>
            <Share className="h-5 w-5" />
          </button>
          <button onClick={downloadCode} className={`p-2 rounded-lg ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}>
            <Download className="h-5 w-5" />
          </button>
          <button className={`p-2 rounded-lg ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}>
            <Save className="h-5 w-5" />
          </button>
          <button className={`p-2 rounded-lg ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}>
            <FileText className="h-5 w-5" />
          </button>

          {/* Settings */}
          <button
            onClick={() => setShowSettings(!showSettings)}
            className={`p-2 rounded-lg ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
          >
            <Settings className="h-5 w-5" />
          </button>

          <button className={`p-2 rounded-lg ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}>
            <User className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Settings Panel */}
      {showSettings && (
        <div className={`absolute top-16 right-4 z-50 w-80 p-4 rounded-lg shadow-lg border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Settings</h3>
            <button onClick={() => setShowSettings(false)} className="text-gray-400 hover:text-gray-600">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Theme</label>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                {themes.map((t) => (
                  <option key={t.value} value={t.value}>{t.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Font Size: {fontSize}px</label>
              <input
                type="range"
                min="10"
                max="24"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Tab Size: {tabSize}</label>
              <input
                type="range"
                min="2"
                max="8"
                value={tabSize}
                onChange={(e) => setTabSize(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="wordWrap"
                checked={wordWrap}
                onChange={(e) => setWordWrap(e.target.checked)}
                className="mr-2"
              />
              <label htmlFor="wordWrap" className="text-sm">Word Wrap</label>
            </div>
          </div>
        </div>
      )}

      {/* Main Editor Area */}
      <div className={`flex ${isFullscreen ? 'h-screen' : 'h-[calc(100vh-120px)]'}`}>
        {/* Code Editor */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between px-4 py-2 border-b border-gray-700 bg-gray-800">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">main.{languages.find(l => l.value === language)?.extension || 'txt'}</span>
              <button onClick={copyCode} className="text-gray-400 hover:text-white transition-colors">
                <Copy className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center space-x-2">
              <input
                ref={fileInputRef}
                type="file"
                onChange={uploadFile}
                className="hidden"
                accept=".py,.java,.js,.cpp,.c,.rb,.go,.rs,.php,.swift,.kt,.ts,.txt"
              />
              <button onClick={() => fileInputRef.current?.click()} className="text-gray-400 hover:text-white transition-colors">
                <Upload className="h-4 w-4" />
              </button>
              <button onClick={toggleFullscreen} className="text-gray-400 hover:text-white transition-colors">
                {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex-1">
            <Editor
              height="100%"
              language={language}
              value={code}
              theme={theme}
              onChange={(value) => setCode(value || '')}
              onMount={handleEditorDidMount}
              options={{
                fontSize: fontSize,
                tabSize: tabSize,
                wordWrap: wordWrap ? 'on' : 'off',
                minimap: { enabled: true },
                lineNumbers: 'on',
                folding: true,
                autoClosingBrackets: 'always',
                autoClosingQuotes: 'always',
                suggestOnTriggerCharacters: true,
                quickSuggestions: true,
                parameterHints: { enabled: true },
                hover: { enabled: true },
                contextmenu: true,
                mouseWheelZoom: true,
                multiCursorModifier: 'ctrlCmd',
                renderWhitespace: 'selection',
                scrollBeyondLastLine: false,
              }}
            />
          </div>
        </div>

        {/* Output Panel */}
        <div className={`w-96 border-l ${isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'} flex flex-col`}>
          <div className="flex items-center border-b border-gray-700">
            <button
              onClick={() => setActiveTab('output')}
              className={`px-4 py-2 text-sm ${activeTab === 'output' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}
            >
              Output
            </button>
            <button
              onClick={() => setActiveTab('errors')}
              className={`px-4 py-2 text-sm ${activeTab === 'errors' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}
            >
              Errors
            </button>
            <button
              onClick={() => setActiveTab('input')}
              className={`px-4 py-2 text-sm ${activeTab === 'input' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}
            >
              Input
            </button>
            <div className="ml-auto flex items-center space-x-2 px-2">
              <button onClick={clearOutput} className="text-gray-400 hover:text-white transition-colors">
                <RotateCcw className="h-4 w-4" />
              </button>
              <button onClick={() => setShowInput(!showInput)} className="text-gray-400 hover:text-white transition-colors">
                {showInput ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {activeTab === 'output' && (
            <div className="flex-1 p-4 overflow-auto">
              {language === 'html' && output ? (
                <div className="w-full h-full">
                  <div className="mb-2 text-sm text-gray-600 dark:text-gray-400">
                    HTML Preview:
                  </div>
                  <div className="border rounded bg-white min-h-[400px]">
                    <iframe
                      srcDoc={output}
                      className="w-full h-full border-0 rounded"
                      title="HTML Output"
                      sandbox="allow-scripts allow-same-origin"
                      style={{ minHeight: '400px' }}
                      onError={(e) => console.log('iframe error', e)}
                    />
                  </div>
                </div>
              ) : (
                <pre className={`text-sm font-mono ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{output || 'Click "Run" to execute your code...'}</pre>
              )}
            </div>
          )}

          {activeTab === 'errors' && (
            <div className="flex-1 p-4 overflow-auto">
              <div className="text-sm text-red-400">No errors found.</div>
            </div>
          )}

          {activeTab === 'input' && (
            <div className="flex-1 p-4">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter input for your program..."
                className={`w-full h-full p-2 rounded border font-mono text-sm resize-none ${isDark ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'}`}
              />
            </div>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <div className={`flex items-center justify-between px-4 py-2 border-t ${isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'} text-sm`}>
        <div className="flex items-center space-x-4">
          <span>{languages.find(l => l.value === language)?.name || 'Unknown'}</span>
          <span>Ln {cursorPosition.line}, Col {cursorPosition.column}</span>
          <span>UTF-8</span>
          <span>{code.length} chars</span>
        </div>
        <div className="flex items-center space-x-4">
          {executionTime && (
            <span className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{executionTime}ms</span>
            </span>
          )}
          {memoryUsage && (
            <span className="flex items-center space-x-1">
              <HardDrive className="h-4 w-4" />
              <span>{Math.round(memoryUsage)}MB</span>
            </span>
          )}
          <span className="text-green-400">Ready</span>
        </div>
      </div>
    </div>
  );
}