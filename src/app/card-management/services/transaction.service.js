(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const self = this;
      self.getCardUsageStats = function(cardId) {
        return $http.get(API_CONFIG.baseUrl + '/cards/' + cardId + '/transactions/summary')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject('Failed to fetch usage stats: ' + (error.data ? error.data.message : 'Unknown error'));
          });
      };
      self.getCardTransactions = function(cardId, filters) {
        const params = angular.extend({}, filters);
        return $http.get(API_CONFIG.baseUrl + '/cards/' + cardId + '/transactions', { params: params })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject('Failed to fetch transactions: ' + (error.data ? error.data.message : 'Unknown error'));
          });
      };
    }]);
})();