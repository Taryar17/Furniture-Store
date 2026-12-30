"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.users = void 0;
const prisma_1 = require("../lib/prisma");
const bcrypt = __importStar(require("bcrypt"));
const faker_1 = require("@faker-js/faker");
function createRandomUser() {
    return {
        phone: faker_1.faker.phone.number({ style: "international" }),
        password: "",
        randToken: faker_1.faker.internet.jwt(),
    };
}
exports.users = faker_1.faker.helpers.multiple(createRandomUser, {
    count: 5,
});
async function main() {
    console.log("Seeding database with users...");
    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash("12345678", salt);
    for (const user of exports.users) {
        user.password = password;
        await prisma_1.prisma.user.create({ data: user });
    }
    console.log("Seeding completed.");
}
main()
    .then(async () => {
    console.log("Seeding finished successfully.");
    await prisma_1.prisma.$disconnect();
})
    .catch(async (e) => {
    console.error(e);
    await prisma_1.prisma.$disconnect();
    process.exit(1);
});
//# sourceMappingURL=seed.js.map