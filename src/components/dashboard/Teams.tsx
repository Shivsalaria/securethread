// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
// import { Textarea } from "@/components/ui/textarea";
// import { useState } from "react";

// type TeamRole = "admin" | "member" | "viewer";
// type TeamMember = { id: string; name: string; email: string; role: TeamRole; lastActive: string; avatar: string };
// type Team = { id: string; name: string; description: string; createdAt: string; members: TeamMember[] };

// function Teams() {
//   const [showInviteDialog, setShowInviteDialog] = useState(false);
//   const [showTeamDialog, setShowTeamDialog] = useState(false);
//   const [selectedTeam, setSelectedTeam] = useState('');
//   const [inviteEmail, setInviteEmail] = useState('');
//   const [inviteRole, setInviteRole] = useState<TeamRole>('member');
//   const [newTeam, setNewTeam] = useState({ name: '', description: '' });
//   const [teams, setTeams] = useState<Team[]>([
//     {
//       id: 'team-alpha',
//       name: 'Security Team Alpha',
//       description: 'Blue team for monitoring and incident response',
//       createdAt: '2025-10-01',
//       members: [
//         { id: 'u1', name: 'Aisha Khan', email: 'aisha@example.com', role: 'admin', lastActive: '2h ago', avatar: 'AK' },
//         { id: 'u2', name: 'Ravi Patel', email: 'ravi@example.com', role: 'member', lastActive: '5h ago', avatar: 'RP' },
//         { id: 'u3', name: 'Sara Ali', email: 'sara@example.com', role: 'viewer', lastActive: 'Never', avatar: 'SA' }
//       ]
//     },
//     {
//       id: 'team-bravo',
//       name: 'Red Team Bravo',
//       description: 'Offensive security and adversary simulations',
//       createdAt: '2025-09-20',
//       members: [
//         { id: 'u4', name: 'John Doe', email: 'john@example.com', role: 'admin', lastActive: '1d ago', avatar: 'JD' },
//         { id: 'u5', name: 'Jane Smith', email: 'jane@example.com', role: 'member', lastActive: '3d ago', avatar: 'JS' }
//       ]
//     }
//   ]);

//   const inviteMember = () => {
//     console.log('Inviting member:', inviteEmail, 'with role:', inviteRole);
//   };

//   const createTeam = () => {
//     const id = `team-${Date.now()}`;
//     const created: Team = { id, name: newTeam.name || 'New Team', description: newTeam.description || '', createdAt: new Date().toISOString().slice(0, 10), members: [] };
//     setTeams([...teams, created]);
//     setShowTeamDialog(false);
//     setNewTeam({ name: '', description: '' });
//   };



//   return (
//       <div className="space-y-6" >
//         <div className="flex justify-between items-center" >
//           <div>
//             <h2 className="text-2xl font-bold" > Teams </h2>
//             < p className="text-slate-600" > Manage your security teams and collaborations </p>
//           </div>
//           < div className="flex space-x-2" >
//             <Dialog open={showInviteDialog} onOpenChange={setShowInviteDialog} >
//               <DialogTrigger asChild >
//                 <Button variant="outline" className="!rounded-button whitespace-nowrap cursor-pointer" >
//                   <i className="fas fa-user-plus mr-2" > </i>
//                   Invite Member
//                 </Button>
//               </DialogTrigger>
//               < DialogContent >
//                 <DialogHeader>
//                   <DialogTitle>Invite Team Member </DialogTitle>
//                   <DialogDescription>
//                     Send an invitation to join your security team
//                   </DialogDescription>
//                 </DialogHeader>
//                 < div className="space-y-4 py-4" >
//                   <div className="space-y-2" >
//                     <Label>Team </Label>
//                     < Select value={selectedTeam} onValueChange={setSelectedTeam} >
//                       <SelectTrigger className="w-full !rounded-button" >
//                         <SelectValue placeholder="Select Team" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         {
//                           teams.map(team => (
//                             <SelectItem key={team.id} value={team.id} >
//                               {team.name}
//                             </SelectItem>
//                           ))
//                         }
//                       </SelectContent>
//                     </Select>
//                   </div>
//                   < div className="space-y-2" >
//                     <Label>Email Address </Label>
//                     < Input
//                       placeholder="colleague@company.com"
//                       value={inviteEmail}
//                       onChange={(e) => setInviteEmail(e.target.value)}
//                     />
//                   </div>
//                   < div className="space-y-2" >
//                     <Label>Role </Label>
//                   < Select value={inviteRole} onValueChange={(value: string) => setInviteRole(value as TeamRole)}>
//                       <SelectTrigger className="w-full !rounded-button" >
//                         <SelectValue />
//                       </SelectTrigger>
//                       < SelectContent >
//                         <SelectItem value="admin" > Admin - Full access </SelectItem>
//                         < SelectItem value="member" > Member - Can execute commands </SelectItem>
//                         < SelectItem value="viewer" > Viewer - Read - only access </SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                 </div>
//                 < DialogFooter >
//                   <Button variant="outline" onClick={() => setShowInviteDialog(false)} className="!rounded-button whitespace-nowrap cursor-pointer" >
//                     Cancel
//                   </Button>
//                   < Button onClick={inviteMember} className="!rounded-button whitespace-nowrap cursor-pointer" >
//                     Send Invitation
//                   </Button>
//                 </DialogFooter>
//               </DialogContent>
//             </Dialog>
//             < Dialog open={showTeamDialog} onOpenChange={setShowTeamDialog} >
//               <DialogTrigger asChild >
//                 <Button className="!rounded-button whitespace-nowrap cursor-pointer" >
//                   <i className="fas fa-plus mr-2" > </i>
//                   Create Team
//                 </Button>
//               </DialogTrigger>
//               < DialogContent >
//                 <DialogHeader>
//                   <DialogTitle>Create New Team </DialogTitle>
//                   <DialogDescription>
//                     Create a new security team for collaboration
//                   </DialogDescription>
//                 </DialogHeader>
//                 < div className="space-y-4 py-4" >
//                   <div className="space-y-2" >
//                     <Label>Team Name </Label>
//                     < Input
//                       placeholder="Security Team Bravo"
//                       value={newTeam.name}
//                       onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
//                     />
//                   </div>
//                   < div className="space-y-2" >
//                     <Label>Description </Label>
//                     < Textarea
//                       placeholder="Brief description of the team purpose"
//                       value={newTeam.description}
//                       onChange={(e) => setNewTeam({ ...newTeam, description: e.target.value })}
//                     />
//                   </div>
//                 </div>
//                 < DialogFooter >
//                   <Button variant="outline" onClick={() => setShowTeamDialog(false)} className="!rounded-button whitespace-nowrap cursor-pointer" >
//                     Cancel
//                   </Button>
//                   < Button onClick={createTeam} className="!rounded-button whitespace-nowrap cursor-pointer" >
//                     Create Team
//                   </Button>
//                 </DialogFooter>
//               </DialogContent>
//             </Dialog>
//           </div>
//         </div>

