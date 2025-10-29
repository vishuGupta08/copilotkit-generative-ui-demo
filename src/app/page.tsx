"use client";

import { useCopilotAction, useCopilotReadable } from "@copilotkit/react-core";
import { 
  CopilotKitCSSProperties, 
  CopilotSidebar
} from "@copilotkit/react-ui";
import { useState } from "react";
import { 
  StockPriceCardProps, 
  HistoricalStockDataProps,
  StockData
} from "@/lib/types";


export default function CopilotKitPage() {
  const [themeColor, setThemeColor] = useState("#1f2937"); // Dark gray as default
  const [currentDemo, setCurrentDemo] = useState("generative");

  // 🪁 Frontend Actions: https://docs.copilotkit.ai/guides/frontend-actions
  useCopilotAction({
    name: "set_theme_color",
    parameters: [{
      name: "theme_color",
      description: "The theme color to set. Make sure to pick nice colors.",
      required: true, 
    }],
    handler({ theme_color }) {
      setThemeColor(theme_color);
    },
  });

  const demos = [
    { id: "generative", name: "🎨 Generative UI", desc: "Custom components with AI data" },
    { id: "actions", name: "⚡ Frontend Actions", desc: "Real-time UI updates from AI" },
    { id: "tasks", name: "📋 Task Management", desc: "AI-generated actionable items" },
    { id: "markdown", name: "📝 Markdown Content", desc: "AI-generated formatted content" },
    { id: "editable", name: "✏️ Editable Text", desc: "AI-assisted text editing" },
    { id: "sidebar", name: "💬 CopilotSidebar", desc: "Full AI sidebar with chat & context" }
  ];

  return (
    <main style={{ "--copilot-kit-primary-color": themeColor } as CopilotKitCSSProperties}>
      <div className="h-screen flex bg-gray-900">
        {/* Demo Navigation */}
        <div className="w-80 bg-gray-800 p-6 border-r-4 border-gray-600">
          <h1 className="text-3xl font-black text-white mb-6">🚀 CopilotKit Demos</h1>
          <div className="space-y-3">
            {demos.map((demo) => (
              <button
                key={demo.id}
                onClick={() => setCurrentDemo(demo.id)}
                className={`w-full text-left p-4 rounded-xl transition-all font-bold border-2 ${
                  currentDemo === demo.id 
                    ? 'bg-blue-600 text-white border-blue-400 shadow-lg' 
                    : 'bg-gray-700 text-gray-200 border-gray-600 hover:bg-gray-600'
                }`}
              >
                <div className="text-lg">{demo.name}</div>
                <div className="text-sm opacity-80 font-normal">{demo.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Demo Content */}
        <div className="flex-1 relative">
          {currentDemo === "generative" && <GenerativeUIDemo themeColor={themeColor} />}
          {currentDemo === "actions" && <FrontendActionsDemo themeColor={themeColor} />}
          {currentDemo === "tasks" && <TaskManagementDemo themeColor={themeColor} />}
          {currentDemo === "markdown" && <MarkdownDemo themeColor={themeColor} />}
          {currentDemo === "editable" && <EditableTextDemo themeColor={themeColor} />}
          {currentDemo === "sidebar" && <SidebarDemo themeColor={themeColor} />}
        </div>
      </div>

      {/* Always show sidebar for context */}
      <CopilotSidebar
        clickOutsideToClose={false}
        defaultOpen={true}
        labels={{
          title: "🤖 AI Assistant",
          initial: `👋 Welcome! You're viewing: **${demos.find(d => d.id === currentDemo)?.name}**\n\n${getDemoInstructions(currentDemo)}`
        }}
      />
    </main>
  );
}

function YourMainContent({ themeColor }: { themeColor: string }) {
  const [state, setState] = useState<{proverbs: string[]}>({
    proverbs: [
      "CopilotKit transforms AI interactions into seamless user experiences.",
    ],
  });

  // 🪁 Frontend Actions
  useCopilotAction({
    name: "add_proverb",
    parameters: [{
      name: "proverb",
      description: "The proverb to add. Make it witty, short and concise.",
      required: true,
    }],
    handler: ({ proverb }) => {
      setState({
        ...state,
        proverbs: [...state.proverbs, proverb],
      });
    },
  });

  // 🪁 Generative UI
  useCopilotAction({
    name: "get_current_stock_price",
    render: ({ args, result, status }) => {
      if (status !== "complete") return <div className="p-4 bg-yellow-200 border-2 border-yellow-600 rounded text-black font-bold">Loading stock price for {args.symbol}...</div>;
      return (
        <div className="mb-4">
          {result && <StockPriceCard symbol={args.symbol} price={result} themeColor={themeColor} />}
        </div>
      );
    },
  });

  useCopilotAction({
    name: "get_historical_stock_prices",
    parameters: [
      { name: "symbol", type: "string", required: true },
      { name: "period", type: "string", required: true },
      { name: "interval", type: "string", required: true },
    ],
    render: ({ args, result, status }) => {
      if (status !== "complete") return <div className="p-4 bg-yellow-200 border-2 border-yellow-600 rounded text-black font-bold">Loading historical data for {args.symbol}...</div>;
      return (
        <div className="mb-4">
          {result && <HistoricalStockData data={result} args={args} themeColor={themeColor} />}
        </div>
      );
    },
  });

  return (
    <div className="min-h-screen bg-gray-800 flex justify-center items-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl max-w-4xl w-full border-4 border-black">
        <h1 className="text-5xl font-black text-black mb-4 text-center">
          🚀 CopilotKit Demo
        </h1>
        <p className="text-xl text-gray-900 text-center font-bold mb-8">
          Interactive AI Assistant with Real-time UI Updates
        </p>
        
        <div className="bg-blue-100 border-4 border-blue-600 p-6 rounded-lg mb-8">
          <h2 className="text-2xl font-black text-blue-900 mb-4">🎯 Try These Commands:</h2>
          <ul className="text-blue-800 font-bold space-y-2">
            <li>• "Set the theme to orange" (Frontend Action)</li>
            <li>• "Add a proverb about artificial intelligence" (State Management)</li>
            <li>• "Get Apple stock price" (Generative UI)</li>
            <li>• "Show Tesla historical stock data" (Custom Components)</li>
          </ul>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-black text-black mb-6">📝 AI-Generated Proverbs</h2>
          <div className="space-y-4">
            {state.proverbs?.map((proverb, index) => (
              <div 
                key={index} 
                className="bg-gray-900 text-white p-6 rounded-lg border-4 border-gray-700 relative group hover:bg-gray-800 transition-all shadow-lg"
              >
                <p className="text-lg font-bold pr-12">{proverb}</p>
                <button 
                  onClick={() => setState({
                    ...state,
                    proverbs: state.proverbs?.filter((_, i) => i !== index),
                  })}
                  className="absolute right-4 top-4 opacity-70 group-hover:opacity-100 transition-opacity 
                    bg-red-600 hover:bg-red-500 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold text-lg"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          {state.proverbs?.length === 0 && (
            <p className="text-center text-gray-600 italic text-xl font-bold my-8">
              No proverbs yet. Ask the AI assistant to add some!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// Helper function for demo instructions
function getDemoInstructions(demo: string): string {
  const instructions = {
    sidebar: "• Ask: 'Set the theme to purple'\n• Ask: 'Get AAPL stock price'\n• Ask: 'Add a proverb about technology'",
    generative: "• Ask: 'Show me Tesla stock data'\n• Ask: 'Get historical prices for MSFT'\n• Watch custom components render!",
    actions: "• Say: 'Change theme to red'\n• Say: 'Add a funny proverb'\n• See real-time UI updates!",
    tasks: "• Ask: 'Create a investment plan'\n• Ask: 'Generate trading tasks'\n• See AI-generated actionable items",
    markdown: "• Ask: 'Write about AI trends'\n• Ask: 'Explain blockchain'\n• See beautifully formatted content",
    editable: "• Click any editable text\n• Ask AI to improve it\n• Experience inline editing magic"
  };
  return instructions[demo as keyof typeof instructions] || "Explore the AI features!";
}

// Demo Components
function SidebarDemo({ themeColor }: { themeColor: string }) {
  return (
    <div style={{ backgroundColor: themeColor }} className="h-full flex items-center justify-center">
      <div className="text-center text-white p-8">
        <h2 className="text-4xl font-bold mb-4">CopilotSidebar Demo</h2>
        <p className="text-xl mb-6">The sidebar on the right is the main CopilotSidebar component!</p>
        <div className="bg-white/20 p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Features:</h3>
          <ul className="text-left space-y-1">
            <li>• Full chat interface</li>
            <li>• Context awareness</li>
            <li>• Tool integration</li>
            <li>• Real-time streaming</li>
            <li>• Customizable styling</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function GenerativeUIDemo({ themeColor }: { themeColor: string }) {
  const [demoComponents, setDemoComponents] = useState<any[]>([]);
  const [processedActions, setProcessedActions] = useState<Set<string>>(new Set());

  // Function to add components to the demo area (with duplicate prevention)
  const addDemoComponent = (component: any, actionId: string) => {
    if (!processedActions.has(actionId)) {
      setProcessedActions(prev => new Set([...prev, actionId]));
      setDemoComponents(prev => [...prev, { id: Date.now(), component }]);
    }
  };

  // 🎨 Generative UI - Stock Price Card
  useCopilotAction({
    name: "get_current_stock_price",
    render: ({ args, result, status }) => {
      if (status !== "complete") return (
        <div className="p-6 bg-yellow-200 border-4 border-yellow-600 rounded-xl text-black font-bold text-center animate-pulse">
          📊 Loading stock price for {args.symbol}...
        </div>
      );
      
      // Add to demo area when complete
      if (status === "complete" && result) {
        const actionId = `stock-${args.symbol}-${result}`;
        // Check if already processed before scheduling timeout
        if (!processedActions.has(actionId)) {
          setTimeout(() => {
            addDemoComponent(
              <StockPriceCard key={`stock-${args.symbol}-${Date.now()}`} symbol={args.symbol} price={result} themeColor={themeColor} />,
              actionId
            );
          }, 100);
        }
      }
      
      return (
        <div className="mb-4">
          {result && <StockPriceCard symbol={args.symbol} price={result} themeColor={themeColor} />}
        </div>
      );
    },
  });

  // 🎨 Generative UI - Historical Data Chart
  useCopilotAction({
    name: "get_historical_stock_prices",
    parameters: [
      { name: "symbol", type: "string", required: true },
      { name: "period", type: "string", required: true },
      { name: "interval", type: "string", required: true },
    ],
    render: ({ args, result, status }) => {
      if (status !== "complete") return (
        <div className="p-6 bg-yellow-200 border-4 border-yellow-600 rounded-xl text-black font-bold text-center animate-pulse">
          📈 Loading historical data for {args.symbol}...
        </div>
      );
      
      // Add to demo area when complete
      if (status === "complete" && result) {
        const actionId = `historical-${args.symbol}-${args.period}-${args.interval}`;
        // Check if already processed before scheduling timeout
        if (!processedActions.has(actionId)) {
          setTimeout(() => {
            addDemoComponent(
              <HistoricalStockData key={`historical-${args.symbol}-${Date.now()}`} data={result} args={args} themeColor={themeColor} />,
              actionId
            );
          }, 100);
        }
      }
      
      return (
        <div className="mb-4">
          {result && <HistoricalStockData data={result} args={args} themeColor={themeColor} />}
        </div>
      );
    },
  });

  // 🎨 Generative UI - Custom Alert Component
  useCopilotAction({
    name: "create_alert",
    parameters: [
      { name: "type", type: "string", required: true },
      { name: "message", type: "string", required: true },
      { name: "title", type: "string", required: false }
    ],
    render: ({ args }) => {
      // Add to demo area
      const actionId = `alert-${args.type}-${(args.message || '').substring(0, 20)}`;
      // Check if already processed before scheduling timeout
      if (!processedActions.has(actionId)) {
        setTimeout(() => {
          addDemoComponent(
          <div key={`alert-${Date.now()}`} className={`p-6 rounded-xl border-4 font-bold mb-4 ${
            args.type === 'success' ? 'bg-green-100 border-green-600 text-green-800' :
            args.type === 'warning' ? 'bg-yellow-100 border-yellow-600 text-yellow-800' :
            args.type === 'error' ? 'bg-red-100 border-red-600 text-red-800' :
            'bg-blue-100 border-blue-600 text-blue-800'
          }`}>
            <h4 className="text-xl font-black mb-2">
              {args.type === 'success' ? '✅' : args.type === 'warning' ? '⚠️' : args.type === 'error' ? '❌' : 'ℹ️'} 
              {args.title || (args.type || 'INFO').toUpperCase()}
            </h4>
            <p className="text-lg">{args.message}</p>
          </div>,
          actionId
        );
        }, 100);
      }

      return (
        <div className={`p-6 rounded-xl border-4 font-bold mb-4 ${
          args.type === 'success' ? 'bg-green-100 border-green-600 text-green-800' :
          args.type === 'warning' ? 'bg-yellow-100 border-yellow-600 text-yellow-800' :
          args.type === 'error' ? 'bg-red-100 border-red-600 text-red-800' :
          'bg-blue-100 border-blue-600 text-blue-800'
        }`}>
          <h4 className="text-xl font-black mb-2">
            {args.type === 'success' ? '✅' : args.type === 'warning' ? '⚠️' : args.type === 'error' ? '❌' : 'ℹ️'} 
            {args.title || (args.type || 'INFO').toUpperCase()}
          </h4>
          <p className="text-lg">{args.message}</p>
        </div>
      );
    },
  });

  // 🎨 Generative UI - Progress Bar
  useCopilotAction({
    name: "show_progress",
    parameters: [
      { name: "label", type: "string", required: true },
      { name: "percentage", type: "number", required: true },
      { name: "color", type: "string", required: false }
    ],
    render: ({ args }) => {
      // Add to demo area
      const actionId = `progress-${args.label}-${args.percentage}`;
      // Check if already processed before scheduling timeout
      if (!processedActions.has(actionId)) {
        setTimeout(() => {
          addDemoComponent(
          <div key={`progress-${Date.now()}`} className="bg-white p-6 rounded-xl border-4 border-gray-800 mb-4">
            <h4 className="text-xl font-black text-black mb-4">{args.label}</h4>
            <div className="w-full bg-gray-300 rounded-full h-8 border-2 border-gray-600">
              <div 
                className="h-full rounded-full flex items-center justify-center text-white font-bold transition-all duration-500"
                style={{ 
                  width: `${Math.min(Math.max(args.percentage || 0, 0), 100)}%`,
                  backgroundColor: args.color || '#3B82F6'
                }}
              >
                {args.percentage || 0}%
              </div>
            </div>
          </div>,
          actionId
        );
        }, 100);
      }

      return (
        <div className="bg-white p-6 rounded-xl border-4 border-gray-800 mb-4">
          <h4 className="text-xl font-black text-black mb-4">{args.label}</h4>
          <div className="w-full bg-gray-300 rounded-full h-8 border-2 border-gray-600">
            <div 
              className="h-full rounded-full flex items-center justify-center text-white font-bold transition-all duration-500"
              style={{ 
                width: `${Math.min(Math.max(args.percentage || 0, 0), 100)}%`,
                backgroundColor: args.color || '#3B82F6'
              }}
            >
              {args.percentage || 0}%
            </div>
          </div>
        </div>
      );
    },
  });

  // 🎨 Generative UI - Interactive Button
  useCopilotAction({
    name: "create_button",
    parameters: [
      { name: "text", type: "string", required: true },
      { name: "style", type: "string", required: false },
      { name: "action", type: "string", required: false }
    ],
    render: ({ args }) => {
      const handleClick = () => {
        alert(`Button clicked: ${args.action || args.text}`);
      };

      const getButtonStyle = (style: string) => {
        switch (style) {
          case 'primary': return 'bg-blue-600 hover:bg-blue-700 text-white';
          case 'success': return 'bg-green-600 hover:bg-green-700 text-white';
          case 'danger': return 'bg-red-600 hover:bg-red-700 text-white';
          case 'warning': return 'bg-yellow-600 hover:bg-yellow-700 text-white';
          default: return 'bg-gray-600 hover:bg-gray-700 text-white';
        }
      };

      // Add to demo area
      const actionId = `button-${args.text}-${args.style || 'primary'}`;
      // Check if already processed before scheduling timeout
      if (!processedActions.has(actionId)) {
        setTimeout(() => {
          addDemoComponent(
          <div key={`button-${Date.now()}`} className="bg-white p-6 rounded-xl border-4 border-gray-800 mb-4">
            <h4 className="text-lg font-black text-black mb-4">Interactive Button</h4>
            <button
              onClick={handleClick}
              className={`px-6 py-3 rounded-lg font-bold text-lg border-2 border-gray-800 transition-all hover:scale-105 shadow-lg ${getButtonStyle(args.style || 'primary')}`}
            >
              {args.text}
            </button>
            {args.action && (
              <p className="text-gray-600 text-sm mt-2">Action: {args.action}</p>
            )}
          </div>,
          actionId
        );
        }, 100);
      }

      return (
        <div className="bg-white p-6 rounded-xl border-4 border-gray-800 mb-4">
          <h4 className="text-lg font-black text-black mb-4">Interactive Button</h4>
          <button
            onClick={handleClick}
            className={`px-6 py-3 rounded-lg font-bold text-lg border-2 border-gray-800 transition-all hover:scale-105 shadow-lg ${getButtonStyle(args.style || 'primary')}`}
          >
            {args.text}
          </button>
          {args.action && (
            <p className="text-gray-600 text-sm mt-2">Action: {args.action}</p>
          )}
        </div>
      );
    },
  });

  // 🎨 Generative UI - Contact Form
  useCopilotAction({
    name: "create_form",
    parameters: [
      { name: "title", type: "string", required: true },
      { name: "fields", type: "string", required: false }
    ],
    render: ({ args }) => {
      // Create a form component for demo area
      const FormComponent = () => {
        const [formData, setFormData] = useState({
          name: '',
          email: '',
          message: ''
        });

        const handleSubmit = (e: React.FormEvent) => {
          e.preventDefault();
          alert(`Form submitted!\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
        };

        const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          setFormData({
            ...formData,
            [e.target.name]: e.target.value
          });
        };

        return (
          <div className="bg-white p-8 rounded-xl border-4 border-gray-800 mb-4 max-w-md">
            <h4 className="text-2xl font-black text-black mb-6">{args.title}</h4>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none resize-none"
                  placeholder="Enter your message"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg border-2 border-blue-800 transition-all hover:scale-105"
              >
                Submit Form
              </button>
            </form>
          </div>
        );
      };

      // Add to demo area
      const actionId = `form-${args.title}`;
      // Check if already processed before scheduling timeout
      if (!processedActions.has(actionId)) {
        setTimeout(() => {
          addDemoComponent(<FormComponent key={`form-${Date.now()}`} />, actionId);
        }, 100);
      }

      return <FormComponent />;
    },
  });

  // 🎨 Generative UI - Interactive Card with Actions
  useCopilotAction({
    name: "create_card",
    parameters: [
      { name: "title", type: "string", required: true },
      { name: "description", type: "string", required: true },
      { name: "imageUrl", type: "string", required: false },
      { name: "actions", type: "string", required: false }
    ],
    render: ({ args }) => {
      // Create a card component for demo area
      const CardComponent = () => {
        const [liked, setLiked] = useState(false);
        const [saved, setSaved] = useState(false);

        return (
          <div className="bg-white rounded-xl border-4 border-gray-800 mb-4 max-w-sm overflow-hidden shadow-lg">
            {args.imageUrl && (
              <div className="h-48 bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center">
                <span className="text-white text-4xl">🖼️</span>
              </div>
            )}
            <div className="p-6">
              <h4 className="text-xl font-black text-black mb-3">{args.title}</h4>
              <p className="text-gray-700 mb-4">{args.description}</p>
              
              <div className="flex space-x-3">
                <button
                  onClick={() => setLiked(!liked)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-bold transition-all ${
                    liked 
                      ? 'bg-red-100 text-red-600 border-2 border-red-300' 
                      : 'bg-gray-100 text-gray-600 border-2 border-gray-300 hover:bg-gray-200'
                  }`}
                >
                  <span>{liked ? '❤️' : '🤍'}</span>
                  <span>Like</span>
                </button>
                
                <button
                  onClick={() => setSaved(!saved)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-bold transition-all ${
                    saved 
                      ? 'bg-green-100 text-green-600 border-2 border-green-300' 
                      : 'bg-gray-100 text-gray-600 border-2 border-gray-300 hover:bg-gray-200'
                  }`}
                >
                  <span>{saved ? '🔖' : '📋'}</span>
                  <span>Save</span>
                </button>
                
                <button
                  onClick={() => alert('Sharing: ' + args.title)}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg font-bold bg-blue-100 text-blue-600 border-2 border-blue-300 hover:bg-blue-200 transition-all"
                >
                  <span>🔗</span>
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        );
      };

      // Add to demo area
      const actionId = `card-${args.title}-${(args.description || '').substring(0, 20)}`;
      // Check if already processed before scheduling timeout
      if (!processedActions.has(actionId)) {
        setTimeout(() => {
          addDemoComponent(<CardComponent key={`card-${Date.now()}`} />, actionId);
        }, 100);
      }

      return <CardComponent />;
    },
  });

  return (
    <div className="h-full p-8 bg-gray-100 overflow-y-auto">
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-black text-black mb-8 text-center">🎨 Generative UI Showcase</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-8 rounded-xl shadow-2xl border-4 border-blue-600">
            <h3 className="text-3xl font-black text-blue-900 mb-6">💡 What is Generative UI?</h3>
            <p className="text-lg font-bold text-gray-800 mb-6">
              Instead of just returning text, AI can generate interactive, styled UI components that appear directly in the chat!
            </p>
            <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-300">
              <h4 className="font-black text-blue-900 mb-3">🚀 Try These Commands:</h4>
              <ul className="text-blue-800 font-bold space-y-2">
                <li>• "Get Apple stock price" → Stock Card</li>
                <li>• "Show Tesla historical data" → Data Chart</li>
                <li>• "Create a success alert saying 'Trade completed!'" → Alert Component</li>
                <li>• "Show progress for 'Portfolio Analysis' at 75%" → Progress Bar</li>
                <li>• "Create a primary button saying 'Buy Now'" → Interactive Button</li>
                <li>• "Create a contact form titled 'Get In Touch'" → Form Component</li>
                <li>• "Create a card about 'Investment Tips' with description 'Learn smart investing'" → Interactive Card</li>
              </ul>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-2xl border-4 border-green-600">
            <h3 className="text-3xl font-black text-green-900 mb-6">⚡ How It Works</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-black">1</div>
                <div className="font-bold text-gray-800">User asks AI for data</div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-black">2</div>
                <div className="font-bold text-gray-800">AI calls appropriate tool</div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-black">3</div>
                <div className="font-bold text-gray-800">useCopilotAction renders custom UI</div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-black">4</div>
                <div className="font-bold text-gray-800">Interactive component appears!</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-2xl border-4 border-purple-600">
          <h3 className="text-3xl font-black text-purple-900 mb-6 text-center">
            🎭 Available Generative UI Components
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-green-50 p-4 rounded-lg border-2 border-green-400 text-center">
              <div className="text-3xl mb-2">📊</div>
              <h4 className="font-black text-green-800">Stock Cards</h4>
              <p className="text-sm text-green-700 font-medium">Real-time price display</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-400 text-center">
              <div className="text-3xl mb-2">📈</div>
              <h4 className="font-black text-blue-800">Data Charts</h4>
              <p className="text-sm text-blue-700 font-medium">Historical data visualization</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg border-2 border-yellow-400 text-center">
              <div className="text-3xl mb-2">⚠️</div>
              <h4 className="font-black text-yellow-800">Alert Boxes</h4>
              <p className="text-sm text-yellow-700 font-medium">Contextual notifications</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-400 text-center">
              <div className="text-3xl mb-2">📊</div>
              <h4 className="font-black text-purple-800">Progress Bars</h4>
              <p className="text-sm text-purple-700 font-medium">Visual progress tracking</p>
            </div>
            <div className="bg-indigo-50 p-4 rounded-lg border-2 border-indigo-400 text-center">
              <div className="text-3xl mb-2">🔘</div>
              <h4 className="font-black text-indigo-800">Buttons</h4>
              <p className="text-sm text-indigo-700 font-medium">Interactive action buttons</p>
            </div>
            <div className="bg-pink-50 p-4 rounded-lg border-2 border-pink-400 text-center">
              <div className="text-3xl mb-2">📝</div>
              <h4 className="font-black text-pink-800">Forms</h4>
              <p className="text-sm text-pink-700 font-medium">Dynamic input forms</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg border-2 border-orange-400 text-center">
              <div className="text-3xl mb-2">🃏</div>
              <h4 className="font-black text-orange-800">Cards</h4>
              <p className="text-sm text-orange-700 font-medium">Interactive content cards</p>
            </div>
            <div className="bg-teal-50 p-4 rounded-lg border-2 border-teal-400 text-center">
              <div className="text-3xl mb-2">🎛️</div>
              <h4 className="font-black text-teal-800">Custom UI</h4>
              <p className="text-sm text-teal-700 font-medium">Any React component!</p>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gray-800 p-8 rounded-xl shadow-2xl border-4 border-gray-600">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-3xl font-black text-white text-center flex-1">
              🎪 Generated Components ({demoComponents.length})
            </h3>
            {demoComponents.length > 0 && (
              <button
                onClick={() => {
                  setDemoComponents([]);
                  setProcessedActions(new Set());
                }}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
              >
                Clear All
              </button>
            )}
          </div>
          
          <div className="bg-gray-700 p-6 rounded-lg border-2 border-gray-500 min-h-32">
            {demoComponents.length === 0 ? (
              <div className="flex items-center justify-center h-32">
                <p className="text-gray-300 text-xl font-bold text-center">
                  🎨 Ask the AI to generate components above and watch them appear here! ↑
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {demoComponents.map((item) => (
                  <div key={item.id} className="animate-fadeIn">
                    {item.component}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FrontendActionsDemo({ themeColor }: { themeColor: string }) {
  const [proverbs, setProverbs] = useState([
    "CopilotKit may be new, but it's the best thing since sliced bread.",
  ]);
  const [counter, setCounter] = useState(0);

  // Frontend Actions
  useCopilotAction({
    name: "add_proverb",
    parameters: [{
      name: "proverb",
      description: "The proverb to add. Make it witty, short and concise.",
      required: true,
    }],
    handler: ({ proverb }) => {
      setProverbs(prev => [...prev, proverb]);
    },
  });

  useCopilotAction({
    name: "increment_counter",
    parameters: [{
      name: "amount",
      description: "Amount to increment the counter by",
      required: true,
    }],
    handler: ({ amount }) => {
      setCounter(prev => prev + (parseInt(amount) || 1));
    },
  });

  useCopilotAction({
    name: "clear_proverbs",
    handler: () => {
      setProverbs([]);
    },
  });

  return (
    <div className="h-full p-8 bg-gray-900">
      <h2 className="text-4xl font-black text-white mb-8 text-center">⚡ Frontend Actions Demo</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-gray-800 border-4 border-green-600 p-8 rounded-xl shadow-2xl">
          <h3 className="text-3xl font-black text-white mb-6 bg-green-600 p-3 rounded">📊 Counter: {counter}</h3>
          <p className="text-white text-lg mb-6 font-bold">Ask the AI to increment this counter in real-time!</p>
          <div className="bg-green-100 border-4 border-green-600 p-6 rounded-lg">
            <div className="text-black font-black text-xl mb-4">Try saying:</div>
            <ul className="space-y-3 text-black font-bold text-lg">
              <li className="bg-white p-3 rounded border-2 border-gray-800">• "Increment counter by 5"</li>
              <li className="bg-white p-3 rounded border-2 border-gray-800">• "Add 10 to the counter"</li>
              <li className="bg-white p-3 rounded border-2 border-gray-800">• "Increase counter by 100"</li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-800 border-4 border-purple-600 p-8 rounded-xl shadow-2xl">
          <h3 className="text-3xl font-black text-white mb-6 bg-purple-600 p-3 rounded">🎨 Theme Color</h3>
          <div 
            className="w-full h-24 rounded-lg mb-6 border-4 border-white shadow-lg" 
            style={{ backgroundColor: themeColor }}
          ></div>
          <div className="bg-purple-100 border-4 border-purple-600 p-6 rounded-lg">
            <div className="text-black font-black text-xl mb-4">Try saying:</div>
            <ul className="space-y-3 text-black font-bold text-lg">
              <li className="bg-white p-3 rounded border-2 border-gray-800">• "Set theme to orange"</li>
              <li className="bg-white p-3 rounded border-2 border-gray-800">• "Change color to green"</li>
              <li className="bg-white p-3 rounded border-2 border-gray-800">• "Make it blue"</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 border-4 border-yellow-600 p-8 rounded-xl shadow-2xl">
        <h3 className="text-3xl font-black text-white mb-6 bg-yellow-600 p-3 rounded">📝 Proverbs ({proverbs.length})</h3>
        <div className="space-y-3 mb-6 max-h-48 overflow-y-auto">
          {proverbs.map((proverb, index) => (
            <div key={index} className="bg-white border-4 border-gray-800 p-4 rounded-lg flex justify-between items-center shadow-lg">
              <span className="text-black font-bold text-lg">{proverb}</span>
              <button 
                onClick={() => setProverbs(prev => prev.filter((_, i) => i !== index))}
                className="bg-red-600 hover:bg-red-500 text-white rounded-full h-10 w-10 flex items-center justify-center font-bold text-xl transition-colors"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <div className="bg-yellow-100 border-4 border-yellow-600 p-6 rounded-lg">
          <div className="text-black font-black text-xl mb-4">Try saying:</div>
          <ul className="space-y-3 text-black font-bold text-lg">
            <li className="bg-white p-3 rounded border-2 border-gray-800">• "Add a proverb about AI"</li>
            <li className="bg-white p-3 rounded border-2 border-gray-800">• "Write a funny saying"</li>
            <li className="bg-white p-3 rounded border-2 border-gray-800">• "Clear all proverbs"</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function TaskManagementDemo({ themeColor }: { themeColor: string }) {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Research market trends", completed: false, priority: "high" },
    { id: 2, title: "Analyze portfolio performance", completed: true, priority: "medium" },
  ]);

  useCopilotAction({
    name: "create_task",
    parameters: [
      { name: "title", type: "string", required: true },
      { name: "priority", type: "string", required: false }
    ],
    handler: ({ title, priority = "medium" }) => {
      const newTask = {
        id: Date.now(),
        title,
        completed: false,
        priority
      };
      setTasks(prev => [...prev, newTask]);
    },
  });

  useCopilotAction({
    name: "complete_task",
    parameters: [{ name: "taskId", type: "number", required: true }],
    handler: ({ taskId }) => {
      setTasks(prev => prev.map(task => 
        task.id === taskId ? { ...task, completed: true } : task
      ));
    },
  });

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className="h-full p-8 bg-gray-900">
      <h2 className="text-4xl font-black text-white mb-8 text-center">📋 Task Management Demo</h2>
      
      <div className="bg-gray-800 border-4 border-blue-600 p-8 rounded-xl shadow-2xl mb-8">
        <h3 className="text-3xl font-black text-white mb-6 bg-blue-600 p-3 rounded">✅ AI-Generated Tasks</h3>
        <div className="space-y-4">
          {tasks.map(task => (
            <div key={task.id} className="bg-white border-4 border-gray-800 p-4 rounded-lg shadow-lg">
              <div className="flex items-center space-x-4">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="w-6 h-6 rounded border-4 border-gray-800"
                />
                <span className={`text-lg font-bold flex-1 ${
                  task.completed ? "line-through text-gray-500" : "text-black"
                }`}>
                  {task.title}
                </span>
                <span className={`px-3 py-1 text-sm font-black rounded-full border-2 ${
                  task.priority === 'high' ? 'bg-red-200 text-red-900 border-red-600' :
                  task.priority === 'medium' ? 'bg-yellow-200 text-yellow-900 border-yellow-600' :
                  'bg-green-200 text-green-900 border-green-600'
                }`}>
                  {task.priority?.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 border-4 border-green-600 p-8 rounded-xl shadow-2xl">
        <h3 className="text-3xl font-black text-white mb-6 bg-green-600 p-3 rounded">🚀 Generate Tasks with AI</h3>
        <div className="bg-green-100 border-4 border-green-600 p-6 rounded-lg">
          <div className="text-black font-black text-xl mb-4">Try asking:</div>
          <ul className="space-y-3 text-black font-bold text-lg">
            <li className="bg-white p-3 rounded border-2 border-gray-800">• "Create a high priority task to review quarterly reports"</li>
            <li className="bg-white p-3 rounded border-2 border-gray-800">• "Add a task for market research"</li>
            <li className="bg-white p-3 rounded border-2 border-gray-800">• "Generate 3 investment tasks"</li>
            <li className="bg-white p-3 rounded border-2 border-gray-800">• "Create a task list for portfolio management"</li>
          </ul>
        </div>
        
        <div className="mt-6 bg-blue-100 border-4 border-blue-600 p-6 rounded-lg">
          <h4 className="text-black font-black text-lg mb-3">✨ AI Task Features:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-3 rounded border-2 border-gray-800">
              <div className="font-black text-blue-800">🎯 Smart Priority</div>
              <div className="text-black font-medium">AI assigns appropriate priority levels</div>
            </div>
            <div className="bg-white p-3 rounded border-2 border-gray-800">
              <div className="font-black text-green-800">📝 Context-Aware</div>
              <div className="text-black font-medium">Tasks match your domain and needs</div>
            </div>
            <div className="bg-white p-3 rounded border-2 border-gray-800">
              <div className="font-black text-purple-800">⚡ Real-time</div>
              <div className="text-black font-medium">Instant task creation and updates</div>
            </div>
            <div className="bg-white p-3 rounded border-2 border-gray-800">
              <div className="font-black text-red-800">✅ Interactive</div>
              <div className="text-black font-medium">Click to toggle completion status</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MarkdownDemo({ themeColor }: { themeColor: string }) {
  const [content, setContent] = useState(`# AI-Generated Content

This is an example of **AI-generated markdown content** that can be beautifully formatted and displayed.

## Investment Strategies

1. **Diversification** - Spread investments across different asset classes
2. **Dollar-Cost Averaging** - Invest fixed amounts regularly
3. **Value Investing** - Look for undervalued opportunities

> "The stock market is filled with individuals who know the price of everything, but the value of nothing." - Philip Fisher

### Code Example
\`\`\`python
def calculate_returns(initial, final):
    return (final - initial) / initial * 100
\`\`\`

Ask the AI to generate new content!`);

  useCopilotAction({
    name: "generate_markdown_content",
    parameters: [{
      name: "topic",
      description: "The topic to generate markdown content about",
      required: true,
    }],
    handler: ({ topic }) => {
      // In a real app, this would be generated by AI
      setContent(`# ${topic}\n\nThis content was generated by AI about ${topic}.\n\n## Key Points\n\n- Point 1 about ${topic}\n- Point 2 about ${topic}\n- Point 3 about ${topic}\n\n**Generated at:** ${new Date().toLocaleString()}`);
    },
  });

  return (
    <div className="h-full p-8 bg-gray-900">
      <h2 className="text-4xl font-black text-white mb-8 text-center">📝 Markdown Content Demo</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-800 border-4 border-gray-600 p-8 rounded-xl shadow-2xl">
          <h3 className="text-2xl font-black text-white mb-6 bg-blue-600 p-3 rounded">📄 AI-Generated Markdown</h3>
          <div className="bg-white border-4 border-black p-6 rounded-lg">
            <div className="text-black font-bold text-lg leading-relaxed space-y-4">
              <div dangerouslySetInnerHTML={{ 
                __html: content
                  .replace(/\n/g, '<br>')
                  .replace(/# (.*?)(<br>|$)/g, '<h1 class="text-3xl font-black text-black mb-4">$1</h1>')
                  .replace(/## (.*?)(<br>|$)/g, '<h2 class="text-2xl font-black text-blue-800 mb-3 mt-6">$1</h2>')
                  .replace(/### (.*?)(<br>|$)/g, '<h3 class="text-xl font-black text-green-800 mb-2 mt-4">$1</h3>')
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="font-black text-red-800">$1</strong>')
                  .replace(/\*(.*?)\*/g, '<em class="italic text-blue-700">$1</em>')
                  .replace(/> (.*?)(<br>|$)/g, '<blockquote class="bg-yellow-100 border-l-4 border-yellow-600 p-4 my-4 italic text-black font-bold">$1</blockquote>')
                  .replace(/```python([\s\S]*?)```/g, '<div class="bg-gray-900 text-green-400 p-4 rounded font-mono text-sm border-4 border-gray-700 my-4">$1</div>')
                  .replace(/(\d+\.\s.*?)(<br>|$)/g, '<li class="text-black font-bold mb-2">$1</li>')
              }} />
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800 border-4 border-gray-600 p-8 rounded-xl shadow-2xl">
          <h3 className="text-2xl font-black text-white mb-6 bg-green-600 p-3 rounded">🚀 Generate New Content</h3>
          <div className="bg-yellow-100 border-4 border-yellow-600 p-6 rounded-lg">
            <div className="text-black font-black text-xl mb-4">Try asking:</div>
            <ul className="space-y-3 text-black font-bold text-lg">
              <li className="bg-white p-3 rounded border-2 border-gray-800">• "Generate content about blockchain"</li>
              <li className="bg-white p-3 rounded border-2 border-gray-800">• "Write about machine learning"</li>
              <li className="bg-white p-3 rounded border-2 border-gray-800">• "Create content on sustainable investing"</li>
              <li className="bg-white p-3 rounded border-2 border-gray-800">• "Generate a guide about cryptocurrency"</li>
            </ul>
          </div>
          
          <div className="mt-6 bg-blue-100 border-4 border-blue-600 p-6 rounded-lg">
            <h4 className="text-black font-black text-lg mb-3">✨ How It Works:</h4>
            <ol className="text-black font-bold space-y-2">
              <li className="bg-white p-2 rounded">1. AI generates structured content</li>
              <li className="bg-white p-2 rounded">2. Markdown formatting applied</li>
              <li className="bg-white p-2 rounded">3. Beautiful rendering with styles</li>
              <li className="bg-white p-2 rounded">4. Real-time content updates</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

function EditableTextDemo({ themeColor }: { themeColor: string }) {
  const [editableTexts, setEditableTexts] = useState({
    title: "AI-Powered Investment Platform",
    description: "Transform your investment strategy with cutting-edge artificial intelligence and real-time market analysis.",
    tagline: "Invest smarter, not harder"
  });

  useCopilotAction({
    name: "improve_text",
    parameters: [
      { name: "field", type: "string", required: true },
      { name: "improved_text", type: "string", required: true }
    ],
    handler: ({ field, improved_text }) => {
      setEditableTexts(prev => ({
        ...prev,
        [field]: improved_text
      }));
    },
  });

  const handleEdit = (field: string) => {
    // In a real implementation, this would trigger AI improvement
    console.log(`Editing ${field}`);
  };

  return (
    <div className="h-full p-8 bg-gray-900">
      <h2 className="text-4xl font-black text-white mb-8 text-center">✏️ Editable Text Demo</h2>
      
      <div className="space-y-8">
        <div className="bg-gray-800 border-4 border-blue-600 p-8 rounded-xl shadow-2xl">
          <h3 className="text-lg font-black text-blue-400 mb-4 bg-blue-600 p-2 rounded text-center">🎯 TITLE (Click to edit with AI)</h3>
          <div 
            className="text-4xl font-black cursor-pointer hover:bg-blue-900 p-4 rounded-lg transition-colors text-center border-4 border-blue-400 bg-white text-black shadow-lg"
            onClick={() => handleEdit('title')}
          >
            {editableTexts.title}
          </div>
        </div>

        <div className="bg-gray-800 border-4 border-green-600 p-8 rounded-xl shadow-2xl">
          <h3 className="text-lg font-black text-green-400 mb-4 bg-green-600 p-2 rounded text-center">📝 DESCRIPTION (Click to edit with AI)</h3>
          <div 
            className="text-xl font-bold cursor-pointer hover:bg-green-900 p-4 rounded-lg transition-colors border-4 border-green-400 bg-white text-black shadow-lg"
            onClick={() => handleEdit('description')}
          >
            {editableTexts.description}
          </div>
        </div>

        <div className="bg-gray-800 border-4 border-purple-600 p-8 rounded-xl shadow-2xl">
          <h3 className="text-lg font-black text-purple-400 mb-4 bg-purple-600 p-2 rounded text-center">💭 TAGLINE (Click to edit with AI)</h3>
          <div 
            className="text-2xl font-black cursor-pointer hover:bg-purple-900 p-4 rounded-lg transition-colors italic text-center border-4 border-purple-400 bg-white text-black shadow-lg"
            onClick={() => handleEdit('tagline')}
          >
            "{editableTexts.tagline}"
          </div>
        </div>

        <div className="bg-gray-800 border-4 border-orange-600 p-8 rounded-xl shadow-2xl">
          <h3 className="text-3xl font-black text-white mb-6 bg-orange-600 p-3 rounded">🚀 How to Use Editable Text</h3>
          <div className="bg-orange-100 border-4 border-orange-600 p-6 rounded-lg">
            <div className="text-black font-black text-xl mb-4">Try saying:</div>
            <ul className="space-y-3 text-black font-bold text-lg">
              <li className="bg-white p-3 rounded border-2 border-gray-800">• "Improve the title to be more catchy"</li>
              <li className="bg-white p-3 rounded border-2 border-gray-800">• "Make the description more professional"</li>
              <li className="bg-white p-3 rounded border-2 border-gray-800">• "Rewrite the tagline to be more compelling"</li>
              <li className="bg-white p-3 rounded border-2 border-gray-800">• "Make the title sound more modern"</li>
            </ul>
          </div>
          
          <div className="mt-6 bg-yellow-100 border-4 border-yellow-600 p-6 rounded-lg">
            <h4 className="text-black font-black text-lg mb-3">✨ AI Text Enhancement Features:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-3 rounded border-2 border-gray-800">
                <div className="font-black text-blue-800">🎨 Style Improvement</div>
                <div className="text-black font-medium">Make text more engaging and professional</div>
              </div>
              <div className="bg-white p-3 rounded border-2 border-gray-800">
                <div className="font-black text-green-800">🎯 Context Aware</div>
                <div className="text-black font-medium">AI understands your brand and audience</div>
              </div>
              <div className="bg-white p-3 rounded border-2 border-gray-800">
                <div className="font-black text-purple-800">⚡ Real-time</div>
                <div className="text-black font-medium">Instant text updates with AI suggestions</div>
              </div>
              <div className="bg-white p-3 rounded border-2 border-gray-800">
                <div className="font-black text-red-800">🔄 Interactive</div>
                <div className="text-black font-medium">Click any text element to enhance it</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Stock Price Card Component
function StockPriceCard({ symbol, price, themeColor }: StockPriceCardProps) {
  return (
    <div className="bg-green-100 border-4 border-green-600 p-8 rounded-xl shadow-2xl max-w-md w-full mb-4">
      <div className="text-center">
        <h3 className="text-4xl font-black text-black mb-2">{symbol}</h3>
        <p className="text-5xl font-black text-green-800 mb-4">${price}</p>
        <div className="text-lg text-green-900 font-bold bg-green-200 p-2 rounded">
          📈 Live Stock Price
        </div>
      </div>
    </div>
  );
}

// Historical Stock Data Component
function HistoricalStockData({ data, args, themeColor }: HistoricalStockDataProps) {
  if (!data) return null;
  
  const entries = Object.entries(data).slice(0, 5); // Show last 5 entries
  
  return (
    <div className="bg-blue-100 border-4 border-blue-600 p-8 rounded-xl shadow-2xl max-w-4xl w-full mb-4">
      <h3 className="text-3xl font-black text-black mb-6 text-center">📊 {args.symbol} Historical Data</h3>
      <p className="text-blue-900 text-lg mb-6 font-bold text-center bg-blue-200 p-2 rounded">
        Period: {args.period} | Interval: {args.interval}
      </p>
      <div className="space-y-4">
        {entries.map(([timestamp, stockData]: [string, StockData]) => {
          const date = new Date(parseInt(timestamp));
          const formattedDate = date.toLocaleDateString();
          
          return (
            <div key={timestamp} className="bg-white border-4 border-gray-800 p-6 rounded-lg shadow-lg">
              <div className="flex justify-between items-center mb-4">
                <span className="text-2xl font-black text-black">{formattedDate}</span>
                <span className="text-3xl font-black text-green-700">${stockData.Close?.toFixed(2)}</span>
              </div>
              <div className="grid grid-cols-4 gap-4 text-center">
                <div className="bg-gray-100 p-3 rounded border-2 border-gray-400">
                  <span className="text-black font-bold text-sm">OPEN</span>
                  <div className="text-black font-black text-lg">${stockData.Open?.toFixed(2)}</div>
                </div>
                <div className="bg-red-100 p-3 rounded border-2 border-red-400">
                  <span className="text-black font-bold text-sm">HIGH</span>
                  <div className="text-black font-black text-lg">${stockData.High?.toFixed(2)}</div>
                </div>
                <div className="bg-green-100 p-3 rounded border-2 border-green-400">
                  <span className="text-black font-bold text-sm">LOW</span>
                  <div className="text-black font-black text-lg">${stockData.Low?.toFixed(2)}</div>
                </div>
                <div className="bg-yellow-100 p-3 rounded border-2 border-yellow-400">
                  <span className="text-black font-bold text-sm">VOLUME</span>
                  <div className="text-black font-black text-lg">{(stockData.Volume / 1000000).toFixed(1)}M</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}