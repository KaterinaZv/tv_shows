export type SessionOption = {
  id: string;
  time: string;
  isSelected: boolean;
};

export type SessionDay = {
  day: string;
  sessions: SessionOption[];
};
