(function() {
    'use strict';
    angular.module('creditCardApp').service('DashboardIntegrationService', ['$http', '$rootScope', 'TransactionService', function($http, $rootScope, TransactionService) {
        const self = this;
        self.syncMonthlySpendMetrics = function() {
            TransactionService.getTransactions().then(function(transactions) {
                const currentMonth = new Date().getMonth();
                const currentYear = new Date().getFullYear();
                const monthlyTransactions = transactions.filter(function(t) {
                    const tDate = new Date(t.date);
                    return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
                });
                const monthlySpend = monthlyTransactions.reduce((sum, t) => sum + t.amount, 0);
                $rootScope.$broadcast('dashboardKPISync', {monthlySpend: monthlySpend});
            });
        };
    }]);
})();