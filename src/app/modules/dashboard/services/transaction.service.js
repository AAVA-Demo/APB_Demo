(function() {
  'use strict';
  angular.module('creditCard.dashboard').factory('TransactionService', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
    var service = {
      getMonthlySpend: getMonthlySpend
    };
    return service;
    function getMonthlySpend() {
      var mockData = { monthlySpend: 12700 };
      return $q.resolve(mockData.monthlySpend);
    }
  }]);
})();