(function() {
  'use strict';
  angular.module('creditCardApp').service('DashboardApiService', ['$http', '$q', 'AuthFactory', function($http, $q, AuthFactory) {
    var self = this;
    self.fetchKPIs = function() {
      var deferred = $q.defer();
      var mockData = {
        monthlySpend: 12450.75,
        totalCreditLimit: 150000,
        availableCredit: 98500,
        outstandingAmount: 51499.25,
        lastUpdated: new Date()
      };
      setTimeout(function() {
        deferred.resolve(mockData);
      }, 300);
      return deferred.promise;
    };
  }]);
})();