(function(){
'use strict';
angular.module('dashboard')
.service('PollingService',['$interval',function($interval){
var self=this;
var pollingPromise=null;
self.startPolling=function(intervalMs,callback){
if(pollingPromise){
$interval.cancel(pollingPromise);
}
pollingPromise=$interval(callback,intervalMs);
return pollingPromise;
};
self.stopPolling=function(){
if(pollingPromise){
$interval.cancel(pollingPromise);
pollingPromise=null;
}
};
}]);
})();