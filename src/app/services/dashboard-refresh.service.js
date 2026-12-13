(function(){
'use strict';
angular.module('creditCardApp').service('DashboardRefreshService',['$interval','$rootScope',function($interval,$rootScope){
let refreshInterval=null;
this.startRefresh=function(callback,intervalMs){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
refreshInterval=$interval(function(){
callback();
$rootScope.$broadcast('dashboardRefreshed');
},intervalMs||30000);
};
this.stopRefresh=function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
};
}]);
})();