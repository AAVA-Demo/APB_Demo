(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('kpiService', ['$q', 'cardDataService', 'transactionService', function($q, cardDataService, transactionService) {
      var self = this;
      
      self.getKPIs = function() {
        var deferred = $q.defer();
        var promises = {
          cards: cardDataService.fetchCards(),
          transactions: transactionService.fetchMonthlyTransactions()
        };
        
        $q.all(promises)
          .then(function(results) {
            var kpis = self.aggregateKPIs(results.cards, results.transactions);
            deferred.resolve(kpis);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        
        return deferred.promise;
      };
      
      self.aggregateKPIs = function(cards, transactions) {
        var kpis = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0,
          lastUpdated: new Date()
        };
        
        angular.forEach(cards, function(card) {
          kpis.totalCreditLimit += card.creditLimit || 0;
          kpis.availableCredit += card.availableCredit || 0;
          kpis.outstandingAmount += card.currentBalance || 0;
        });
        
        angular.forEach(transactions, function(txn) {
          kpis.monthlySpend += txn.amount || 0;
        });
        
        return kpis;
      };
    }]);
})();