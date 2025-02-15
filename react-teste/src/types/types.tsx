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

export const uSer : UserProps[]= [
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
