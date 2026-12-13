(function(){
'use strict';
angular.module('creditCardApp').service('dataRefreshService',['$interval','kpiCalculatorService',function($interval,kpiCalculatorService){
var self=this;
var refreshInterval=null;
self.startAutoRefresh=function(callback){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
refreshInterval=$interval(function(){
kpiCalculatorService.calculateKPIs().then(callback);
},300000);
};
self.stopAutoRefresh=function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
};
}]);
})();