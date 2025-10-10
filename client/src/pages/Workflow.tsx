import { useEffect, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  CheckCircle, 
  Search, 
  FileText, 
  DollarSign, 
  CreditCard, 
  Users,
  ArrowRight,
  Home
} from "lucide-react";
import Header from "@/components/Header";
import FeasibilityChecker from "@/components/FeasibilityChecker";
import { queryClient, apiRequest } from "@/lib/queryClient";

type WorkflowStep = 
  | "property_analysis"
  | "review_results" 
  | "select_plan"
  | "get_quote"
  | "pay_deposit"
  | "connect_builder"
  | "completed";

interface UserWorkflow {
  id: string;
  userId: string;
  currentStep: WorkflowStep;
  feasibilityCheckId: string | null;
  selectedPlanId: string | null;
  quoteId: string | null;
  completedSteps: string[];
  createdAt: string;
  updatedAt: string;
}

const steps = [
  {
    id: "property_analysis",
    number: 1,
    title: "Property Analysis",
    description: "Check if your property is suitable for an ADU",
    icon: Search,
  },
  {
    id: "review_results",
    number: 2,
    title: "Review Results",
    description: "See your property's feasibility assessment",
    icon: FileText,
  },
  {
    id: "select_plan",
    number: 3,
    title: "Select ADU Plan",
    description: "Choose the perfect ADU design for your needs",
    icon: Home,
  },
  {
    id: "get_quote",
    number: 4,
    title: "Get Quote",
    description: "Receive a detailed, itemized quote",
    icon: DollarSign,
  },
  {
    id: "pay_deposit",
    number: 5,
    title: "Pay Deposit",
    description: "Secure your project with a deposit payment",
    icon: CreditCard,
  },
  {
    id: "connect_builder",
    number: 6,
    title: "Connect with Builder",
    description: "Get matched with vetted builders in your area",
    icon: Users,
  },
];

export default function Workflow() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [feasibilityCompleted, setFeasibilityCompleted] = useState(false);

  const { data: workflow, isLoading } = useQuery<UserWorkflow>({
    queryKey: ["/api/workflow"],
    enabled: !!user,
  });

  const updateWorkflowMutation = useMutation({
    mutationFn: async (data: { step: WorkflowStep }) => {
      return await apiRequest("PATCH", "/api/workflow", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/workflow"] });
    },
  });

  const currentStepIndex = steps.findIndex(step => step.id === workflow?.currentStep);
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const handleStepComplete = (stepId: WorkflowStep) => {
    updateWorkflowMutation.mutate({ step: stepId });
  };

  const handleFeasibilityComplete = () => {
    setFeasibilityCompleted(true);
    handleStepComplete("review_results");
  };

  const navigateToPlans = () => {
    navigate("/plans");
  };

  const navigateToBuilders = () => {
    navigate("/builders");
  };

  if (!user) {
    navigate("/");
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your workflow...</p>
        </div>
      </div>
    );
  }

  const currentStep = steps[currentStepIndex];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2" data-testid="text-workflow-title">
              Your ADU Journey
            </h1>
            <p className="text-muted-foreground mb-4">
              Follow these 6 steps to build your dream ADU
            </p>
            <div className="mb-2">
              <Progress value={progress} className="h-3" data-testid="progress-workflow" />
            </div>
            <p className="text-sm text-muted-foreground">
              Step {currentStepIndex + 1} of {steps.length}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Progress Steps</CardTitle>
                  <CardDescription>Track your ADU journey</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {steps.map((step, index) => {
                      const Icon = step.icon;
                      const isCompleted = workflow?.completedSteps?.includes(step.id);
                      const isCurrent = step.id === workflow?.currentStep;
                      
                      return (
                        <div
                          key={step.id}
                          className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${
                            isCurrent ? "bg-primary/10 border border-primary/20" : ""
                          }`}
                          data-testid={`step-${step.id}`}
                        >
                          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                            isCompleted 
                              ? "bg-accent text-accent-foreground"
                              : isCurrent
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}>
                            {isCompleted ? (
                              <CheckCircle className="h-5 w-5" />
                            ) : (
                              <Icon className="h-4 w-4" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`font-medium text-sm ${
                              isCurrent ? "text-foreground" : "text-muted-foreground"
                            }`}>
                              {step.title}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    {currentStep && (() => {
                      const Icon = currentStep.icon;
                      return (
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                      );
                    })()}
                    <div>
                      <CardTitle data-testid="text-current-step-title">
                        Step {currentStep?.number}: {currentStep?.title}
                      </CardTitle>
                      <CardDescription>{currentStep?.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {workflow?.currentStep === "property_analysis" && (
                    <div>
                      <p className="text-muted-foreground mb-6">
                        Enter your property address below to check if it's suitable for an ADU. 
                        We'll analyze zoning regulations, lot size, and local requirements.
                      </p>
                      <FeasibilityChecker onComplete={handleFeasibilityComplete} />
                    </div>
                  )}

                  {workflow?.currentStep === "review_results" && (
                    <div>
                      <div className="bg-accent/10 border border-accent/20 rounded-lg p-6 mb-6">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                          <div>
                            <h3 className="font-semibold text-lg mb-2">Property Analysis Complete!</h3>
                            <p className="text-muted-foreground">
                              Your property has been analyzed. Review the feasibility results 
                              and when you're ready, proceed to select an ADU plan.
                            </p>
                          </div>
                        </div>
                      </div>
                      <Button 
                        onClick={() => handleStepComplete("select_plan")}
                        data-testid="button-next-step"
                      >
                        Continue to Plan Selection
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  )}

                  {workflow?.currentStep === "select_plan" && (
                    <div>
                      <p className="text-muted-foreground mb-6">
                        Browse our collection of professionally designed ADU plans. 
                        Choose the one that best fits your needs and budget.
                      </p>
                      <Button onClick={navigateToPlans} data-testid="button-browse-plans">
                        Browse ADU Plans
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  )}

                  {workflow?.currentStep === "get_quote" && (
                    <div>
                      <p className="text-muted-foreground mb-6">
                        You've selected an ADU plan. Now let's generate a detailed quote 
                        with transparent pricing for your project.
                      </p>
                      <Button onClick={() => handleStepComplete("pay_deposit")} data-testid="button-get-quote">
                        Generate Quote
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  )}

                  {workflow?.currentStep === "pay_deposit" && (
                    <div>
                      <p className="text-muted-foreground mb-6">
                        Secure your ADU project by paying a deposit. This reserves your 
                        spot in the construction queue and locks in your pricing.
                      </p>
                      <Button onClick={() => handleStepComplete("connect_builder")} data-testid="button-pay-deposit">
                        Pay Deposit
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  )}

                  {workflow?.currentStep === "connect_builder" && (
                    <div>
                      <p className="text-muted-foreground mb-6">
                        Great! Now let's connect you with vetted builders in your area. 
                        Browse builder profiles and choose the right one for your project.
                      </p>
                      <Button onClick={navigateToBuilders} data-testid="button-find-builders">
                        Find Builders
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  )}

                  {workflow?.currentStep === "completed" && (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="h-8 w-8 text-accent" />
                      </div>
                      <h3 className="text-2xl font-bold mb-2">Congratulations!</h3>
                      <p className="text-muted-foreground mb-6">
                        You've completed all steps. Your ADU project is ready to begin construction.
                      </p>
                      <Button onClick={() => navigate("/")} data-testid="button-dashboard">
                        Go to Dashboard
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
