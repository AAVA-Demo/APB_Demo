(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', CategorizationService);
  CategorizationService.$inject = ['$http', '$q', 'API_CONFIG', 'AuthService'];
  function CategorizationService($http, $q, API_CONFIG, AuthService) {
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    this.getCategoryBreakdown = function(transactions) {
      var deferred = $q.defer();
      var breakdown = [];
      var totals = {};
      var counts = {};
      categories.forEach(function(cat) {
        totals[cat] = 0;
        counts[cat] = 0;
      });
      transactions.forEach(function(t) {
        if (totals.hasOwnProperty(t.category)) {
          totals[t.category] += t.amount;
          counts[t.category]++;
        }
      });
      var totalAmount = Object.values(totals).reduce(function(sum, val) { return sum + val; }, 0);
      categories.forEach(function(cat) {
        breakdown.push({
          category: cat,
          amount: totals[cat],
          percentage: totalAmount > 0 ? (totals[cat] / totalAmount * 100).toFixed(2) : 0,
          transactionCount: counts[cat]
        });
      });
      setTimeout(function() {
        deferred.resolve(breakdown);
      }, 200);
      return deferred.promise;
    };
  }
})();