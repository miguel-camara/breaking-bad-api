export interface User {

  id?: number,
  isActive: boolean,
  balance: number,
  avatar?: string,
  firstName: string,
  lastName: string,
  gender?: string

}

export interface Model {
  data: User[],
  first: number | null
  items: number | null,
  last: number | null,
  next: number | null,
  pages: number | null,
  prev: number | null
}
