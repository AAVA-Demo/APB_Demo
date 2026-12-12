(function(){
'use strict';
angular.module('creditCardApp').factory('DataRefreshService',['$interval','KPIAggregationService',function($interval,KPIAggregationService){
return{
startAutoRefresh:function(userId,callback,intervalMs){
const refreshInterval=$interval(function(){
KPIAggregationService.getKPIs(userId).then(callback);
},intervalMs||300000);
return refreshInterval;
},
stopAutoRefresh:function(intervalPromise){
if(intervalPromise){
$interval.cancel(intervalPromise);
}
}
};
}]);
})();