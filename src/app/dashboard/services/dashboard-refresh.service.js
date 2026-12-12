(function(){
'use strict';
angular.module('creditCardDashboard').service('DashboardRefreshService',['$interval',function($interval){
const self=this;
let refreshInterval=null;
const REFRESH_INTERVAL=300000;
self.startAutoRefresh=function(callback){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
refreshInterval=$interval(callback,REFRESH_INTERVAL);
};
self.stopAutoRefresh=function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
};
}]);
})();