

HAVERSINE para calcular distancia
Aunque no sea la mas exacta, aplicar Haversine es suficiente para este modelo de simulacion
1. seteo delta latitud y longitud y paso a radianes, ademas del radio de la tierra
2. en vez de hacer Math.sin(dLat / 2) * Math.sin(dLat / 2) hago Math.pow(Math.sin(dLat / 2), 2) para acortar
3. calculo como dice la formula el coseno de las latitudes y el seno de la mitad de la longitud
4. Calculo el resto (1 - a) y aplico raiz cuadrada para volver a valores normales antes de sacar el angulo
5. uso Math.atan2 para obtener el angulo central a partir del seno y el coseno calculados
6. Multiplico ese angulo por el radio para que el resultado me dé finalmente en kilómetros

Para tramo ruta uso dos estaciones e implemento la distancia entre ambos, entonces siempre habrá una A y una B.
1. busco estaciones en la ruta
2. hago un bucle para recorrer
3. calculo distancia entre la actual y la anterior aplicando Haversine
4. guardo en la BD


En una arquitectura limpia, los controladores (controllers) solo reciben el pedido, y los servicios (services) son los que tienen el cerebro y la logica de negocio, mover un tren es pura logica de negocio
