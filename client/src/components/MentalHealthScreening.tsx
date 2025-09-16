import { useState } from "react";
import { CheckCircle, AlertCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface Question {
  id: string;
  text: string;
  options: { value: number; label: string }[];
}

interface ScreeningProps {
  type: 'PHQ-9' | 'GAD-7';
  onComplete?: (score: number, riskLevel: 'low' | 'medium' | 'high') => void;
}

export function MentalHealthScreening({ type, onComplete }: ScreeningProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [result, setResult] = useState<{ score: number; riskLevel: 'low' | 'medium' | 'high'; interpretation: string } | null>(null);

  const phq9Questions: Question[] = [
    {
      id: 'phq1',
      text: 'Little interest or pleasure in doing things',
      options: [
        { value: 0, label: 'Not at all' },
        { value: 1, label: 'Several days' },
        { value: 2, label: 'More than half the days' },
        { value: 3, label: 'Nearly every day' }
      ]
    },
    {
      id: 'phq2',
      text: 'Feeling down, depressed, or hopeless',
      options: [
        { value: 0, label: 'Not at all' },
        { value: 1, label: 'Several days' },
        { value: 2, label: 'More than half the days' },
        { value: 3, label: 'Nearly every day' }
      ]
    },
    {
      id: 'phq3',
      text: 'Trouble falling or staying asleep, or sleeping too much',
      options: [
        { value: 0, label: 'Not at all' },
        { value: 1, label: 'Several days' },
        { value: 2, label: 'More than half the days' },
        { value: 3, label: 'Nearly every day' }
      ]
    }
  ];

  const gad7Questions: Question[] = [
    {
      id: 'gad1',
      text: 'Feeling nervous, anxious, or on edge',
      options: [
        { value: 0, label: 'Not at all' },
        { value: 1, label: 'Several days' },
        { value: 2, label: 'More than half the days' },
        { value: 3, label: 'Nearly every day' }
      ]
    },
    {
      id: 'gad2',
      text: 'Not being able to stop or control worrying',
      options: [
        { value: 0, label: 'Not at all' },
        { value: 1, label: 'Several days' },
        { value: 2, label: 'More than half the days' },
        { value: 3, label: 'Nearly every day' }
      ]
    },
    {
      id: 'gad3',
      text: 'Worrying too much about different things',
      options: [
        { value: 0, label: 'Not at all' },
        { value: 1, label: 'Several days' },
        { value: 2, label: 'More than half the days' },
        { value: 3, label: 'Nearly every day' }
      ]
    }
  ];

  const questions = type === 'PHQ-9' ? phq9Questions : gad7Questions;
  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (value: string) => {
    setAnswers(prev => ({ ...prev, [currentQ.id]: parseInt(value) }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      completeScreening();
    }
  };

  const completeScreening = () => {
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    let riskLevel: 'low' | 'medium' | 'high';
    let interpretation: string;

    if (type === 'PHQ-9') {
      if (totalScore <= 4) {
        riskLevel = 'low';
        interpretation = 'Minimal depression symptoms';
      } else if (totalScore <= 9) {
        riskLevel = 'medium';
        interpretation = 'Mild depression symptoms';
      } else {
        riskLevel = 'high';
        interpretation = 'Moderate to severe depression symptoms';
      }
    } else {
      if (totalScore <= 4) {
        riskLevel = 'low';
        interpretation = 'Minimal anxiety symptoms';
      } else if (totalScore <= 9) {
        riskLevel = 'medium';
        interpretation = 'Mild anxiety symptoms';
      } else {
        riskLevel = 'high';
        interpretation = 'Moderate to severe anxiety symptoms';
      }
    }

    setResult({ score: totalScore, riskLevel, interpretation });
    setIsCompleted(true);
    onComplete?.(totalScore, riskLevel);
  };

  if (isCompleted && result) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            {result.riskLevel === 'low' ? (
              <CheckCircle className="h-12 w-12 text-green-500" />
            ) : (
              <AlertCircle className={`h-12 w-12 ${result.riskLevel === 'high' ? 'text-red-500' : 'text-yellow-500'}`} />
            )}
          </div>
          <CardTitle className="text-2xl">{type} Assessment Complete</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
          <div className="space-y-2">
            <div className="text-4xl font-bold text-primary">{result.score}</div>
            <p className="text-muted-foreground">out of {questions.length * 3}</p>
          </div>

          <div className="space-y-2">
            <Badge 
              variant={result.riskLevel === 'low' ? 'default' : result.riskLevel === 'medium' ? 'secondary' : 'destructive'}
              className="text-sm px-4 py-1"
            >
              {result.interpretation}
            </Badge>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 text-left">
            <div className="flex items-start gap-2">
              <Info className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
              <div className="text-sm text-muted-foreground">
                <p className="font-medium mb-2">Next Steps:</p>
                {result.riskLevel === 'low' && (
                  <ul className="list-disc list-inside space-y-1">
                    <li>Continue with self-care practices</li>
                    <li>Explore mental health resources</li>
                    <li>Consider retaking this screening if symptoms change</li>
                  </ul>
                )}
                {result.riskLevel === 'medium' && (
                  <ul className="list-disc list-inside space-y-1">
                    <li>Consider speaking with a counselor</li>
                    <li>Use our AI chat for coping strategies</li>
                    <li>Join peer support groups</li>
                  </ul>
                )}
                {result.riskLevel === 'high' && (
                  <ul className="list-disc list-inside space-y-1">
                    <li>Strongly consider professional counseling</li>
                    <li>Contact our crisis support if needed</li>
                    <li>Reach out to trusted friends or family</li>
                  </ul>
                )}
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button 
              onClick={() => {/* Reset screening */}}
              variant="outline"
              data-testid="button-retake-screening"
              className="flex-1"
            >
              Retake Screening
            </Button>
            <Button 
              data-testid="button-book-session"
              className="flex-1"
            >
              Book Session
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{type} Mental Health Screening</CardTitle>
          <Badge variant="outline" className="text-xs">
            {currentQuestion + 1} of {questions.length}
          </Badge>
        </div>
        <Progress value={progress} className="w-full" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-medium leading-relaxed">
            Over the last 2 weeks, how often have you been bothered by:
          </h3>
          <p className="text-xl font-semibold">{currentQ.text}?</p>
        </div>

        <RadioGroup
          value={answers[currentQ.id]?.toString()}
          onValueChange={handleAnswer}
          className="space-y-3"
        >
          {currentQ.options.map((option, index) => (
            <div key={option.value} className="flex items-center space-x-3 hover-elevate rounded-lg p-3">
              <RadioGroupItem
                value={option.value.toString()}
                id={`option-${index}`}
                data-testid={`radio-option-${index}`}
              />
              <Label
                htmlFor={`option-${index}`}
                className="flex-1 cursor-pointer font-medium"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>

        <div className="flex justify-between pt-4">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestion(prev => prev - 1)}
            disabled={currentQuestion === 0}
            data-testid="button-previous"
          >
            Previous
          </Button>
          <Button
            onClick={handleNext}
            disabled={!(currentQ.id in answers)}
            data-testid="button-next"
          >
            {currentQuestion === questions.length - 1 ? 'Complete' : 'Next'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}