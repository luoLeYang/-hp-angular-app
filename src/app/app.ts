import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DynamicFormComponent } from './dynamic-form/dynamic-form.component';
import { QuestionBase } from './question-base';
import { TextboxQuestion } from './question-textbox';
import { DropdownQuestion } from './question-dropdown';

// Robin - App: root component; includes the Sorting Hat + the new Dynamic Enrollment Form
@Component({
  selector: 'app-root',
  imports: [FormsModule, DynamicFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  studentName = '';
  assignedHouse = '';
  error = '';
  readonly houses = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'];

  // Robin - enrollmentQuestions: dynamic form fields for Hogwarts enrollment
  enrollmentQuestions: QuestionBase<string>[] = [
    new TextboxQuestion({
      key: 'firstName',
      label: 'First Name',
      value: '',
      required: true,
      order: 1,
      type: 'text',
    }),
    new TextboxQuestion({
      key: 'lastName',
      label: 'Last Name',
      value: '',
      required: true,
      order: 2,
      type: 'text',
    }),
    new TextboxQuestion({
      key: 'email',
      label: 'Email Address',
      value: '',
      required: true,
      order: 3,
      type: 'email',
    }),
    new DropdownQuestion({
      key: 'preferredHouse',
      label: 'Preferred House',
      value: '',
      required: true,
      order: 4,
      options: [
        { key: 'gryffindor', value: 'Gryffindor' },
        { key: 'hufflepuff', value: 'Hufflepuff' },
        { key: 'ravenclaw', value: 'Ravenclaw' },
        { key: 'slytherin', value: 'Slytherin' },
      ],
    }),
    new DropdownQuestion({
      key: 'wandWood',
      label: 'Wand Wood',
      value: '',
      required: false,
      order: 5,
      options: [
        { key: 'holly', value: 'Holly' },
        { key: 'oak', value: 'Oak' },
        { key: 'elder', value: 'Elder' },
        { key: 'vine', value: 'Vine' },
        { key: 'willow', value: 'Willow' },
      ],
    }),
    new TextboxQuestion({
      key: 'patronus',
      label: 'Patronus Animal',
      value: '',
      required: false,
      order: 6,
      type: 'text',
    }),
  ];

  assignHouse(): void {
    if (!this.studentName.trim()) {
      this.error = 'Please enter your name first.';
      this.assignedHouse = '';
      return;
    }

    const randomIndex = Math.floor(Math.random() * this.houses.length);
    this.assignedHouse = this.houses[randomIndex];
    this.error = '';
  }
}
