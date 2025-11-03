import Markdown from '../common/markdown';
import { Panel, PanelGroup } from "react-resizable-panels";

const Editor = () => {
  return (
    <div className="flex flex-col max-h-screen bg-slate-50">
      <div className="flex-1 overflow-y">
        <div className="grid grid-cols-1 gap-6 mb-6 h-[85vh]">
          <PanelGroup direction="horizontal">
            <Panel >
              <div className="px-3 p-1">
                <h2 className="text-lg font-semibold text-gray-700 flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  Markdown Editor
                </h2>
                <Markdown />
              </div>
            </Panel>
          </PanelGroup>
        </div>
      </div>
    </div>
  );
};

export default Editor;




