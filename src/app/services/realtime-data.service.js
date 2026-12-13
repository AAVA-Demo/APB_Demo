(function(){
'use strict';
angular.module('creditCardApp').service('RealtimeDataService',['$interval','DashboardService',function($interval,DashboardService){
var service=this;
var pollingInterval=null;
service.startPolling=function(callback){
if(pollingInterval){
$interval.cancel(pollingInterval);
}
pollingInterval=$interval(function(){
DashboardService.getKPIData().then(function(data){
callback(data);
});
},30000);
};
service.stopPolling=function(){
if(pollingInterval){
$interval.cancel(pollingInterval);
pollingInterval=null;
}
};
}]);
})();