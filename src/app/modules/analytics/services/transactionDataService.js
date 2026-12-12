(function() {
'use strict';
angular.module('analyticsModule').factory('TransactionDataService', ['$http', '$q', 'API_ENDPOINTS', 'TransactionService', function($http, $q, API_ENDPOINTS, TransactionService) {
var service = {};
service.getTransactions = function(startDate, endDate) {
return TransactionService.getAllTransactionsForAnalytics(startDate, endDate);
};
return service;
}]);
})();