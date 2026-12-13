(function() {
  'use strict';
  angular.module('creditCardApp').service('cardAnalyticsService', ['apiService', '$q', '$cacheFactory', function(apiService, $q, $cacheFactory) {
    const cache = $cacheFactory('cardCache');
    this.fetchAllCards = function(userId) {
      const cacheKey = 'allCards_' + (userId || 'default');
      const cached = cache.get(cacheKey);
      if (cached) {
        return $q.resolve(cached);
      }
      return apiService.get('/api/cards?userId=' + (userId || 'default')).then(response => {
        cache.put(cacheKey, response.data);
        return response.data;
      }).catch(error => {
        console.error('Error fetching all cards:', error);
        return $q.reject(error);
      });
    };
    this.getCardMetrics = function(cardId) {
      const cacheKey = 'cardMetrics_' + cardId;
      const cached = cache.get(cacheKey);
      if (cached) {
        return $q.resolve(cached);
      }
      return apiService.get('/api/cards/' + cardId + '/metrics').then(response => {
        cache.put(cacheKey, response.data);
        return response.data;
      }).catch(error => {
        console.error('Error fetching card metrics:', error);
        return $q.reject(error);
      });
    };
  }]);
})();