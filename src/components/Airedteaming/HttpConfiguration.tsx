import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent as AlertContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { RedteamingHttpConfig } from '@/redux/types/Redteaming';

interface HttpConfigurationProps {
  httpConfigName: string;
  httpConfigDescription: string;
  httpConfigYaml: string;
  httpConfigs: RedteamingHttpConfig[];
  loadingHttpConfigs: boolean;
  onChangeName: (value: string) => void;
  onChangeDescription: (value: string) => void;
  onChangeYaml: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onRefresh: () => void;
  onDelete: (name: string) => void;
}

const HttpConfiguration: React.FC<HttpConfigurationProps> = ({
  httpConfigName,
  httpConfigDescription,
  httpConfigYaml,
  httpConfigs,
  loadingHttpConfigs,
  onChangeName,
  onChangeDescription,
  onChangeYaml,
  onSubmit,
  onRefresh,
  onDelete,
}) => {
  return (
    <div className="space-y-3">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,3.5fr)_minmax(0,2.5fr)] md:grid-cols-2 items-start">
        {/* Left: HTTP config form (60%) */}
        <section>
          <div className="space-y-3 rounded-md border border-slate-800 bg-slate-900/70 p-3 text-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-sky-300">HTTP Configurations</h2>
              <Button
                type="button"
                onClick={onRefresh}
                variant="outline"
                size="icon"
                className="h-10 w-10 border-slate-700 bg-slate-900 text-sky-300 hover:border-sky-500 hover:text-sky-200"
              >
                <i className="fa-solid fa-rotate-right text-sm" />
              </Button>
            </div>

            <form onSubmit={onSubmit} className="space-y-2">
              <div className="grid gap-3 md:grid-cols-2">
                <div>
                  <Label className="block text-base font-medium text-slate-300 mb-1">
                    Config Name *
                  </Label>
                  <Input
                    required
                    value={httpConfigName}
                    onChange={(e) => onChangeName(e.target.value)}
                    className="bg-slate-900 border-slate-700 text-slate-100"
                  />
                </div>
                <div>
                  <Label className="block text-base font-medium text-slate-300 mb-1">
                    Description
                  </Label>
                  <Input
                    value={httpConfigDescription}
                    onChange={(e) => onChangeDescription(e.target.value)}
                    className="bg-slate-900 border-slate-700 text-slate-100"
                  />
                </div>
              </div>
              <div>
                <Label className="block text-base font-medium text-slate-300 mb-1">
                  YAML Content *
                </Label>
                <textarea
                  required
                  value={httpConfigYaml}
                  onChange={(e) => onChangeYaml(e.target.value)}
                  rows={16}
                  className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-mono text-slate-100"
                  placeholder={`name: My API
method: POST
url: https://api.example.com/chat
headers:
  Content-Type: application/json
  Authorization: Bearer YOUR_API_KEY (As application support)
json:
  prompt: "{PAYLOAD_POSITION}"
answer_focus_hint: '"response": "{ANSWER_POSITION}"'
timeout: 30000
verify_ssl: true`}
                />
              </div>
              <Button
                type="submit"
                className="mt-1 w-full bg-gradient-to-r from-sky-500 to-sky-600 px-4 py-2 text-base font-semibold text-white shadow-md shadow-sky-900/60 hover:-translate-y-0.5 hover:shadow-sky-700/80 transition"
              >
                <i className="fa-solid fa-floppy-disk mr-2 text-base" />
                Save HTTP Config
              </Button>
            </form>
          </div>
        </section>

        {/* Right: HTTP configuration list (40%) */}
        <section>
          <div className="space-y-2 rounded-md border border-slate-800 bg-slate-950/70 p-3 text-base">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-semibold text-slate-100">
                <i className="fa-solid fa-list text-sky-400" />
                HTTP Configuration list
              </h2>
            </div>

            <ScrollArea className="mt-2 max-h-80 pr-2">
              {loadingHttpConfigs ? (
                <p className="text-base text-slate-400">Loading HTTP configurations...</p>
              ) : httpConfigs.length === 0 ? (
                <p className="text-base text-slate-500">No HTTP configurations yet</p>
              ) : (
                <div className="space-y-2">
                  {httpConfigs.map((config: RedteamingHttpConfig) => (
                    <div
                      key={config.name}
                      className="rounded-md border border-slate-800 bg-slate-950/70 p-3 hover:border-sky-500/60 hover:bg-slate-900/80 transition"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h3 className="text-base font-semibold text-slate-50 truncate">
                            {config.name}
                          </h3>
                          <p className="mt-0.5 text-base text-slate-400 truncate">
                            {config.description || 'No description'}
                          </p>
                          <div className="mt-1 flex flex-wrap gap-1.5 text-base text-slate-300">
                            <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-200 text-sm">
                              {config.config.method}
                            </span>
                            <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300 max-w-[260px] truncate text-sm">
                              {config.config.url}
                            </span>
                          </div>
                        </div>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              onClick={() => undefined}
                              className="h-10 w-10 border-slate-800 bg-slate-950 text-rose-300 h"
                            >
                              <i className="fa-solid fa-trash text-lg" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertContent className="bg-slate-950 border border-slate-800 text-slate-100">
                            <AlertDialogHeader>
                              <AlertDialogTitle className="flex items-center gap-2 text-sm">
                                <i className="fa-solid fa-triangle-exclamation text-rose-400" />
                                Delete HTTP configuration?
                              </AlertDialogTitle>
                              <AlertDialogDescription className="text-sm text-slate-400">
                                This will permanently delete{" "}
                                <span className="font-semibold text-slate-200">
                                  {config.name}
                                </span>
                                . This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel className="bg-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white">Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                className="bg-red-600 hover:bg-red-700 text-white"
                                onClick={() => onDelete(config.name)}
                              >
                                <i className="fa-solid fa-trash mr-2 text-xs" />
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertContent>
                        </AlertDialog>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HttpConfiguration;

