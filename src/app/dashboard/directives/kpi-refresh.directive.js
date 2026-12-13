(function(){
'use strict';
angular.module('creditCardApp').directive('kpiRefresh',['$interval','KpiAggregationService',kpiRefresh]);
function kpiRefresh($interval,KpiAggregationService){
return{
restrict:'A',
link:function(scope,element,attrs){
var refreshInterval=$interval(function(){
KpiAggregationService.getKpis().then(function(data){
if(scope.vm&&scope.vm.kpis){
angular.extend(scope.vm.kpis,data);
}
});
},30000);
scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}
};
}
})();