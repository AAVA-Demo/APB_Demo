(function() {
  'use strict';
  angular.module('app.transactions')
    .factory('SearchFilterFactory', [function() {
      return {
        applyFilters: function(transactions, filters) {
          var filtered = transactions;
          if (filters.searchText) {
            var searchLower = filters.searchText.toLowerCase();
            filtered = filtered.filter(function(t) {
              return (t.merchant && t.merchant.toLowerCase().indexOf(searchLower) > -1) ||
                     (t.description && t.description.toLowerCase().indexOf(searchLower) > -1);
            });
          }
          if (filters.category) {
            filtered = filtered.filter(function(t) {
              return t.category === filters.category;
            });
          }
          if (filters.cardId) {
            filtered = filtered.filter(function(t) {
              return t.cardId === filters.cardId;
            });
          }
          return filtered;
        }
      };
    }]);
})();