(function() {
  'use strict';
  angular.module('creditCard.cardManagement').service('CardManagementService', ['$q', 'CardRepositoryFactory', 'TransactionFactory', 'CardSpendAnalysisService', function($q, CardRepositoryFactory, TransactionFactory, CardSpendAnalysisService) {
    var self = this;
    self.loadAllCards = function(userId) {
      return CardRepositoryFactory.fetchCards(userId);
    };
    self.getCardSpendAnalysis = function(cardId) {
      var deferred = $q.defer();
      TransactionFactory.fetchCardTransactions(cardId)
        .then(function(transactions) {
          var summary = CardSpendAnalysisService.analyzeCardSpend(transactions);
          deferred.resolve(summary);
        })
        .catch(function(error) {
          deferred.reject(error);
        });
      return deferred.promise;
    };
  }]);
})();