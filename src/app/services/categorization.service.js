(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      this.getCategorizedData = function(filters) {
        let url = API_ENDPOINTS.categorizedTransactions;
        if (filters) {
          const params = [];
          if (filters.from) params.push('from=' + filters.from);
          if (filters.to) params.push('to=' + filters.to);
          if (filters.cardId) params.push('cardId=' + filters.cardId);
          if (params.length > 0) url += '?' + params.join('&');
        }
        return $http.get(url)
          .then(function(response) {
            return response.data.categories || [];
          })
          .catch(function() {
            return $q.resolve([]);
          });
      };
    }]);
})();