(function() {
'use strict';
angular.module('analyticsModule').controller('AnalyticsController', ['$scope', '$filter', 'TransactionService', 'AnalyticsProcessorService', 'CreditCardDataService', function($scope, $filter, TransactionService, AnalyticsProcessorService, CreditCardDataService) {
var vm = this;
vm.transactions = [];
vm.cards = [];
vm.monthlyTrendData = [];
vm.categoryData = [];
vm.cardWiseData = [];
vm.loading = true;
vm.error = null;
vm.dateRange = {
startDate: null,
endDate: null
};
vm.init = function() {
var endDate = new Date();
var startDate = new Date();
startDate.setMonth(startDate.getMonth() - 12);
vm.dateRange.startDate = $filter('date')(startDate, 'yyyy-MM-dd');
vm.dateRange.endDate = $filter('date')(endDate, 'yyyy-MM-dd');
vm.loadAnalyticsData();
};
vm.loadAnalyticsData = function() {
vm.loading = true;
TransactionService.getTransactions(vm.dateRange).then(function(transactions) {
vm.transactions = transactions;
CreditCardDataService.getAllCards().then(function(cards) {
vm.cards = cards;
vm.processAnalytics();
vm.loading = false;
}, function(err) {
vm.processAnalytics();
vm.loading = false;
});
}, function(err) {
vm.error = 'Failed to load transaction data';
vm.loading = false;
});
};
vm.processAnalytics = function() {
vm.monthlyTrendData = AnalyticsProcessorService.processMonthlyTrends(vm.transactions);
vm.categoryData = AnalyticsProcessorService.processCategoryBreakdown(vm.transactions);
vm.cardWiseData = AnalyticsProcessorService.processCardWiseSpend(vm.transactions, vm.cards);
};
vm.updateDateRange = function() {
vm.loadAnalyticsData();
};
vm.init();
}]);
})();