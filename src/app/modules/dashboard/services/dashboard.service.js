(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('DashboardService', ['$q', 'CreditCardDataService', 'KPICalculationFactory', 'AuthService', function($q, CreditCardDataService, KPICalculationFactory, AuthService) {
      this.loadKPIs = function(userId) {
        const deferred = $q.defer();
        const token = AuthService.getAuthToken();
        CreditCardDataService.fetchAllCards(userId, token)
          .then(function(cards) {
            const kpiData = KPICalculationFactory.calculateKPIs(cards);
            deferred.resolve(kpiData);
          })
          .catch(function(err) {
            deferred.reject(err);
          });
        return deferred.promise;
      };
    }]);
})();