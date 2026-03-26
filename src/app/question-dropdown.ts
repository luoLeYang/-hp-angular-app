// Robin - DropdownQuestion: a select/dropdown typed question
import { QuestionBase } from './question-base';

export class DropdownQuestion extends QuestionBase<string> {
  override controlType = 'dropdown';

  constructor(options: ConstructorParameters<typeof QuestionBase<string>>[0] = {}) {
    super(options);
  }
}
