angular.module('creditCardApp')
  .service('SpendingAnalyticsService', ['$http', '$q', 'API_CONFIG', 'CategoryMapperFactory', function($http, $q, API_CONFIG, CategoryMapperFactory) {
    this.getCategorySpending = function() {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.analytics)
        .then(response => CategoryMapperFactory.mapToCategories(response.data))
        .catch(error => {
          console.error('Error fetching analytics:', error);
          return $q.reject(error);
        });
    };
    this.getMockCategorySpending = function() {
      const mockData = [
        {categoryName: 'Food & Dining', totalAmount: 5200, transactionCount: 12, percentage: 20},
        {categoryName: 'Fuel', totalAmount: 4500, transactionCount: 8, percentage: 17},
        {categoryName: 'Shopping', totalAmount: 8000, transactionCount: 15, percentage: 31},
        {categoryName: 'Travel', totalAmount: 3000, transactionCount: 3, percentage: 12},
        {categoryName: 'Entertainment', totalAmount: 1500, transactionCount: 5, percentage: 6},
        {categoryName: 'Utilities', totalAmount: 2000, transactionCount: 4, percentage: 8},
        {categoryName: 'Healthcare', totalAmount: 800, transactionCount: 2, percentage: 3},
        {categoryName: 'Education', totalAmount: 500, transactionCount: 1, percentage: 2},
        {categoryName: 'Miscellaneous', totalAmount: 500, transactionCount: 2, percentage: 2}
      ];
      return $q.resolve(mockData);
    };
    this.getMockMonthlyTrends = function() {
      return $q.resolve([
        {month: 'Jan', totalSpend: 26000, year: 2024},
        {month: 'Feb', totalSpend: 22000, year: 2024},
        {month: 'Mar', totalSpend: 28000, year: 2024},
        {month: 'Apr', totalSpend: 24000, year: 2024},
        {month: 'May', totalSpend: 30000, year: 2024},
        {month: 'Jun', totalSpend: 27000, year: 2024}
      ]);
    };
    this.getMockCardWiseSpend = function() {
      return $q.resolve([
        {cardId: 'C001', cardName: 'Visa **** 1234', totalSpend: 8500},
        {cardId: 'C002', cardName: 'Mastercard **** 5678', totalSpend: 5200},
        {cardId: 'C003', cardName: 'Amex **** 9012', totalSpend: 12300}
      ]);
    };
  }]);