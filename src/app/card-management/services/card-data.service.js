(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('CardDataService', ['$http', '$q', 'API_CONFIG', 'CreditCardDataService', function($http, $q, API_CONFIG, CreditCardDataService) {
      var self = this;
      self.getCardDetails = function(cardId) {
        return CreditCardDataService.getCardDetails(cardId).then(function(card) {
          card.spendingPattern = {
            cardId: cardId,
            monthlySpend: [
              {month: '2024-01', amount: card.currentMonthSpend * 0.8},
              {month: '2024-02', amount: card.currentMonthSpend * 0.9},
              {month: '2024-03', amount: card.currentMonthSpend}
            ],
            categoryBreakdown: {
              'Food & Dining': card.currentMonthSpend * 0.3,
              'Shopping': card.currentMonthSpend * 0.25,
              'Fuel': card.currentMonthSpend * 0.15,
              'Entertainment': card.currentMonthSpend * 0.1,
              'Others': card.currentMonthSpend * 0.2
            }
          };
          return card;
        });
      };
    }]);
})();