(function() {
'use strict';
angular.module('ccDashboardModule').factory('DataRefreshFactory', ['$interval', '$rootScope', function($interval, $rootScope) {
const DEFAULT_INTERVAL = 300000;
return {
startAutoRefresh: function(callback, interval) {
const refreshInterval = interval || DEFAULT_INTERVAL;
const promise = $interval(function() {
callback();
$rootScope.$broadcast('dataRefreshed');
}, refreshInterval);
return promise;
},
stopAutoRefresh: function(promise) {
if (promise) {
$interval.cancel(promise);
}
}
};
}]);
})();