(function() {
  'use strict';
  angular.module('creditCardApp').service('CardAnalysisService', CardAnalysisService);
  CardAnalysisService.$inject = ['DateUtilService'];
  function CardAnalysisService(DateUtilService) {
    var vm = this;
    vm.analyzeByCard = function(transactions) {
      var cardMap = {};
      transactions.forEach(function(t) {
        if (!cardMap[t.cardId]) {
          cardMap[t.cardId] = {
            cardId: t.cardId,
            cardName: t.cardName || 'Unknown Card',
            totalSpend: 0,
            transactionCount: 0,
            monthlyTrend: []
          };
        }
        cardMap[t.cardId].totalSpend += t.amount || 0;
        cardMap[t.cardId].transactionCount += 1;
      });
      Object.keys(cardMap).forEach(function(cardId) {
        var cardTransactions = transactions.filter(function(t) { return t.cardId === cardId; });
        cardMap[cardId].monthlyTrend = DateUtilService.calculateMonthlyTrend(cardTransactions);
      });
      return Object.values(cardMap);
    };
  }
})();