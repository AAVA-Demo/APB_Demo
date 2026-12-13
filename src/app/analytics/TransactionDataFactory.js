(function() {
  'use strict';
  angular.module('spendingAnalytics').factory('TransactionDataFactory', ['$resource', 'API_ENDPOINT', function($resource, API_ENDPOINT) {
    const TransactionResource = $resource(API_ENDPOINT + '/transactions', {}, {
      query: { method: 'GET', isArray: true }
    });
    return {
      fetchTransactions: function(startDate, endDate) {
        const start = startDate.toISOString().split('T')[0];
        const end = endDate.toISOString().split('T')[0];
        return TransactionResource.query({ start: start, end: end }).$promise;
      }
    };
  }]);
})();