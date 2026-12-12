(function() {
  'use strict';
  angular.module('dashboardModule').service('KPIService', ['$http', '$q', function($http, $q) {
    var mockKPIData = {
      monthlySpend: 45230.50,
      totalCreditLimit: 500000,
      availableCredit: 352450,
      outstandingAmount: 102320,
      lastUpdated: new Date()
    };
    this.getAggregatedKPIs = function() {
      var deferred = $q.defer();
      setTimeout(function() {
        deferred.resolve(angular.copy(mockKPIData));
      }, 300);
      return deferred.promise;
    };
  }]);
})();