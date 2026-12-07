function greet(name: string, day: number): string {
    return `Zdravo, ${name}, ovo je dan ${day} plana.`;
}

const tester = {
    name: "Haris",
    role: "Engineer",
    yearsOfExperience: 1,5
};

console.log(greet(tester.name, 1));
console.log(greet(`${tester.name} radi kao ${tester.role}`));