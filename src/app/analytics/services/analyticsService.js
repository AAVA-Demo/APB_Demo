(function() {
'use strict';
angular.module('analyticsModule').service('AnalyticsService', ['TransactionDataFactory', 'CategoryService', 'AnalyticsProcessorService', '$q', function(TransactionDataFactory, CategoryService, AnalyticsProcessorService, $q) {
var self = this;
self.getTransactionAnalytics = function(userId) {
var deferred = $q.defer();
TransactionDataFactory.fetchTransactions(userId).then(function(transactions) {
var classifiedTransactions = CategoryService.classifyTransactions(transactions);
var categoryData = AnalyticsProcessorService.aggregateByCategory(classifiedTransactions);
var trendData = AnalyticsProcessorService.computeMonthlyTrends(classifiedTransactions);
deferred.resolve({
transactions: classifiedTransactions,
categoryData: categoryData,
trendData: trendData
});
}, function(error) {
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();