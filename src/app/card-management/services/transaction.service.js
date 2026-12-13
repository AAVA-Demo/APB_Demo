(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('TransactionService', TransactionService);
  TransactionService.$inject = ['TransactionApiFactory', '$q'];
  function TransactionService(TransactionApiFactory, $q) {
    var vm = this;
    vm.getTransactionsByCard = function(cardId, page, pageSize) {
      var deferred = $q.defer();
      TransactionApiFactory.fetchTransactions(cardId, page, pageSize)
        .then(function(response) {
          deferred.resolve(response);
        })
        .catch(function(error) {
          deferred.reject(error);
        });
      return deferred.promise;
    };
  }
})();