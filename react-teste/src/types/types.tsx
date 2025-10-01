export type UserProps = {
  id: number;
  name: string;
  age: number;
  gender: "Male" | "Female";
  birth: Date;
  isEmployed: boolean;
};

export type SearchProps = {
  onSearch: (search: string) => void;
};

export const uSer: UserProps[] = [
  {
    id: 1,
    name: "Ana Paula",
    age: 20,
    gender: "Female",
    birth: new Date("2003-12-12"),
    isEmployed: true,
  },
  {
    id: 2,
    name: "Regina Duarte",
    age: 35,
    gender: "Female",
    birth: new Date("1988-05-23"),
    isEmployed: true,
  },
  {
    id: 3,
    name: "António de Panzo",
    age: 22,
    gender: "Male",
    birth: new Date("2001-09-10"),
    isEmployed: true,
  },
  {
    id: 4,
    name: "Carlos Oliveira",
    age: 30,
    gender: "Male",
    birth: new Date("1994-02-17"),
    isEmployed: false,
  },
  {
    id: 5,
    name: "Carlos Eduardo",
    age: 28,
    gender: "Male",
    birth: new Date("1996-03-15"),
    isEmployed: true,
  },
  {
    id: 6,
    name: "Fernanda Souza",
    age: 25,
    gender: "Female",
    birth: new Date("1999-07-22"),
    isEmployed: false,
  },
  {
    id: 7,
    name: "João Pedro",
    age: 30,
    gender: "Male",
    birth: new Date("1994-09-10"),
    isEmployed: true,
  },
  {
    id: 8,
    name: "Larissa Lima",
    age: 27,
    gender: "Female",
    birth: new Date("1997-02-18"),
    isEmployed: true,
  },
  {
    id: 9,
    name: "Bruno Oliveira",
    age: 32,
    gender: "Male",
    birth: new Date("1992-05-08"),
    isEmployed: false,
  },
  {
    id: 10,
    name: "Camila Mendes",
    age: 24,
    gender: "Female",
    birth: new Date("2000-11-30"),
    isEmployed: true,
  },
  {
    id: 11,
    name: "Ricardo Martins",
    age: 40,
    gender: "Male",
    birth: new Date("1984-06-05"),
    isEmployed: false,
  },
  {
    id: 12,
    name: "Beatriz Rocha",
    age: 22,
    gender: "Female",
    birth: new Date("2002-08-25"),
    isEmployed: true,
  },
  {
    id: 13,
    name: "Eduardo Ferreira",
    age: 29,
    gender: "Male",
    birth: new Date("1995-04-14"),
    isEmployed: true,
  },
  {
    id: 14,
    name: "Mariana Costa",
    age: 26,
    gender: "Female",
    birth: new Date("1998-12-03"),
    isEmployed: false,
  },
];

export type TaskProps = {
  id: number;
  title: string;
};

export interface CardProps {
  id: number;
  product: string;
  price: number;
  isAvailabe: boolean;
}

export const cards: CardProps[] = [
  { id: 1, product: "Cheeseburger", price: 12.99, isAvailabe: true },
  { id: 2, product: "Veggie Burger", price: 10.49, isAvailabe: false },
  { id: 3, product: "Bacon Burger", price: 14.99, isAvailabe: true },
  { id: 4, product: "Chicken Burger", price: 11.99, isAvailabe: false },
  { id: 5, product: "Double Burger", price: 15.99, isAvailabe: true },
  { id: 6, product: "BBQ Burger", price: 13.49, isAvailabe: true },
  { id: 7, product: "Spicy Burger", price: 12.79, isAvailabe: false },
  { id: 8, product: "Mushroom Swiss Burger", price: 14.29, isAvailabe: true },
  { id: 9, product: "Fish Burger", price: 11.89, isAvailabe: false },
  { id: 10, product: "Classic Burger", price: 9.99, isAvailabe: true },
  { id: 11, product: "Blue Cheese Burger", price: 16.49, isAvailabe: true },
  { id: 12, product: "Hawaiian Burger", price: 13.99, isAvailabe: false },
  { id: 13, product: "Avocado Burger", price: 14.69, isAvailabe: true },
  { id: 14, product: "Mexican Burger", price: 15.29, isAvailabe: false },
  { id: 15, product: "Truffle Burger", price: 17.99, isAvailabe: true },
  { id: 16, product: "Onion Burger", price: 12.59, isAvailabe: true },
  { id: 17, product: "Chili Burger", price: 13.19, isAvailabe: false },
  { id: 18, product: "Garlic Butter Burger", price: 14.39, isAvailabe: true },
  { id: 19, product: "Greek Burger", price: 15.49, isAvailabe: false },
  { id: 20, product: "French Onion Burger", price: 16.79, isAvailabe: true },
  { id: 21, product: "Peanut Butter Burger", price: 12.99, isAvailabe: true },
  { id: 22, product: "Pesto Burger", price: 14.59, isAvailabe: false },
  { id: 23, product: "Portobello Burger", price: 13.79, isAvailabe: true },
  {
    id: 24,
    product: "Sun-Dried Tomato Burger",
    price: 15.89,
    isAvailabe: false,
  },
  { id: 25, product: "Italian Burger", price: 16.29, isAvailabe: true },
  { id: 26, product: "Cajun Burger", price: 14.99, isAvailabe: true },
  { id: 27, product: "Sliders", price: 9.49, isAvailabe: false },
  { id: 28, product: "Fried Egg Burger", price: 13.99, isAvailabe: true },
  { id: 29, product: "Sriracha Burger", price: 14.89, isAvailabe: false },
  { id: 30, product: "Buffalo Burger", price: 16.79, isAvailabe: true },
];
