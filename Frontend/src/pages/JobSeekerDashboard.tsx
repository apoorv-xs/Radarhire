import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertTriangle, Upload, ArrowLeft, BarChart3, Target, Lightbulb } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface AnalysisResult {
  candidate: string;
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  feedback: string;
}

const JobSeekerDashboard = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile || !jobDescription.trim()) return;
    
    setIsAnalyzing(true);
    
    // Simulate API call
    setTimeout(() => {
      setAnalysisResult({
        candidate: "Aakash Roy",
        matchScore: 89,
        matchedSkills: ["Python", "React", "Flask", "REST APIs"],
        missingSkills: ["Docker", "MongoDB"],
        feedback: "You're a strong match for this role. Upskilling in Docker and MongoDB could improve your fit."
      });
      setIsAnalyzing(false);
    }, 2500);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "match-score-high";
    if (score >= 60) return "match-score-medium";
    return "match-score-low";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-accent/10">
      <div className="container mx-auto p-6 max-w-4xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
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
            <h1 className="text-3xl font-bold text-foreground">Resume Analysis</h1>
            <p className="text-muted-foreground">Upload your resume and get AI-powered insights</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-primary" />
                  Upload Resume
                </CardTitle>
                <CardDescription>
                  Choose your resume file to analyze
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center transition-colors hover:border-primary/50">
                  {!selectedFile ? (
                    <div className="space-y-4">
                      <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">
                          Click to upload or drag and drop
                        </p>
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                          className="hidden"
                          id="resume-upload"
                        />
                        <Button asChild variant="outline">
                          <label htmlFor="resume-upload" className="cursor-pointer">
                            Choose File
                          </label>
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <CheckCircle className="h-12 w-12 text-success mx-auto" />
                      <div>
                        <p className="font-medium text-success">Resume Uploaded Successfully!</p>
                        <p className="text-sm text-muted-foreground">{selectedFile.name}</p>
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
                  Paste the job description you're applying for
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Paste the job description here..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="min-h-[200px] transition-fast"
                  disabled={isAnalyzing}
                />
                <Button 
                  onClick={handleAnalyze}
                  disabled={!selectedFile || !jobDescription.trim() || isAnalyzing}
                  className="w-full mt-4 btn-primary"
                >
                  {isAnalyzing ? "Analyzing..." : "Analyze Resume"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {isAnalyzing && (
              <Card className="card-hover">
                <CardContent className="p-8 text-center">
                  <div className="animate-pulse space-y-4">
                    <BarChart3 className="h-12 w-12 text-primary mx-auto animate-bounce" />
                    <div>
                      <h3 className="text-lg font-semibold">Analyzing Your Resume...</h3>
                      <p className="text-muted-foreground">AI is processing your resume against the job requirements</p>
                    </div>
                    <Progress value={75} className="w-full" />
                  </div>
                </CardContent>
              </Card>
            )}

            {analysisResult && !isAnalyzing && (
              <Card className="card-hover shadow-large animate-fade-in">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    Analysis Results
                  </CardTitle>
                  <CardDescription>
                    AI-powered insights for {analysisResult.candidate}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Match Score */}
                  <div className="text-center p-6 bg-gradient-card rounded-lg">
                    <div className="text-4xl font-bold text-primary mb-2">
                      {analysisResult.matchScore}%
                    </div>
                    <p className="text-muted-foreground">Match Score</p>
                    <Progress 
                      value={analysisResult.matchScore} 
                      className="w-full mt-3" 
                    />
                  </div>

                  {/* Skills Analysis */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-success mb-3 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" />
                        Matched Skills
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {analysisResult.matchedSkills.map((skill, index) => (
                          <Badge key={index} variant="default" className="bg-success text-success-foreground">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-warning mb-3 flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4" />
                        Missing Skills
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {analysisResult.missingSkills.map((skill, index) => (
                          <Badge key={index} variant="outline" className="border-warning text-warning">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Feedback */}
                  <div className="p-4 bg-accent/20 rounded-lg">
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-primary">
                      <Lightbulb className="h-4 w-4" />
                      AI Feedback
                    </h4>
                    <p className="text-muted-foreground">{analysisResult.feedback}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobSeekerDashboard;