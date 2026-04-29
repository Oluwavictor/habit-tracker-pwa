export type User = {
	id: string;
	email: string;
	password: string;
	createdAt: string;
  };
  
  export type Session = {
	userId: string;
	email: string;
  };
  
  export type AuthenticateUserDTO = {
	email: string;
	password: string;
  };