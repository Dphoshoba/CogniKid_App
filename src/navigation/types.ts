import { NavigateFunction } from 'react-router-dom';

export interface ScreenProps<T extends string = string> {
  navigate?: NavigateFunction;
}

export type RootStackParamList = {
  Onboarding: undefined;
  AgeSelection: undefined;
  InfantToddler: undefined;
  EarlyChildhood: undefined;
  PreTeen: undefined;
  TeenAdult: undefined;
  Parent: undefined;
}; 