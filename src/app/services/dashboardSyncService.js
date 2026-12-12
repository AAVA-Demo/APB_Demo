(function() {
    'use strict';
    angular.module('creditCardApp').service('DashboardSyncService', ['$http', '$rootScope', 'TransactionService', function($http, $rootScope, TransactionService) {
        const self = this;
        self.syncTransactionMetrics = function() {
            TransactionService.getTransactions().then(function(transactions) {
                const currentMonth = new Date().getMonth();
                const currentYear = new Date().getFullYear();
                const monthlyTransactions = transactions.filter(function(t) {
                    const tDate = new Date(t.date);
                    return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
                });
                const monthlySpend = monthlyTransactions.reduce((sum, t) => sum + t.amount, 0);
                const outstanding = transactions.filter(t => t.status === 'Posted').reduce((sum, t) => sum + t.amount, 0);
                $rootScope.$broadcast('transactionMetricsUpdated', {monthlySpend: monthlySpend, outstanding: outstanding});
            });
        };
    }]);
})();