(function() {
    'use strict';
    angular.module('creditCardApp').controller('TransactionController', ['$scope', '$routeParams', '$location', 'TransactionService', 'DashboardSyncService', 'KPIService', function($scope, $routeParams, $location, TransactionService, DashboardSyncService, KPIService) {
        const vm = this;
        vm.transactions = [];
        vm.selectedTransaction = null;
        vm.filter = {cardId: null, startDate: null, endDate: null, minAmount: null, maxAmount: null};
        vm.cards = [];
        vm.loading = true;
        vm.init = function() {
            if ($routeParams.transactionId) {
                vm.loadTransactionDetail($routeParams.transactionId);
            } else {
                vm.loadTransactions();
            }
            KPIService.getDashboardKPIs().then(function(kpis) {
                vm.cards = kpis.cards;
            });
        };
        vm.loadTransactions = function() {
            vm.loading = true;
            TransactionService.getTransactions(vm.filter).then(function(transactions) {
                vm.transactions = transactions;
                $scope.transactions = transactions;
                vm.loading = false;
                DashboardSyncService.syncTransactionMetrics();
            });
        };
        vm.loadTransactionDetail = function(transactionId) {
            vm.loading = true;
            TransactionService.getTransactionById(transactionId).then(function(transaction) {
                vm.selectedTransaction = transaction;
                $scope.selectedTransaction = transaction;
                vm.loading = false;
            });
        };
        vm.applyFilter = function() {
            vm.loadTransactions();
        };
        vm.clearFilter = function() {
            vm.filter = {cardId: null, startDate: null, endDate: null, minAmount: null, maxAmount: null};
            vm.loadTransactions();
        };
        vm.viewDetail = function(transactionId) {
            $location.path('/transactions/' + transactionId);
        };
        vm.backToList = function() {
            $location.path('/transactions');
        };
        vm.init();
    }]);
})();