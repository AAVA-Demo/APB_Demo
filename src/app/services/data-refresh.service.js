(function(){
'use strict';
angular.module('creditCardApp').service('DataRefreshService',['$interval','KPIService',function($interval,KPIService){
var refreshInterval=null;
this.startPolling=function(callback,intervalMs){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
refreshInterval=$interval(function(){
KPIService.getKPIData().then(function(data){
callback(data);
});
},intervalMs||30000);
};
this.stopPolling=function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
};
}]);
})();