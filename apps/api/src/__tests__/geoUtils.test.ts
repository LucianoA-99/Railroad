import { calcularDistancia } from '../../../../packages/database/src/geoUtils';

describe('geoUtils', () => {
  describe('Distance (calcularDistancia)', () => {
    it('should calculate distance between two known points', () => {
      const lat1 = 40.7128;
      const lon1 = -74.0060;
      const lat2 = 34.0522;
      const lon2 = -118.2437;
      
      const distancia = calcularDistancia(lat1, lon1, lat2, lon2);
      
      expect(distancia).toBeGreaterThan(0);
      expect(distancia).toBeCloseTo(3935.76, 0);
    });

    it('should return 0 for the same location', () => {
      const lat = 40.7128;
      const lon = -74.0060;
      
      const distancia = calcularDistancia(lat, lon, lat, lon);
      
      expect(distancia).toBe(0);
    });

    it('should calculate short distances correctly', () => {
      const lat1 = -34.6037;
      const lon1 = -58.3816;
      const lat2 = -34.6084;
      const lon2 = -58.3712;
      
      const distancia = calcularDistancia(lat1, lon1, lat2, lon2);
      
      expect(distancia).toBeGreaterThan(0);
      expect(distancia).toBeLessThan(10);
    });

    it('should handle coordenadas negativas (hemisferio sur)', () => {
      const lat1 = -34.9011;
      const lon1 = -56.1645;
      const lat2 = -34.6522;
      const lon2 = -58.3816;
      
      const distancia = calcularDistancia(lat1, lon1, lat2, lon2);
      
      expect(distancia).toBeGreaterThan(0);
    });
  });
});
