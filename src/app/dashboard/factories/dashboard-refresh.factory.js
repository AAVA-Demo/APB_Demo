(function(){
'use strict';
angular.module('dashboardModule').factory('DashboardRefreshFactory',['$interval','DashboardService',function($interval,DashboardService){
return{startRefresh:function(callback,intervalMs){
return $interval(function(){
DashboardService.getKPIData().then(callback);
},intervalMs);
},stopRefresh:function(promise){
if(promise){
$interval.cancel(promise);
}
}};
}]);
})();