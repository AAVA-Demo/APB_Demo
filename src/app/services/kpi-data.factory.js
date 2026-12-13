(function() {
  'use strict';
  angular.module('creditCardApp').factory('KPIDataFactory', ['$http', '$q', function($http, $q) {
    return {
      getKPIData: function(userId) {
        return $q.resolve({ monthlySpend: 3900, totalCreditLimit: 45000, availableCredit: 37500, outstandingAmount: 7500 });
      }
    };
  }]);
})();