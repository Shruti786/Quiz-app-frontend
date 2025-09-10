import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface QuestionWrapper {
  id: number;
  question_title: string;
  option1: string;
  option2: string;
  option3: string;
}

export interface Response {
  id: number;
  response: string;
}

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  private apiUrl = 'http://localhost:8080/quiz'; // Backend URL

  constructor(private http: HttpClient) {}

  getQuizQuestions(quizId: number): Observable<QuestionWrapper[]> {
    return this.http.get<QuestionWrapper[]>(`${this.apiUrl}/get/${quizId}`);
  }

  submitQuiz(quizId: number, responses: Response[]): Observable<number> {
    return this.http.post<number>(`${this.apiUrl}/submit/${quizId}`, responses);
  }
}
