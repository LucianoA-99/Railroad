"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcularDistanciaHaversine = void 0;
const toRad = (degrees) => {
    return degrees * (Math.PI / 180);
};
const calcularDistanciaHaversine = (lat1, lon1, lat2, lon2) => {
    const Radio = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.pow(Math.sin(dLat / 2), 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.pow(Math.sin(dLon / 2), 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Radio * c;
};
exports.calcularDistanciaHaversine = calcularDistanciaHaversine;
