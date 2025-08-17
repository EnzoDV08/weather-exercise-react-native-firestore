// types.ts
export type DayDoc = {
  name: string;      
  icon: string;       
  createdAt: number;  
};

export type ReadingDoc = {
  temp: number;       
  time: string;       
  createdAt: number; 
};

export type DayWithId = DayDoc & { id: string };
export type ReadingWithId = ReadingDoc & { id: string };
