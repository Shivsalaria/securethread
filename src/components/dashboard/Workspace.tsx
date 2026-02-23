
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

type TeamMember = { id: string; name: string; email: string; role: "admin" | "member" | "viewer"; lastActive: string; avatar: string };
type Team = { id: string; name: string; description: string; createdAt: string; members: TeamMember[] };
type WorkspaceType = { id: string; name: string; description: string; createdAt: string; teamId: string; profiles: { id: string }[] };

function Workspace() {
  const [showWorkspaceDialog, setShowWorkspaceDialog] = useState(false);
  const [newWorkspace, setNewWorkspace] = useState({ name: "", description: "", teamId: "" });
  const [teams] = useState<Team[]>([
    {
      id: 'team-alpha',
      name: 'Security Team Alpha',
      description: 'Blue team for monitoring and incident response',
      createdAt: '2025-10-01',
      members: [
        { id: 'u1', name: 'Aisha Khan', email: 'aisha@example.com', role: 'admin', lastActive: '2h ago', avatar: 'AK' },
        { id: 'u2', name: 'Ravi Patel', email: 'ravi@example.com', role: 'member', lastActive: '5h ago', avatar: 'RP' },
        { id: 'u3', name: 'Sara Ali', email: 'sara@example.com', role: 'viewer', lastActive: 'Never', avatar: 'SA' },
        { id: 'u6', name: 'Wei Chen', email: 'wei@example.com', role: 'member', lastActive: '1h ago', avatar: 'WC' }
      ]
    },
    {
      id: 'team-bravo',
      name: 'Red Team Bravo',
      description: 'Offensive security and adversary simulations',
      createdAt: '2025-09-20',
      members: [
        { id: 'u4', name: 'John Doe', email: 'john@example.com', role: 'admin', lastActive: '1d ago', avatar: 'JD' },
        { id: 'u5', name: 'Jane Smith', email: 'jane@example.com', role: 'member', lastActive: '3d ago', avatar: 'JS' }
      ]
    }
  ]);
  const [workspaces] = useState<WorkspaceType[]>([
    { id: 'ws-1', name: 'Prod App Pentest', description: 'External pentest of production app', createdAt: '2025-10-15', teamId: 'team-bravo', profiles: [{ id: 'p1' }, { id: 'p2' }] },
    { id: 'ws-2', name: 'Cloud Hardening', description: 'AWS security baseline review', createdAt: '2025-10-10', teamId: 'team-alpha', profiles: [{ id: 'p3' }] },
    { id: 'ws-3', name: 'API Security Review', description: 'Assess internal APIs', createdAt: '2025-09-28', teamId: 'team-alpha', profiles: [] }
  ]);
  const [, setSelectedWorkspace] = useState<string | null>(null);
  const [, setCurrentView] = useState<"dashboard" | "details">("dashboard");

  const createWorkspace = () => {
    // console.log("Creating workspace:", newWorkspace);
    setShowWorkspaceDialog(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Workspaces</h2>
          <p className="text-slate-600">Organize your security assessments by projects and environments</p>
        </div>
        <Dialog open={showWorkspaceDialog} onOpenChange={setShowWorkspaceDialog}>
          <DialogTrigger asChild>
            <Button className="!rounded-button whitespace-nowrap cursor-pointer">
              <i className="fas fa-plus mr-2"></i>
              Create Workspace
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Workspace</DialogTitle>
              <DialogDescription>Create a workspace to organize profiles and assessments</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Workspace Name</Label>
                <Input
                  placeholder="Production Security Assessment"
                  value={newWorkspace.name}
                  onChange={(e) => setNewWorkspace({ ...newWorkspace, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  placeholder="Brief description of the workspace"
                  value={newWorkspace.description}
                  onChange={(e) => setNewWorkspace({ ...newWorkspace, description: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Assign to Team</Label>
                <Select value={newWorkspace.teamId} onValueChange={(value) => setNewWorkspace({ ...newWorkspace, teamId: value })}>
                  <SelectTrigger className="w-full !rounded-button">
                    <SelectValue placeholder="Select Team" />
                  </SelectTrigger>
                  <SelectContent>
                    {teams.map((team) => (
                      <SelectItem key={team.id} value={team.id}>
                        {team.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowWorkspaceDialog(false)} className="!rounded-button whitespace-nowrap cursor-pointer">
                Cancel
              </Button>
              <Button onClick={createWorkspace} className="!rounded-button whitespace-nowrap cursor-pointer">
                Create Workspace
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {workspaces.map((workspace) => {
          const team = teams.find((t) => t.id === workspace.teamId);
          return (
            <Card
              key={workspace.id}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => {
                setSelectedWorkspace(workspace.id);
                setCurrentView("dashboard");
              }}
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{workspace.name}</CardTitle>
                    <CardDescription>{workspace.description}</CardDescription>
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200">
                    Active
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <i className="fas fa-users text-slate-500"></i>
                      <span className="text-sm font-medium">{team?.name}</span>
                    </div>
                    <div className="flex -space-x-2">
                      {team?.members.slice(0, 3).map((member) => (
                        <div key={member.id} className="h-6 w-6 border-2 border-white rounded-full bg-slate-200 flex items-center justify-center">
                          <span className="text-xs">{member.avatar}</span>
                        </div>
                      ))}
                      {team && team.members.length > 3 && (
                        <div className="h-6 w-6 bg-slate-200 border-2 border-white rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-slate-600">+{team.members.length - 3}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-slate-500">Profiles</div>
                      <div className="font-semibold">{workspace.profiles.length}</div>
                    </div>
                    <div>
                      <div className="text-slate-500">Last Activity</div>
                      <div className="font-semibold">2h ago</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t">
                    <div className="text-xs text-slate-500">Created {workspace.createdAt}</div>
                    <div className="flex space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 !rounded-button cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        <i className="fas fa-cog text-slate-500"></i>
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 !rounded-button cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        <i className="fas fa-external-link-alt text-slate-500"></i>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default Workspace
