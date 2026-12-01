export type Fact = {
  term: string;
  description: string;
};

export type AboutContent = {
  heading: string;
  intro: string;
  facts: Fact[];
  portrait: {
    placeholderLabel: string;
    placeholderText: string;
    caption: string;
  };
  contactPrompt: string;
};
