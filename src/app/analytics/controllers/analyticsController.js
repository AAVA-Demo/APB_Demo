(function() {
'use strict';
angular.module('creditCardApp.analytics').controller('AnalyticsController', ['$scope', '$filter', 'transactionService', 'categorizationService', function($scope, $filter, transactionService, categorizationService) {
var vm = this;
vm.analyticsData = {};
vm.transactions = [];
vm.loading = true;
vm.error = null;
vm.filters = {
startDate: new Date(new Date().setMonth(new Date().getMonth() - 6)),
endDate: new Date(),
category: null,
cardId: null
};
vm.categories = categorizationService.getCategories();
vm.loadAnalytics = function() {
vm.loading = true;
vm.error = null;
transactionService.getSpendingAnalytics(vm.filters).then(function(data) {
vm.analyticsData = data.analytics;
vm.transactions = data.transactions;
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load analytics. Please try again.';
vm.loading = false;
});
};
vm.applyFilter = function() {
vm.loadAnalytics();
};
vm.resetFilters = function() {
vm.filters = {
startDate: new Date(new Date().setMonth(new Date().getMonth() - 6)),
endDate: new Date(),
category: null,
cardId: null
};
vm.loadAnalytics();
};
vm.loadAnalytics();
}]);
})();