(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('cardFilterService', [function() {
      var self = this;
      
      self.filterCards = function(cards, filterOptions) {
        return cards.filter(function(card) {
          var matchType = !filterOptions.cardType || card.cardType === filterOptions.cardType;
          var matchBank = !filterOptions.bankName || card.bankName === filterOptions.bankName;
          var matchStatus = !filterOptions.status || card.status === filterOptions.status;
          return matchType && matchBank && matchStatus;
        });
      };
      
      self.sortCards = function(cards, sortBy, sortOrder) {
        var sorted = cards.slice();
        sorted.sort(function(a, b) {
          var aVal = a[sortBy];
          var bVal = b[sortBy];
          if (sortOrder === 'asc') {
            return aVal > bVal ? 1 : -1;
          } else {
            return aVal < bVal ? 1 : -1;
          }
        });
        return sorted;
      };
    }]);
})();