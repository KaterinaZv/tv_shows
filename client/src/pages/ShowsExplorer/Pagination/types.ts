export type Props = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export type PageButtonData = {
  number: number;
  ariaLabel: string;
  isCurrent: boolean;
};
