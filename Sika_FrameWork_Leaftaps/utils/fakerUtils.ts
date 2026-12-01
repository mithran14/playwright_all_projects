import {faker} from "@faker-js/faker";


export class FakerData {

    static getFirstName():string{
        return faker.person.firstName();
    }

    static getLastName():string{
        return faker.person.lastName();
    }

    static getMobileNumber():string{
        return getPhoneNumber();
    }

    static getEmail():string{
        return faker.internet.email();
    }

    static getAddress():string{
        return faker.location.streetAddress();
    }

    static getAccountNumber():string{
        return faker.finance.accountNumber(11)
    }

    static companyName():string{
        return faker.company.name();
    }

    static getOrganizationName():string{
        return capitalizeFirstLetter(faker.company.buzzNoun());
    }

    static jobRole():string{
        return faker.person.jobTitle();
    }

    static getDescription():string{
        return faker.lorem.paragraph(1);
    }

    static getEmployeeCount():string{
        return `${faker.number.int({ min: 20, max: 500 })}`;
    }

    static getRandomTitle():string{
        return `${capitalizeFirstLetter(faker.hacker.noun())} ${capitalizeFirstLetter(faker.hacker.noun())}`;
    }

    static getCourseName():string{
        const adjective = faker.hacker.adjective();
        const noun = faker.hacker.noun();
        const verb = faker.hacker.verb();
        return `${capitalizeFirstLetter(adjective)} ${capitalizeFirstLetter(noun)} ${capitalizeFirstLetter(verb)}`;
    }

    static title():string{
       return faker.company.buzzPhrase()
    }

    static getUserNumber():string {
        const currentDate = new Date();
        const milliseconds = currentDate.getTime().toString();
        return milliseconds;
    }

    /**
     * Value for a "faker:<type>" entry of the "Generate test data" step.
     * Account and opportunity names are searched by name, so the unique* types add a number.
     */
    static generate(type: string):string{
        const generators: Record<string, () => string> = {
            firstName: FakerData.getFirstName,
            lastName: FakerData.getLastName,
            email: FakerData.getEmail,
            mobile: FakerData.getMobileNumber,
            address: FakerData.getAddress,
            jobRole: FakerData.jobRole,
            company: FakerData.getOrganizationName,
            description: FakerData.getDescription,
            employees: FakerData.getEmployeeCount,
            uniqueTitle: () => `${FakerData.getRandomTitle()} ${uniqueSuffix()}`,
            uniqueCourseName: () => `${FakerData.getCourseName()} ${uniqueSuffix()}`,
        };
        const generator = generators[type];
        if (!generator) {
            throw new Error(`Unknown faker type "${type}". Available types: ${Object.keys(generators).join(', ')}`);
        }
        return generator();
    }
}

function capitalizeFirstLetter(value:string) {
    return value.charAt(0).toUpperCase() + value.slice(1);
}

function getPhoneNumber(): string {
    const startDigit = Math.floor(Math.random() * 3) + 7;
    const restDigits = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10)).join('');
    return `${startDigit}${restDigits}`;
}

// Last 5 digits of the timestamp plus a random digit, so two values made in the same millisecond differ
function uniqueSuffix(): string {
    return `${Date.now().toString().slice(-5)}${Math.floor(Math.random() * 10)}`;
}
