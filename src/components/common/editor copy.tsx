import { Card, CardContent } from '@/components/ui/card';
import Markdown from '../common/markdown';
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import WebTerminal from '../Kali-terminal/WebTerminal';

const Editor = () => {
  return (
    <div className="flex flex-col max-h-screen bg-slate-50">
      <div className="flex-1 overflow-y">
        <div className="grid grid-cols-1 gap-6 mb-6 h-[85vh]">
          <Card className="bg-white text-black">
            <CardContent className="p-0">
              <PanelGroup direction="horizontal">
                <Panel defaultSize={70}>
                  <WebTerminal />
                </Panel>
                <PanelResizeHandle className="w-1.5 bg-gradient-to-r from-gray-200 via-blue-200 to-gray-200 hover:from-blue-400 hover:via-blue-500 hover:to-blue-400 transition-all duration-200" />
                <Panel defaultSize={30}>
                  <div className="px-3 p-1">
                    <h2 className="text-lg font-semibold text-gray-700 flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      Markdown Editor
                    </h2>
                    <Markdown />
                  </div>
                </Panel>
              </PanelGroup>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Editor;




