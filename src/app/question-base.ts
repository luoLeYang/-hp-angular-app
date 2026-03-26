// Robin - QuestionBase: generic base class for all dynamic form questions
export class QuestionBase<T> {
  key: string;
  label: string;
  value: T | undefined;
  required: boolean;
  order: number;
  controlType: string;
  type: string;
  options: { key: string; value: string }[];

  constructor(
    options: {
      key?: string;
      label?: string;
      value?: T;
      required?: boolean;
      order?: number;
      controlType?: string;
      type?: string;
      options?: { key: string; value: string }[];
    } = {}
  ) {
    this.key = options.key ?? '';
    this.label = options.label ?? '';
    this.value = options.value;
    this.required = options.required ?? false;
    this.order = options.order ?? 1;
    this.controlType = options.controlType ?? '';
    this.type = options.type ?? '';
    this.options = options.options ?? [];
  }
}
