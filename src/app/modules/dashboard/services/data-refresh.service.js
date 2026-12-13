(function(){
'use strict';
angular.module('creditCardApp.dashboard').service('DataRefreshService',['$interval','KPIAggregationService',function($interval,KPIAggregationService){
const self=this;
let refreshInterval=null;
self.startRefresh=function(callback,intervalMs){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
refreshInterval=$interval(function(){
KPIAggregationService.fetchKPIs().then(callback);
},intervalMs||30000);
};
self.stopRefresh=function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
};
}]);
})();