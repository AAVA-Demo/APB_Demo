(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionCategorizationService', TransactionCategorizationService);
  TransactionCategorizationService.$inject = [];
  function TransactionCategorizationService() {
    var CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    var service = {
      categorizeAndAggregate: categorizeAndAggregate,
      getCategories: getCategories
    };
    return service;
    function getCategories() {
      return CATEGORIES;
    }
    function categorizeAndAggregate(transactions) {
      var categoryMap = {};
      var totalAmount = 0;
      angular.forEach(CATEGORIES, function(cat) {
        categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentageOfTotal: 0 };
      });
      angular.forEach(transactions, function(txn) {
        var cat = txn.category || 'Miscellaneous';
        if (!categoryMap[cat]) cat = 'Miscellaneous';
        categoryMap[cat].totalAmount += txn.amount || 0;
        categoryMap[cat].transactionCount++;
        totalAmount += txn.amount || 0;
      });
      var result = [];
      angular.forEach(categoryMap, function(val) {
        val.percentageOfTotal = totalAmount > 0 ? (val.totalAmount / totalAmount * 100).toFixed(2) : 0;
        result.push(val);
      });
      return result;
    }
  }
})();