//         < div className="grid grid-cols-1 lg:grid-cols-2 gap-6" >
//           {
//             teams.map(team => (
//               <Card key={team.id} >
//                 <CardHeader>
//                   <div className="flex justify-between items-start" >
//                     <div>
//                       <CardTitle className="text-lg" > {team.name} </CardTitle>
//                       < CardDescription > {team.description} </CardDescription>
//                     </div>
//                     < Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-200" >
//                       {team.members.length} members
//                     </Badge>
//                   </div>
//                 </CardHeader>
//                 < CardContent >
//                   <div className="space-y-4" >
//                     <div>
//                       <h4 className="font-medium mb-3" > Team Members </h4>
//                       < div className="space-y-2" >
//                         {
//                           team.members.map(member => (
//                             <div key={member.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg" >
//                               <div className="flex items-center space-x-3" >
//                                 <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center">
//                                   <span className="text-xs">{member.avatar}</span>
//                                 </div>
//                                 < div >
//                                   <div className="font-medium text-sm" > {member.name} </div>
//                                   < div className="text-xs text-slate-500" > {member.email} </div>
//                                 </div>
//                               </div>
//                               < div className="flex items-center space-x-2" >
//                                 <Badge variant={member.role === 'admin' ? 'default' : 'secondary'} className="text-xs" >
//                                   {member.role}
//                                 </Badge>
//                                 < div className="flex items-center text-xs text-slate-500" >
//                                   <span className={`w-2 h-2 rounded-full mr-1 ${member.lastActive === 'Never' ? 'bg-slate-400' : 'bg-green-500'}`} > </span>
//                                   {member.lastActive === 'Never' ? 'Pending' : 'Active'}
//                                 </div>
//                               </div>
//                             </div>
//                           ))
//                         }
//                       </div>
//                     </div>
//                     < div className="flex justify-between items-center pt-4 border-t" >
//                       <div className="text-xs text-slate-500" >
//                         Created {team.createdAt}
//                       </div>
//                       < div className="flex space-x-2" >
//                         <Button variant="outline" size="sm" className="!rounded-button whitespace-nowrap cursor-pointer" >
//                           <i className="fas fa-cog mr-2" > </i>
//                           Settings
//                         </Button>
//                         < Button variant="outline" size="sm" className="!rounded-button whitespace-nowrap cursor-pointer" onClick={() => {
//                           setSelectedTeam(team.id);
//                           setShowInviteDialog(true);
//                         }}>
//                           <i className="fas fa-user-plus mr-2" > </i>
//                           Invite
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//         </div>
//       </div>
//     );
// }

// export default Teams



function Teams() {
  return (
    <div>
      hello teams
    </div>
  )
}

export default Teams
