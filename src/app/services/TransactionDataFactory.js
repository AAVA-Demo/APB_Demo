(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
      var mockTransactions = [
        { transactionId: 'T001', cardId: 'CC001', amount: 2500, category: 'Food & Dining', transactionDate: new Date('2024-01-15'), description: 'Restaurant' },
        { transactionId: 'T002', cardId: 'CC001', amount: 5000, category: 'Fuel', transactionDate: new Date('2024-01-20'), description: 'Gas Station' },
        { transactionId: 'T003', cardId: 'CC002', amount: 15000, category: 'Shopping', transactionDate: new Date('2024-01-22'), description: 'Electronics Store' },
        { transactionId: 'T004', cardId: 'CC002', amount: 8000, category: 'Travel', transactionDate: new Date('2024-01-25'), description: 'Flight Booking' },
        { transactionId: 'T005', cardId: 'CC003', amount: 3000, category: 'Entertainment', transactionDate: new Date('2024-02-05'), description: 'Movie Tickets' },
        { transactionId: 'T006', cardId: 'CC003', amount: 2000, category: 'Utilities', transactionDate: new Date('2024-02-10'), description: 'Electricity Bill' },
        { transactionId: 'T007', cardId: 'CC004', amount: 12000, category: 'Healthcare', transactionDate: new Date('2024-02-15'), description: 'Medical Checkup' },
        { transactionId: 'T008', cardId: 'CC004', amount: 25000, category: 'Education', transactionDate: new Date('2024-02-20'), description: 'Course Fee' },
        { transactionId: 'T009', cardId: 'CC001', amount: 1500, category: 'Miscellaneous', transactionDate: new Date('2024-03-01'), description: 'General Store' },
        { transactionId: 'T010', cardId: 'CC002', amount: 4500, category: 'Food & Dining', transactionDate: new Date('2024-03-05'), description: 'Cafe' },
        { transactionId: 'T011', cardId: 'CC003', amount: 6000, category: 'Fuel', transactionDate: new Date('2024-03-10'), description: 'Gas Station' },
        { transactionId: 'T012', cardId: 'CC004', amount: 18000, category: 'Shopping', transactionDate: new Date('2024-03-15'), description: 'Fashion Store' },
        { transactionId: 'T013', cardId: 'CC001', amount: 9000, category: 'Travel', transactionDate: new Date('2024-04-01'), description: 'Hotel Booking' },
        { transactionId: 'T014', cardId: 'CC002', amount: 3500, category: 'Entertainment', transactionDate: new Date('2024-04-05'), description: 'Concert Tickets' },
        { transactionId: 'T015', cardId: 'CC003', amount: 2500, category: 'Utilities', transactionDate: new Date('2024-04-10'), description: 'Water Bill' },
        { transactionId: 'T016', cardId: 'CC004', amount: 15000, category: 'Healthcare', transactionDate: new Date('2024-04-15'), description: 'Dental Treatment' },
        { transactionId: 'T017', cardId: 'CC001', amount: 20000, category: 'Education', transactionDate: new Date('2024-05-01'), description: 'Workshop Fee' },
        { transactionId: 'T018', cardId: 'CC002', amount: 1800, category: 'Miscellaneous', transactionDate: new Date('2024-05-05'), description: 'Stationery' },
        { transactionId: 'T019', cardId: 'CC003', amount: 5500, category: 'Food & Dining', transactionDate: new Date('2024-05-10'), description: 'Fine Dining' },
        { transactionId: 'T020', cardId: 'CC004', amount: 7000, category: 'Fuel', transactionDate: new Date('2024-05-15'), description: 'Gas Station' }
      ];
      var monthlyData = [
        { month: 'Jan 2024', totalSpend: 30500 },
        { month: 'Feb 2024', totalSpend: 42000 },
        { month: 'Mar 2024', totalSpend: 34000 },
        { month: 'Apr 2024', totalSpend: 30000 },
        { month: 'May 2024', totalSpend: 34300 },
        { month: 'Jun 2024', totalSpend: 28000 },
        { month: 'Jul 2024', totalSpend: 35000 },
        { month: 'Aug 2024', totalSpend: 40000 },
        { month: 'Sep 2024', totalSpend: 38000 },
        { month: 'Oct 2024', totalSpend: 42000 },
        { month: 'Nov 2024', totalSpend: 45000 },
        { month: 'Dec 2024', totalSpend: 48000 }
      ];
      return {
        fetchTransactions: function(months) {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(mockTransactions));
          }, 400);
          return deferred.promise;
        },
        fetchMonthlyTrend: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(monthlyData));
          }, 400);
          return deferred.promise;
        }
      };
    }]);
})();