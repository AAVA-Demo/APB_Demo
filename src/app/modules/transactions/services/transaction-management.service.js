(function() {
  'use strict';
  angular.module('app.transactions')
    .service('TransactionManagementService', ['TransactionDataService', 'CreditCardService', 'AuthService', '$q', function(TransactionDataService, CreditCardService, AuthService, $q) {
      var self = this;
      self.getTransactions = function(userId, searchCriteria, paginationParams) {
        var deferred = $q.defer();
        AuthService.validateSession().then(function() {
          return TransactionDataService.fetchTransactions(userId, searchCriteria, paginationParams);
        }).then(function(result) {
          var cardIds = _.uniq(_.map(result.transactions, 'cardId'));
          return CreditCardService.getCardMetadata(cardIds).then(function(cardMetadata) {
            var enrichedTransactions = _.map(result.transactions, function(txn) {
              var card = _.find(cardMetadata, { cardId: txn.cardId });
              txn.cardName = card ? card.cardName : 'Unknown';
              return txn;
            });
            deferred.resolve({
              transactions: enrichedTransactions,
              pagination: result.pagination
            });
          });
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();