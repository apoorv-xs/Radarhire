import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Brain, 
  Users, 
  Target, 
  Zap, 
  BarChart3, 
  CheckCircle, 
  ArrowRight,
  Sparkles,
  TrendingUp,
  Shield,
  Clock
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";
import jobSeekerHero from "@/assets/job-seeker-hero.jpg";
import recruiterHero from "@/assets/recruiter-hero.jpg";

const Index = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<'job-seeker' | 'recruiter'>('job-seeker');

  const handleGetStarted = () => {
    if (selectedRole === 'job-seeker') {
      navigate('/job-seeker');
    } else {
      navigate('/recruiter');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-primary/5">
      {/* Navigation */}
      <nav className="border-b backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">RadarHire AI</span>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">Login</Button>
              <Button size="sm" className="btn-primary">Try Demo</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium transition-all duration-500">
                <Sparkles className="h-4 w-4" />
                AI-Powered Resume Analysis
              </div>
              
              <div className="transition-all duration-500 ease-in-out">
                <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                  {selectedRole === 'job-seeker' ? (
                    <>
                      Land the Job
                      <br />
                      <span className="text-primary">You Deserve</span>
                    </>
                  ) : (
                    <>
                      Hire Smarter.
                      <br />
                      <span className="text-primary">Instantly.</span>
                    </>
                  )}
                </h1>
                
                <p className="text-xl text-muted-foreground max-w-2xl mt-6 transition-all duration-500">
                  {selectedRole === 'job-seeker' 
                    ? "Upload your resume, match it to job roles, and get instant AI-powered feedback to improve your chances."
                    : "Upload multiple resumes, input your job description, and let our AI surface the best-fit candidates."
                  }
                </p>
              </div>
            </div>

            {/* Right Column - Hero Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-large transition-all duration-500 ease-in-out">
                <div className="relative overflow-hidden">
                  <img 
                    src={selectedRole === 'job-seeker' ? jobSeekerHero : recruiterHero}
                    alt={selectedRole === 'job-seeker' 
                      ? "AI-powered candidate profile analysis with glowing skill bubbles" 
                      : "Recruiter dashboard with multiple resumes being ranked"
                    }
                    className={`w-full h-auto transition-all duration-500 ${
                      selectedRole === 'job-seeker' ? 'hero-pulse' : ''
                    }`}
                  />
                  <div className={`absolute inset-0 transition-all duration-500 ${
                    selectedRole === 'job-seeker' 
                      ? 'bg-gradient-to-t from-primary/10 to-transparent' 
                      : 'bg-gradient-to-t from-secondary/10 to-transparent'
                  }`}></div>
                  
                  {/* Floating skill bubbles animation for job seeker */}
                  {selectedRole === 'job-seeker' && (
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="floating-bubble absolute top-1/4 left-1/4 w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center text-sm font-medium text-primary backdrop-blur-sm">
                        React
                      </div>
                      <div className="floating-bubble-delayed absolute top-1/3 right-1/4 w-14 h-14 bg-primary/15 rounded-full flex items-center justify-center text-xs font-medium text-primary backdrop-blur-sm">
                        Python
                      </div>
                      <div className="floating-bubble-slow absolute bottom-1/3 left-1/3 w-12 h-12 bg-primary/25 rounded-full flex items-center justify-center text-xs font-medium text-primary backdrop-blur-sm">
                        AI
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Role Selection */}
          <div className="max-w-2xl mx-auto mt-16">
            <Tabs value={selectedRole} onValueChange={(value) => setSelectedRole(value as any)} className="w-full">
              <TabsList className="grid w-full grid-cols-2 h-14 bg-muted/50 p-1">
                <TabsTrigger 
                  value="job-seeker" 
                  className="flex items-center gap-2 text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Target className="h-5 w-5" />
                  Job Seeker
                </TabsTrigger>
                <TabsTrigger 
                  value="recruiter"
                  className="flex items-center gap-2 text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Users className="h-5 w-5" />
                  Recruiter
                </TabsTrigger>
              </TabsList>
              
              <div className="mt-8">
                <TabsContent value="job-seeker" className="space-y-6">
                  <Card className="card-hover shadow-medium">
                    <CardContent className="p-8 text-center">
                      <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                        <Target className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-semibold mb-2">Optimize Your Resume</h3>
                      <p className="text-muted-foreground mb-6">
                        Get AI-powered insights on how well your resume matches job requirements. 
                        Discover missing skills and improve your chances of getting hired.
                      </p>
                      <div className="flex items-center justify-center gap-8 mb-6 text-sm">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span>Match Analysis</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span>Skill Gaps</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span>AI Feedback</span>
                        </div>
                      </div>
                      <Button 
                        onClick={handleGetStarted}
                        size="lg" 
                        className="btn-primary w-full"
                      >
                        Analyze My Resume
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="recruiter" className="space-y-6">
                  <Card className="card-hover shadow-medium">
                    <CardContent className="p-8 text-center">
                      <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-semibold mb-2">Smart Candidate Screening</h3>
                      <p className="text-muted-foreground mb-6">
                        Upload multiple resumes and instantly identify the best candidates. 
                        Our AI ranks applicants based on job fit and highlights top talent.
                      </p>
                      <div className="flex items-center justify-center gap-8 mb-6 text-sm">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span>Bulk Analysis</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span>Auto Ranking</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span>Quick Insights</span>
                        </div>
                      </div>
                      <Button 
                        onClick={handleGetStarted}
                        size="lg" 
                        className="btn-primary w-full"
                      >
                        Start Screening
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-muted/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose RadarHire AI?
            </h2>
            <p className="text-xl text-muted-foreground">
              Powered by advanced AI to revolutionize your hiring process
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="card-hover">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Lightning Fast</CardTitle>
                <CardDescription>
                  Analyze hundreds of resumes in seconds, not hours
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Precise Matching</CardTitle>
                <CardDescription>
                  AI-powered algorithms ensure accurate candidate scoring
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Better Outcomes</CardTitle>
                <CardDescription>
                  Improve hiring quality and reduce time-to-hire by 60%
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Bias-Free Screening</CardTitle>
                <CardDescription>
                  Objective analysis focuses purely on skills and qualifications
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Real-time Insights</CardTitle>
                <CardDescription>
                  Get instant feedback and recommendations for improvement
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Brain className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Smart Analytics</CardTitle>
                <CardDescription>
                  Deep learning models trained on millions of successful hires
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">98%</div>
              <p className="text-muted-foreground">Accuracy Rate</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">60%</div>
              <p className="text-muted-foreground">Time Saved</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">10K+</div>
              <p className="text-muted-foreground">Resumes Analyzed</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-primary">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Hiring?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Join thousands of companies using AI to make better hiring decisions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={handleGetStarted}
              className="text-primary bg-white hover:bg-white/90"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-6 w-6 bg-gradient-primary rounded flex items-center justify-center">
                <Brain className="h-4 w-4 text-white" />
              </div>
              <span className="font-semibold text-foreground">RadarHire AI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 RadarHire AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
