(function(){
'use strict';
angular.module('dashboardModule').service('RealTimeSyncService',['$interval','$rootScope',function($interval,$rootScope){
var self=this;
var syncInterval=null;
self.startSync=function(callback,intervalMs){
if(syncInterval){$interval.cancel(syncInterval);}
syncInterval=$interval(function(){
callback();
},intervalMs||30000);
};
self.stopSync=function(){
if(syncInterval){$interval.cancel(syncInterval);syncInterval=null;}
};
}]);
})();