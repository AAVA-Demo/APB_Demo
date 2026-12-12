(function() {
  'use strict';
  angular.module('cardsModule')
    .service('spendAnalysisService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var vm = this;
      vm.getCardSpendBreakdown = function(cardId) {
        return $http.get(API_CONFIG.baseUrl + '/api/cards/' + cardId + '/spend')
          .then(function(response) {
            return {
              totalSpend: response.data.total || 0,
              categories: response.data.categories || [],
              topMerchants: response.data.topMerchants || []
            };
          })
          .catch(function(error) {
            console.error('Error fetching spend breakdown:', error);
            return $q.reject(error);
          });
      };
    }]);
})();