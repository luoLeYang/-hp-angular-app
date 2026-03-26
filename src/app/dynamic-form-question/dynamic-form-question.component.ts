// Robin - DynamicFormQuestionComponent: renders a single form field based on controlType
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { QuestionBase } from '../question-base';

@Component({
  selector: 'app-dynamic-form-question',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './dynamic-form-question.component.html',
  styleUrl: './dynamic-form-question.component.css',
})
export class DynamicFormQuestionComponent {
  @Input() question!: QuestionBase<string>;
  @Input() form!: FormGroup;

  get isValid(): boolean {
    const ctrl = this.form.controls[this.question.key];
    return ctrl.valid;
  }
}
