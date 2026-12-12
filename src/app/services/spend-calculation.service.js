(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SpendCalculationService', SpendCalculationService);
  SpendCalculationService.$inject = ['ApiService'];
  function SpendCalculationService(ApiService) {
    this.calculateCardWiseSpend = function(cards) {
      return ApiService.get('/transactions/card-wise')
        .then(function(spendData) {
          return cards.map(function(card) {
            var cardSpend = spendData.find(function(s) { return s.cardId === card.cardId; });
            card.monthlySpend = cardSpend ? cardSpend.monthlySpend : 0;
            card.utilizationRate = card.creditLimit > 0 ? (card.outstandingBalance / card.creditLimit * 100).toFixed(2) : 0;
            return card;
          });
        });
    };
  }
})();