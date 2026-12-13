(function(){
'use strict';
angular.module('ccDashboardModule').service('dataRefreshService',['$interval',function($interval){
var self=this;
var refreshInterval=null;
self.startAutoRefresh=function(callback){
if(refreshInterval){$interval.cancel(refreshInterval);}
refreshInterval=$interval(callback,300000);};
self.stopAutoRefresh=function(){
if(refreshInterval){$interval.cancel(refreshInterval);
refreshInterval=null;}};
}]);
})();