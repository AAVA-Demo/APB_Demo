(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('DashboardService', ['CreditCardDataService', 'KPICalculationService', 'AuthFactory', function(CreditCardDataService, KPICalculationService, AuthFactory) {
      this.loadKPIs = function() {
        var userId = AuthFactory.getUserId();
        if (!userId) {
          return Promise.reject('User not authenticated');
        }
        return CreditCardDataService.getAllCardsData(userId).then(function(data) {
          var cardsData = data.cards || [];
          var transactions = data.transactions || [];
          return KPICalculationService.calculateKPIs(cardsData, transactions);
        });
      };
    }]);
})();