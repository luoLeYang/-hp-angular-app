// Robin - QuestionControlService: converts a question array into a reactive FormGroup
import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { QuestionBase } from './question-base';

@Injectable({ providedIn: 'root' })
export class QuestionControlService {
  toFormGroup(questions: QuestionBase<string>[]) {
    const group: Record<string, FormControl> = {};

    questions.forEach(question => {
      group[question.key] = question.required
        ? new FormControl(question.value ?? '', Validators.required)
        : new FormControl(question.value ?? '');
    });

    return new FormGroup(group);
  }
}
