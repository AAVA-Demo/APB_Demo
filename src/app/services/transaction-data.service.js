angular.module('creditCardApp').service('TransactionDataService', ['$http', '$q', '$rootScope', function($http, $q, $rootScope) {
  const API_BASE = 'https://api.mockdata.io/transactions';

  this.getTransactions = (dateRange) => {
    const startDate = dateRange && dateRange.start ? dateRange.start : new Date(new Date().setMonth(new Date().getMonth() - 6)).toISOString().split('T')[0];
    const endDate = dateRange && dateRange.end ? dateRange.end : new Date().toISOString().split('T')[0];
    return $http({
      method: 'GET',
      url: `${API_BASE}?startDate=${startDate}&endDate=${endDate}`,
      headers: { 'Authorization': `Bearer ${$rootScope.authToken}` }
    }).then(response => {
      const mockTransactions = [
        { transactionId: 'T001', cardId: 'C001', amount: 1200, category: 'Food & Dining', merchantName: 'Pizza Hut', transactionDate: new Date('2024-01-15'), description: 'Dinner' },
        { transactionId: 'T002', cardId: 'C001', amount: 3500, category: 'Fuel', merchantName: 'Shell Petrol', transactionDate: new Date('2024-01-18'), description: 'Fuel' },
        { transactionId: 'T003', cardId: 'C002', amount: 8500, category: 'Shopping', merchantName: 'Amazon', transactionDate: new Date('2024-01-20'), description: 'Electronics' },
        { transactionId: 'T004', cardId: 'C001', amount: 15000, category: 'Travel', merchantName: 'MakeMyTrip', transactionDate: new Date('2024-02-05'), description: 'Flight Booking' },
        { transactionId: 'T005', cardId: 'C003', amount: 2500, category: 'Entertainment', merchantName: 'PVR Cinemas', transactionDate: new Date('2024-02-10'), description: 'Movie Tickets' },
        { transactionId: 'T006', cardId: 'C002', amount: 1800, category: 'Utilities', merchantName: 'Electricity Board', transactionDate: new Date('2024-02-15'), description: 'Bill Payment' },
        { transactionId: 'T007', cardId: 'C001', amount: 5000, category: 'Healthcare', merchantName: 'Apollo Pharmacy', transactionDate: new Date('2024-03-01'), description: 'Medicines' },
        { transactionId: 'T008', cardId: 'C003', amount: 12000, category: 'Education', merchantName: 'Coursera', transactionDate: new Date('2024-03-10'), description: 'Online Course' },
        { transactionId: 'T009', cardId: 'C001', amount: 800, category: 'Miscellaneous', merchantName: 'Stationery Shop', transactionDate: new Date('2024-03-15'), description: 'Office Supplies' },
        { transactionId: 'T010', cardId: 'C002', amount: 4500, category: 'Food & Dining', merchantName: 'Taj Restaurant', transactionDate: new Date('2024-03-20'), description: 'Anniversary Dinner' }
      ];
      return mockTransactions;
    }).catch(err => {
      toastr.error('Failed to load transaction data');
      return $q.reject(err);
    });
  };
}]);