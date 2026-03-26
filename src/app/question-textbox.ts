// Robin - TextboxQuestion: a text-input typed question
import { QuestionBase } from './question-base';

export class TextboxQuestion extends QuestionBase<string> {
  override controlType = 'textbox';

  constructor(options: ConstructorParameters<typeof QuestionBase<string>>[0] = {}) {
    super(options);
  }
}
