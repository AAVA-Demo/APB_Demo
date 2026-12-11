(function(){
'use strict';
angular.module('creditCardApp').service('RefreshService',RefreshService);
RefreshService.$inject=['$interval'];
function RefreshService($interval){
var refreshInterval=null;
var service={
startAutoRefresh:startAutoRefresh,
stopAutoRefresh:stopAutoRefresh
};
return service;
function startAutoRefresh(intervalMs,callback){
stopAutoRefresh();
refreshInterval=$interval(callback,intervalMs);
}
function stopAutoRefresh(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
}
}
})();