import { ScrollArea } from '@/components/ui/scroll-area';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTerminal } from '@fortawesome/free-solid-svg-icons';
import { toolCategories, toolCommands, tools } from '@/components/dashboard/toolsData';
import { useState } from 'react';

interface ToolProps {
  setTerminalInput: (input: string) => void;
}

function Tool({ setTerminalInput }: ToolProps) {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  const selectTool = (toolName: string) => {
    setSelectedTool(toolName);
  };

  return (
    <>
      <div className="p-3 border-b border-slate-200">
        <input
          type="text"
          placeholder="Search tools..."
          className="text-sm w-full px-3 py-2 border border-slate-200 rounded-md"
        />
      </div>
      <ScrollArea className="h-[calc(400px-56px)]">
        <div className="p-4">
          <h3 className="font-medium mb-3">Available Tools</h3>
          <div className="space-y-4 ">
            {toolCategories.map(category => (
              <div key={category}>
                <div
                  className="flex items-center space-x-2 mb-2 p-2 hover:bg-slate-100 rounded cursor-pointer select-none"
                  onClick={() => {
                    const element = document.getElementById(`category-${category}`);
                    if (element) {
                      element.style.display = element.style.display === 'none' ? 'block' : 'none';
                      const icon = document.getElementById(`icon-${category}`);
                      if (icon) {
                        icon.className = element.style.display === 'none' ? 'fas fa-folder text-slate-400' : 'fas fa-folder-open text-slate-400';
                      }
                    }
                  }}
                >
                  <i id={`icon-${category}`} className="fas fa-folder text-slate-400"></i>
                  <h4 className="text-sm font-medium text-slate-600">{category}</h4>
                  <i className="fas fa-chevron-down text-slate-400 ml-auto text-xs"></i>
                </div>
                <div id={`category-${category}`} className="space-y-1 pl-6">
                  {tools
                    .filter(tool => tool.category === category)
                    .map(tool => (
                      <div
                        key={tool.name}
                        className={`p-2 rounded cursor-pointer ${selectedTool === tool.name
                          ? 'bg-blue-50 text-blue-700'
                          : 'hover:bg-slate-100'
                          }`}
                        onClick={() => selectTool(tool.name)}
                      >
                        <div className="font-medium text-sm">{tool.name}</div>
                        {selectedTool === tool.name && (
                          <div className="mt-2 text-sm">
                            <p className="text-slate-600 mb-2">{tool.description}</p>
                            <div className="bg-slate-100 p-2 rounded">
                              <div className="font-medium text-xs text-slate-500 mb-1">USAGE:</div>
                              <code className="text-xs">{toolCommands[tool.name]?.usage}</code>
                            </div>
                            <div className="mt-2">
                              <div className="font-medium text-xs text-slate-500 mb-1">EXAMPLES:</div>
                              <div className="space-y-1">
                                {toolCommands[tool.name]?.examples.map((example, index) => (
                                  <div key={index} className="flex items-center group">
                                    <code className="text-xs bg-slate-100 p-1 rounded flex-1">{example}</code>
                                    <button
                                      className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
                                      onClick={() => setTerminalInput(example)}
                                    >
                                      <FontAwesomeIcon icon={faTerminal} className="text-xs" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollArea>
    </>
  )
}

export default Tool
