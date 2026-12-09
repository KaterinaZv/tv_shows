export type LoginErrorParams = {
  // The user tried to submit an email that does not look valid
  isHintVisible: boolean;
  error: Error | null;
};
