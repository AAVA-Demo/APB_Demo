(function() {
  'use strict';
  angular.module('analyticsModule').factory('TransactionFactory', ['$http', '$q', function($http, $q) {
    let transactionCache = null;
    return {
      getTransactions: (userId, dateRange) => {
        const cacheKey = userId + JSON.stringify(dateRange);
        if (transactionCache && transactionCache.key === cacheKey) return $q.resolve(transactionCache.data);
        return $http.get('/api/transactions', { params: { userId, startDate: dateRange.startDate, endDate: dateRange.endDate } })
          .then(res => {
            transactionCache = { key: cacheKey, data: res.data.slice(0, 10000) };
            return transactionCache.data;
          })
          .catch(err => $q.reject(err));
      },
      clearCache: () => { transactionCache = null; }
    };
  }]);
})();