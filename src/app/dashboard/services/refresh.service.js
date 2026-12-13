(function(){
'use strict';
angular.module('creditCard.dashboard').service('RefreshService',['$interval',function($interval){
var self=this;
var refreshInterval=null;
var REFRESH_INTERVAL=30000;
self.startAutoRefresh=startAutoRefresh;
self.stopAutoRefresh=stopAutoRefresh;
function startAutoRefresh(callback){
if(refreshInterval){
stopAutoRefresh();
}
refreshInterval=$interval(callback,REFRESH_INTERVAL);
}
function stopAutoRefresh(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
}
}]);
})();