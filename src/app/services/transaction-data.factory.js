(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', TransactionDataFactory);
  TransactionDataFactory.$inject = ['$http', '$q'];
  function TransactionDataFactory($http, $q) {
    var mockTransactions = [
      {id: 'T001', cardId: 'C001', amount: 1200, category: 'Food & Dining', date: new Date('2024-01-05'), description: 'Restaurant', merchantName: 'The Grill House'},
      {id: 'T002', cardId: 'C001', amount: 3500, category: 'Shopping', date: new Date('2024-01-07'), description: 'Electronics', merchantName: 'Tech Store'},
      {id: 'T003', cardId: 'C002', amount: 800, category: 'Fuel', date: new Date('2024-01-09'), description: 'Gas Station', merchantName: 'Shell'},
      {id: 'T004', cardId: 'C002', amount: 2500, category: 'Travel', date: new Date('2024-01-11'), description: 'Flight Booking', merchantName: 'Airlines'},
      {id: 'T005', cardId: 'C003', amount: 500, category: 'Entertainment', date: new Date('2024-01-13'), description: 'Movie Tickets', merchantName: 'Cinema'},
      {id: 'T006', cardId: 'C001', amount: 1500, category: 'Utilities', date: new Date('2024-01-15'), description: 'Electric Bill', merchantName: 'Power Co'},
      {id: 'T007', cardId: 'C002', amount: 2200, category: 'Healthcare', date: new Date('2024-01-17'), description: 'Medical', merchantName: 'Hospital'},
      {id: 'T008', cardId: 'C003', amount: 3000, category: 'Education', date: new Date('2024-01-19'), description: 'Course Fee', merchantName: 'University'},
      {id: 'T009', cardId: 'C001', amount: 450, category: 'Miscellaneous', date: new Date('2024-01-21'), description: 'Other', merchantName: 'Store'},
      {id: 'T010', cardId: 'C002', amount: 1800, category: 'Food & Dining', date: new Date('2023-12-05'), description: 'Restaurant', merchantName: 'Bistro'},
      {id: 'T011', cardId: 'C001', amount: 2800, category: 'Shopping', date: new Date('2023-12-10'), description: 'Clothing', merchantName: 'Fashion Store'},
      {id: 'T012', cardId: 'C003', amount: 900, category: 'Fuel', date: new Date('2023-12-15'), description: 'Gas', merchantName: 'BP'},
      {id: 'T013', cardId: 'C002', amount: 3500, category: 'Travel', date: new Date('2023-11-20'), description: 'Hotel', merchantName: 'Resort'},
      {id: 'T014', cardId: 'C001', amount: 650, category: 'Entertainment', date: new Date('2023-11-25'), description: 'Concert', merchantName: 'Arena'},
      {id: 'T015', cardId: 'C003', amount: 1200, category: 'Utilities', date: new Date('2023-11-28'), description: 'Water Bill', merchantName: 'Water Co'}
    ];
    return {
      getMonthlyTransactions: getMonthlyTransactions,
      fetchTransactions: fetchTransactions
    };
    function getMonthlyTransactions(userId, month) {
      var currentMonth = new Date().getMonth();
      var currentYear = new Date().getFullYear();
      var filtered = mockTransactions.filter(function(t) {
        var txnDate = new Date(t.date);
        return txnDate.getMonth() === currentMonth && txnDate.getFullYear() === currentYear;
      });
      return $q.resolve(filtered);
    }
    function fetchTransactions(userId, dateRange) {
      return $q.resolve(angular.copy(mockTransactions));
    }
  }
})();