"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogMethod = LogMethod;
function LogMethod(target, propertyName, descriptor) {
    console.log("Method Decorator Applied: " + propertyName);
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log("Method Executed: " + propertyName);
        return originalMethod.apply(this, args);
    };
}
