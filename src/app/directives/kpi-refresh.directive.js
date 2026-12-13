(function(){
'use strict';
angular.module('creditCardApp').directive('kpiRefresh',['KPIAggregationService','$interval','$rootScope',function(KPIAggregationService,$interval,$rootScope){
return{restrict:'A',link:function(scope,element,attrs){
var refreshInterval=$interval(function(){
KPIAggregationService.clearCache();
$rootScope.$broadcast('kpi:refresh');
},30000);
scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}
};
}]);
})();