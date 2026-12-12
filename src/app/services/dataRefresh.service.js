(function(){
'use strict';
angular.module('creditCardDashboard').service('DataRefreshService',['$interval',function($interval){
var service=this;
var refreshInterval=null;
var refreshRate=30000;
service.startAutoRefresh=function(callback){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
refreshInterval=$interval(callback,refreshRate);
};
service.stopAutoRefresh=function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
};
}]);
})();