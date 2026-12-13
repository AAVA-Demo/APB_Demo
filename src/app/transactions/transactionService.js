(function() {
  'use strict';
  angular.module('app.transactions')
  .service('transactionService', ['$http', '$q', 'authService', 'apiService', function($http, $q, authService, apiService) {
    const cache = {};
    const CACHE_DURATION = 300000;
    this.getTransactions = function(page, size, filters) {
      const userId = authService.getUserId();
      const params = {
        userId: userId,
        page: page || 1,
        size: size || 50
      };
      if (filters) {
        if (filters.cardIds && filters.cardIds.length > 0) params.cardIds = filters.cardIds.join(',');
        if (filters.dateFrom) params.dateFrom = filters.dateFrom;
        if (filters.dateTo) params.dateTo = filters.dateTo;
        if (filters.minAmount) params.minAmount = filters.minAmount;
        if (filters.maxAmount) params.maxAmount = filters.maxAmount;
        if (filters.category) params.category = filters.category;
        if (filters.searchText) params.searchText = filters.searchText;
      }
      return apiService.get('/api/transactions', params)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching transactions:', error);
          return { transactions: [], totalCount: 0, pageNumber: 1, pageSize: 50, hasMore: false };
        });
    };
    this.getTransactionDetail = function(transactionId) {
      return apiService.get('/api/transactions/' + transactionId)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching transaction detail:', error);
          return null;
        });
    };
  }]);
})();