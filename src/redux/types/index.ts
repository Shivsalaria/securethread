export interface Action {
  type: string;
  payload?: any;
}

export interface ProfileAction extends Action {
  payload: {
    id?: string;
    name: string;
    target: string;
    description: string;
    type?: 'api' | 'web' | 'mobile' | 'service';
    parentId?: string;
  };
}

export interface SetActiveProfileAction extends Action {
  payload: string | null;
}

export interface ShowProfileDialogAction extends Action {
  payload: boolean;
}

