(function() {
  'use strict';
  angular.module('creditCardApp').service('kpiService', ['$http', '$q', function($http, $q) {
    var mockData = {
      monthlySpend: 4850.75,
      totalCreditLimit: 50000,
      availableCredit: 35149.25,
      outstandingAmount: 14850.75,
      lastUpdated: new Date()
    };
    this.getKPIs = function() {
      var deferred = $q.defer();
      setTimeout(function() {
        mockData.lastUpdated = new Date();
        mockData.monthlySpend = mockData.monthlySpend + (Math.random() * 100 - 50);
        mockData.outstandingAmount = mockData.monthlySpend + 10000;
        mockData.availableCredit = mockData.totalCreditLimit - mockData.outstandingAmount;
        deferred.resolve(angular.copy(mockData));
      }, 300);
      return deferred.promise;
    };
  }]);
})();