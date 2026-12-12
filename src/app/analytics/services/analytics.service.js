(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('analyticsService', ['transactionDataFactory', '$q', function(transactionDataFactory, $q) {
      var self = this;
      var cachedTransactions = null;
      self.getTransactions = function(startDate, endDate) {
        var deferred = $q.defer();
        var params = {};
        if (startDate) params.startDate = startDate;
        if (endDate) params.endDate = endDate;
        transactionDataFactory.query(params).$promise.then(function(transactions) {
          cachedTransactions = transactions;
          deferred.resolve(transactions);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      self.getMonthlyTrends = function() {
        var deferred = $q.defer();
        self.getTransactions().then(function(transactions) {
          var trends = self.calculateMonthlyTrends(transactions);
          deferred.resolve(trends);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      self.getCategoryBreakdown = function() {
        var deferred = $q.defer();
        self.getTransactions().then(function(transactions) {
          var breakdown = self.calculateCategoryBreakdown(transactions);
          deferred.resolve(breakdown);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      self.calculateMonthlyTrends = function(transactions) {
        var monthMap = {};
        angular.forEach(transactions, function(txn) {
          var date = new Date(txn.transactionDate);
          var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {month: monthKey, totalSpend: 0, transactionCount: 0};
          }
          monthMap[monthKey].totalSpend += txn.amount;
          monthMap[monthKey].transactionCount++;
        });
        var trends = [];
        for (var key in monthMap) {
          trends.push(monthMap[key]);
        }
        trends.sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
        return trends;
      };
      self.calculateCategoryBreakdown = function(transactions) {
        var categoryMap = {};
        var total = 0;
        angular.forEach(transactions, function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = {category: txn.category, totalAmount: 0, transactionCount: 0};
          }
          categoryMap[txn.category].totalAmount += txn.amount;
          categoryMap[txn.category].transactionCount++;
          total += txn.amount;
        });
        var breakdown = [];
        for (var key in categoryMap) {
          var item = categoryMap[key];
          item.percentage = total > 0 ? (item.totalAmount / total * 100) : 0;
          breakdown.push(item);
        }
        breakdown.sort(function(a, b) {
          return b.totalAmount - a.totalAmount;
        });
        return breakdown;
      };
    }]);
})();