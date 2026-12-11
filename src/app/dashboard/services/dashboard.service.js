(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('DashboardService', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
      const self = this;
      let cache = null;
      let cacheTime = null;
      const CACHE_DURATION = 300000;
      self.fetchKPIs = function() {
        const now = Date.now();
        if (cache && cacheTime && (now - cacheTime < CACHE_DURATION)) {
          return $q.resolve(cache);
        }
        const token = AuthService.getAuthToken();
        const config = {
          headers: {
            'Authorization': 'Bearer ' + token
          },
          timeout: API_CONFIG.timeout
        };
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.dashboard, config)
          .then(function(response) {
            cache = response.data;
            cacheTime = now;
            return cache;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.clearCache = function() {
        cache = null;
        cacheTime = null;
      };
    }]);
})();