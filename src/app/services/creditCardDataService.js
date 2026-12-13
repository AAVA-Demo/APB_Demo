(function() {
  'use strict';
  angular.module('creditCardApp').service('creditCardDataService', ['$http', '$q', function($http, $q) {
    var self = this;
    var mockKPIData = {
      userId: 'user123',
      monthlySpend: 4250.75,
      totalCreditLimit: 50000,
      availableCredit: 38500,
      outstandingAmount: 11500,
      lastUpdated: new Date()
    };
    self.getKPIs = function(userId) {
      var deferred = $q.defer();
      setTimeout(function() {
        mockKPIData.lastUpdated = new Date();
        mockKPIData.monthlySpend = 4000 + Math.random() * 1000;
        mockKPIData.outstandingAmount = 10000 + Math.random() * 3000;
        mockKPIData.availableCredit = mockKPIData.totalCreditLimit - mockKPIData.outstandingAmount;
        deferred.resolve(angular.copy(mockKPIData));
      }, 300);
      return deferred.promise;
    };
  }]);
  creditCardDataService.$inject = ['$http', '$q'];
})();