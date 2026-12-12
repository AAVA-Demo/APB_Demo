(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AnalyticsService', ['$http', '$q', AnalyticsService]);
  function AnalyticsService($http, $q) {
    var cache = null;
    var cacheTime = null;
    var CACHE_DURATION = 300000;
    return {
      getSpendingAnalytics: getSpendingAnalytics
    };
    function getSpendingAnalytics(dateRange, cardId) {
      var now = new Date().getTime();
      if (cache && cacheTime && (now - cacheTime < CACHE_DURATION)) {
        return $q.resolve(cache);
      }
      var params = {};
      if (dateRange && dateRange.from) params.from = dateRange.from;
      if (dateRange && dateRange.to) params.to = dateRange.to;
      if (cardId) params.cardId = cardId;
      return $http.get('/api/analytics/spending', { params: params }).then(function(response) {
        cache = response.data;
        cacheTime = now;
        return cache;
      }).catch(function(error) {
        return $q.reject(error);
      });
    }
  }
})();