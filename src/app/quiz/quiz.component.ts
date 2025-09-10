import { Component } from '@angular/core';
import { QuizService, QuestionWrapper, Response } from '../quiz.service';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css']
})
export class QuizComponent {
  quizId = 1;
  questions: QuestionWrapper[] = [];
  userResponses: { [key: number]: string } = {};
  score: number | null = null;
  submitted = false;

  constructor(private quizService: QuizService) {}

  loadQuiz() {
    this.quizService.getQuizQuestions(this.quizId).subscribe(questions => {
      this.questions = questions;
      this.userResponses = {};
      this.score = null;
      this.submitted = false;
    });
  }

  submit() {
    const responses: Response[] = this.questions.map(q => ({
      id: q.id,
      response: this.userResponses[q.id] || ''
    }));

    this.quizService.submitQuiz(this.quizId, responses).subscribe(score => {
      this.score = score;
      this.submitted = true;
    });
  }
}
