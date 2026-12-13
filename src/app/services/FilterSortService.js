(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('FilterSortService', [function() {
      this.applyFilters = function(transactions, criteria) {
        var filtered = transactions.slice();
        if (criteria.startDate) {
          filtered = filtered.filter(function(t) { return new Date(t.date) >= new Date(criteria.startDate); });
        }
        if (criteria.endDate) {
          filtered = filtered.filter(function(t) { return new Date(t.date) <= new Date(criteria.endDate); });
        }
        if (criteria.categories && criteria.categories.length > 0) {
          filtered = filtered.filter(function(t) { return criteria.categories.indexOf(t.category) !== -1; });
        }
        if (criteria.minAmount !== undefined && criteria.minAmount !== null) {
          filtered = filtered.filter(function(t) { return t.amount >= criteria.minAmount; });
        }
        if (criteria.maxAmount !== undefined && criteria.maxAmount !== null) {
          filtered = filtered.filter(function(t) { return t.amount <= criteria.maxAmount; });
        }
        if (criteria.sortBy) {
          filtered.sort(function(a, b) {
            var aVal = a[criteria.sortBy];
            var bVal = b[criteria.sortBy];
            if (criteria.sortBy === 'date') {
              aVal = new Date(aVal);
              bVal = new Date(bVal);
            }
            if (criteria.sortOrder === 'desc') {
              return bVal > aVal ? 1 : -1;
            }
            return aVal > bVal ? 1 : -1;
          });
        }
        return filtered;
      };
    }]);
})();