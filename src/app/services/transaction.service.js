angular.module('creditCardApp').factory('transactionService', ['$http', '$q', function($http, $q) {
  var mockTransactions = [
    {txnId:'t1',cardId:'c1',amount:150.50,category:'Food & Dining',date:new Date('2024-01-15'),merchant:'Restaurant A'},
    {txnId:'t2',cardId:'c1',amount:60.00,category:'Fuel',date:new Date('2024-01-18'),merchant:'Gas Station'},
    {txnId:'t3',cardId:'c2',amount:299.99,category:'Shopping',date:new Date('2024-01-20'),merchant:'Store B'},
    {txnId:'t4',cardId:'c2',amount:450.00,category:'Travel',date:new Date('2024-02-05'),merchant:'Airline'},
    {txnId:'t5',cardId:'c3',amount:89.99,category:'Entertainment',date:new Date('2024-02-10'),merchant:'Cinema'},
    {txnId:'t6',cardId:'c1',amount:120.00,category:'Utilities',date:new Date('2024-02-15'),merchant:'Electric Co'},
    {txnId:'t7',cardId:'c2',amount:200.00,category:'Healthcare',date:new Date('2024-03-01'),merchant:'Clinic'},
    {txnId:'t8',cardId:'c3',amount:500.00,category:'Education',date:new Date('2024-03-10'),merchant:'University'},
    {txnId:'t9',cardId:'c1',amount:75.25,category:'Miscellaneous',date:new Date('2024-03-15'),merchant:'Various'}
  ];
  var service = {
    getMonthlyTransactions: function(userId) {
      var deferred = $q.defer();
      $http.get('/api/transactions/monthly?userId=' + userId).then(function(response) {
        deferred.resolve(response.data);
      }, function(error) {
        var currentMonth = new Date().getMonth();
        var monthlyTotal = mockTransactions.filter(function(txn) {
          return txn.date.getMonth() === currentMonth;
        }).reduce(function(sum, txn) { return sum + txn.amount; }, 0);
        deferred.resolve({monthlySpend: monthlyTotal});
      });
      return deferred.promise;
    },
    getTransactionHistory: function(userId, months) {
      var deferred = $q.defer();
      $http.get('/api/transactions/history?userId=' + userId + '&months=' + months).then(function(response) {
        deferred.resolve(response.data);
      }, function(error) {
        var history = [];
        for (var i = 0; i < 12; i++) {
          var month = new Date();
          month.setMonth(month.getMonth() - i);
          var monthName = month.toLocaleString('default', {month: 'short', year: 'numeric'});
          var monthTotal = Math.random() * 2000 + 500;
          history.push({month: monthName, totalSpend: parseFloat(monthTotal.toFixed(2)), transactionCount: Math.floor(Math.random() * 20) + 5});
        }
        deferred.resolve({transactions: mockTransactions, monthlyTrends: history.reverse()});
      });
      return deferred.promise;
    },
    getCardTransactions: function(cardId) {
      var deferred = $q.defer();
      var cardTxns = mockTransactions.filter(function(txn) { return txn.cardId === cardId; });
      deferred.resolve(cardTxns);
      return deferred.promise;
    }
  };
  return service;
}]);