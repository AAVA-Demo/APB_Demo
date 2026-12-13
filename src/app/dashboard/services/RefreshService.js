(function(){
'use strict';
angular.module('app.dashboard')
.service('RefreshService',['$interval','KPIAggregationService',function($interval,KPIAggregationService){
var self=this;
var intervalPromise=null;
self.startAutoRefresh=function(callback,userId,intervalMs){
if(intervalPromise){
$interval.cancel(intervalPromise);
}
intervalMs=intervalMs||60000;
intervalPromise=$interval(function(){
KPIAggregationService.getKPIs(userId).then(callback);
},intervalMs);
};
self.stopAutoRefresh=function(){
if(intervalPromise){
$interval.cancel(intervalPromise);
intervalPromise=null;
}
};
}]);
})();