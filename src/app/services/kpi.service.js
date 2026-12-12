angular.module('creditCardApp').service('KPIService', ['CardDataService', 'TransactionService', '$q', function(CardDataService, TransactionService, $q) {
  this.getKPIs = function() {
    return $q.all({
      cards: CardDataService.getAllCards(),
      transactions: TransactionService.getCurrentMonthTransactions()
    }).then(function(results) {
      var cards = results.cards;
      var transactions = results.transactions;
      var totalCreditLimit = 0;
      var availableCredit = 0;
      var outstandingAmount = 0;
      var monthlySpend = 0;
      cards.forEach(function(card) {
        totalCreditLimit += card.creditLimit || 0;
        availableCredit += card.availableCredit || 0;
        outstandingAmount += card.outstandingAmount || 0;
      });
      transactions.forEach(function(txn) {
        if (txn.type === 'debit') {
          monthlySpend += txn.amount || 0;
        }
      });
      return {
        monthlySpend: monthlySpend,
        totalCreditLimit: totalCreditLimit,
        availableCredit: availableCredit,
        outstandingAmount: outstandingAmount,
        lastUpdated: new Date()
      };
    });
  };
}]);