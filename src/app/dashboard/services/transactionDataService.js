(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('transactionDataService', ['$http', '$q', 'dataRepositoryService', function($http, $q, dataRepositoryService) {
      this.getCurrentMonthTransactions = function() {
        const now = new Date();
        const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        return dataRepositoryService.fetchTransactions(startDate, endDate);
      };
    }]);
})();