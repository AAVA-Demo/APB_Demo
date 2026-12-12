(function(){
'use strict';
angular.module('creditCardApp').factory('DataRefreshService',['$interval','DashboardService',function($interval,$DashboardService){
let refreshInterval=null;
return{
startPolling:function(userId,intervalMs,callback){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
refreshInterval=$interval(function(){
$DashboardService.getKPIs(userId).then(function(data){
if(callback)callback(data);
});
},intervalMs||30000);
return refreshInterval;
},
stopPolling:function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
}
};
}]);
})();