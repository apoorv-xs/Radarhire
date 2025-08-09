import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { 
  Upload, 
  ArrowLeft, 
  Users, 
  CheckCircle, 
  X, 
  Download, 
  LayoutGrid, 
  List,
  ChevronDown,
  ChevronUp,
  Target,
  TrendingUp
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Candidate {
  id: string;
  name: string;
  matchScore: number;
  skills: string[];
  status: 'shortlisted' | 'eliminated';
  rejectionReason?: string;
}

const RecruiterDashboard = () => {
  const navigate = useNavigate();
  const [resumesUploaded, setResumesUploaded] = useState(false);
  const [jobDescription, setJobDescription] = useState("");
  const [viewMode, setViewMode] = useState<'card' | 'table'>('card');
  const [shortlistedOpen, setShortlistedOpen] = useState(true);
  const [eliminatedOpen, setEliminatedOpen] = useState(true);

  const candidates: Candidate[] = [
    {
      id: '1',
      name: 'Aditi Verma',
      matchScore: 92,
      skills: ['React', 'Flask', 'PostgreSQL'],
      status: 'shortlisted'
    },
    {
      id: '2',
      name: 'Saurabh Patel',
      matchScore: 85,
      skills: ['Frontend', 'React', 'UX'],
      status: 'shortlisted'
    },
    {
      id: '3',
      name: 'Ravi Deshmukh',
      matchScore: 88,
      skills: ['Python', 'APIs', 'Django'],
      status: 'shortlisted'
    },
    {
      id: '4',
      name: 'Shruti Menon',
      matchScore: 52,
      skills: ['Java', 'Spring'],
      status: 'eliminated',
      rejectionReason: 'No web development skills'
    },
    {
      id: '5',
      name: 'Akash Sharma',
      matchScore: 60,
      skills: ['HTML', 'CSS', 'JavaScript'],
      status: 'eliminated',
      rejectionReason: 'Missing React experience'
    },
    {
      id: '6',
      name: 'Tanya Kapoor',
      matchScore: 49,
      skills: ['UI/UX', 'Figma', 'Photoshop'],
      status: 'eliminated',
      rejectionReason: 'Strong in UI/UX but lacks backend knowledge'
    }
  ];

  const shortlistedCandidates = candidates.filter(c => c.status === 'shortlisted');
  const eliminatedCandidates = candidates.filter(c => c.status === 'eliminated');

  const handleResumeUpload = () => {
    setResumesUploaded(true);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-success text-success-foreground";
    if (score >= 60) return "bg-warning text-warning-foreground";
    return "bg-destructive text-destructive-foreground";
  };

  const CandidateCard = ({ candidate }: { candidate: Candidate }) => (
    <Card className="card-hover transition-smooth">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-semibold text-lg">{candidate.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge className={getScoreColor(candidate.matchScore)}>
                {candidate.matchScore}% Match
              </Badge>
            </div>
          </div>
          {candidate.status === 'shortlisted' ? (
            <CheckCircle className="h-5 w-5 text-success" />
          ) : (
            <X className="h-5 w-5 text-destructive" />
          )}
        </div>
        
        <div className="space-y-3">
          <div>
            <Progress value={candidate.matchScore} className="h-2" />
          </div>
          
          <div className="flex flex-wrap gap-1">
            {candidate.skills.map((skill, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>

          {candidate.rejectionReason && (
            <div className="text-sm text-muted-foreground bg-muted/50 p-2 rounded">
              <strong>Rejected:</strong> {candidate.rejectionReason}
            </div>
          )}

          {candidate.status === 'shortlisted' && (
            <Button size="sm" variant="outline" className="w-full">
              <Download className="h-4 w-4 mr-2" />
              Download Resume
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  const CandidateTableRow = ({ candidate }: { candidate: Candidate }) => (
    <tr className="border-b hover:bg-muted/50 transition-colors">
      <td className="p-4 font-medium">{candidate.name}</td>
      <td className="p-4">
        <Badge className={getScoreColor(candidate.matchScore)}>
          {candidate.matchScore}%
        </Badge>
      </td>
      <td className="p-4">
        <div className="flex flex-wrap gap-1">
          {candidate.skills.slice(0, 2).map((skill, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {skill}
            </Badge>
          ))}
          {candidate.skills.length > 2 && (
            <Badge variant="outline" className="text-xs">
              +{candidate.skills.length - 2}
            </Badge>
          )}
        </div>
      </td>
      <td className="p-4">
        {candidate.status === 'shortlisted' ? (
          <Button size="sm" variant="outline">
            <Download className="h-4 w-4 mr-1" />
            Download
          </Button>
        ) : (
          <span className="text-sm text-muted-foreground">
            {candidate.rejectionReason}
          </span>
        )}
      </td>
    </tr>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-accent/5">
      <div className="container mx-auto p-6 max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => navigate("/")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Recruiter Dashboard</h1>
              <p className="text-muted-foreground">Manage candidate applications and find the best matches</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'card' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('card')}
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'table' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('table')}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Section */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-primary" />
                  Upload Resumes
                </CardTitle>
                <CardDescription>
                  Upload multiple candidate resumes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center transition-colors hover:border-primary/50">
                  {!resumesUploaded ? (
                    <div className="space-y-4">
                      <Upload className="h-10 w-10 text-muted-foreground mx-auto" />
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">
                          Upload multiple files
                        </p>
                        <Button onClick={handleResumeUpload} variant="outline">
                          Choose Files
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <CheckCircle className="h-10 w-10 text-success mx-auto" />
                      <div>
                        <p className="font-medium text-success">6 Resumes Uploaded</p>
                        <p className="text-sm text-muted-foreground">Ready for analysis</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Job Description
                </CardTitle>
                <CardDescription>
                  Define the role requirements
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Paste the job description here..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="min-h-[150px]"
                />
              </CardContent>
            </Card>

            {/* Stats Card */}
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Quick Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Candidates</span>
                  <span className="font-semibold">6</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shortlisted</span>
                  <span className="font-semibold text-success">3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Eliminated</span>
                  <span className="font-semibold text-destructive">3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Avg. Match Score</span>
                  <span className="font-semibold">71%</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shortlisted Candidates */}
            <Collapsible open={shortlistedOpen} onOpenChange={setShortlistedOpen}>
              <CollapsibleTrigger asChild>
                <Card className="cursor-pointer hover:shadow-medium transition-smooth">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2 text-success">
                        <CheckCircle className="h-5 w-5" />
                        Shortlisted Candidates ({shortlistedCandidates.length})
                      </CardTitle>
                      {shortlistedOpen ? (
                        <ChevronUp className="h-5 w-5" />
                      ) : (
                        <ChevronDown className="h-5 w-5" />
                      )}
                    </div>
                    <CardDescription>
                      Candidates that meet the job requirements
                    </CardDescription>
                  </CardHeader>
                </Card>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-4 mt-4">
                {viewMode === 'card' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {shortlistedCandidates.map((candidate) => (
                      <CandidateCard key={candidate.id} candidate={candidate} />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="p-0">
                      <table className="w-full">
                        <thead className="border-b">
                          <tr className="bg-muted/50">
                            <th className="p-4 text-left font-medium">Name</th>
                            <th className="p-4 text-left font-medium">Match</th>
                            <th className="p-4 text-left font-medium">Skills</th>
                            <th className="p-4 text-left font-medium">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {shortlistedCandidates.map((candidate) => (
                            <CandidateTableRow key={candidate.id} candidate={candidate} />
                          ))}
                        </tbody>
                      </table>
                    </CardContent>
                  </Card>
                )}
              </CollapsibleContent>
            </Collapsible>

            {/* Eliminated Candidates */}
            <Collapsible open={eliminatedOpen} onOpenChange={setEliminatedOpen}>
              <CollapsibleTrigger asChild>
                <Card className="cursor-pointer hover:shadow-medium transition-smooth">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2 text-destructive">
                        <X className="h-5 w-5" />
                        Eliminated Candidates ({eliminatedCandidates.length})
                      </CardTitle>
                      {eliminatedOpen ? (
                        <ChevronUp className="h-5 w-5" />
                      ) : (
                        <ChevronDown className="h-5 w-5" />
                      )}
                    </div>
                    <CardDescription>
                      Candidates that don't meet the requirements
                    </CardDescription>
                  </CardHeader>
                </Card>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-4 mt-4">
                {viewMode === 'card' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {eliminatedCandidates.map((candidate) => (
                      <CandidateCard key={candidate.id} candidate={candidate} />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="p-0">
                      <table className="w-full">
                        <thead className="border-b">
                          <tr className="bg-muted/50">
                            <th className="p-4 text-left font-medium">Name</th>
                            <th className="p-4 text-left font-medium">Match</th>
                            <th className="p-4 text-left font-medium">Skills</th>
                            <th className="p-4 text-left font-medium">Reason</th>
                          </tr>
                        </thead>
                        <tbody>
                          {eliminatedCandidates.map((candidate) => (
                            <CandidateTableRow key={candidate.id} candidate={candidate} />
                          ))}
                        </tbody>
                      </table>
                    </CardContent>
                  </Card>
                )}
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;