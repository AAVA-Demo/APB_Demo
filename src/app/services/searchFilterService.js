(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('searchFilterService', [function() {
      var self = this;
      self.filterTransactions = function(transactions, criteria) {
        if (!criteria) return transactions;
        return transactions.filter(function(txn) {
          var matchDate = true;
          var matchAmount = true;
          var matchCard = true;
          var matchCategory = true;
          var matchSearch = true;
          if (criteria.startDate) {
            matchDate = matchDate && new Date(txn.date) >= new Date(criteria.startDate);
          }
          if (criteria.endDate) {
            matchDate = matchDate && new Date(txn.date) <= new Date(criteria.endDate);
          }
          if (criteria.minAmount !== undefined && criteria.minAmount !== null) {
            matchAmount = matchAmount && txn.amount >= criteria.minAmount;
          }
          if (criteria.maxAmount !== undefined && criteria.maxAmount !== null) {
            matchAmount = matchAmount && txn.amount <= criteria.maxAmount;
          }
          if (criteria.cardIds && criteria.cardIds.length > 0) {
            matchCard = criteria.cardIds.indexOf(txn.cardId) !== -1;
          }
          if (criteria.categories && criteria.categories.length > 0) {
            matchCategory = criteria.categories.indexOf(txn.category) !== -1;
          }
          if (criteria.searchText) {
            var search = criteria.searchText.toLowerCase();
            matchSearch = (txn.merchant && txn.merchant.toLowerCase().indexOf(search) !== -1) ||
                         (txn.description && txn.description.toLowerCase().indexOf(search) !== -1) ||
                         (txn.category && txn.category.toLowerCase().indexOf(search) !== -1);
          }
          return matchDate && matchAmount && matchCard && matchCategory && matchSearch;
        });
      };
    }]);
})();