export type Category = '努力' | '愛' | '人生' | '成功' | '哲学';
export type QuizCategory = Category | 'すべて';

export interface Quote {
  id: string;
  quote: string;
  originalQuote?: string;
  person: string;
  personProfile: string;
  category: Category;
}
