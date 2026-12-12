(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionCategorizationService', ['$http', 'API_CONFIG', TransactionCategorizationService]);
  function TransactionCategorizationService($http, API_CONFIG) {
    var self = this;
    self.getCategorizedTransactions = function(filter) {
      var params = {};
      if (filter) {
        if (filter.startDate) params.startDate = filter.startDate.toISOString();
        if (filter.endDate) params.endDate = filter.endDate.toISOString();
        if (filter.cardId) params.cardId = filter.cardId;
      }
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.categorizedTransactions, { params: params }).then(function(response) {
        return response.data;
      }).catch(function(error) {
        console.error('Error fetching categorized transactions:', error);
        return [];
      });
    };
  }
})();