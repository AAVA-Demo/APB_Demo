(function() {
'use strict';
angular.module('app.analytics').service('AnalyticsService', ['$http', '$q', function($http, $q) {
const API_BASE = '/api';
this.getSpendingAnalytics = function(dateRange) {
let params = {};
if (dateRange && dateRange.start) params.start = dateRange.start;
if (dateRange && dateRange.end) params.end = dateRange.end;
return $http.get(`${API_BASE}/transactions/analytics`, {params: params}).then(response => response.data).catch(err => {
console.error('Error fetching analytics:', err);
return $q.reject(err);
});
};
}]);
})();