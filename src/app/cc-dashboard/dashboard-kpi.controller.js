(function(){
'use strict';
angular.module('ccDashboard').controller('DashboardKpiController',['KpiAggregationService','$scope','$interval',function(KpiAggregationService,$scope,$interval){
var vm=this;
vm.kpi=null;
vm.loading=true;
vm.error=null;
vm.loadKpis=function(){
vm.loading=true;
KpiAggregationService.aggregateKpis('user1').then(function(kpi){
vm.kpi=kpi;
vm.loading=false;
},function(error){
vm.error='Failed to load KPIs';
vm.loading=false;
});
};
vm.loadKpis();
var refreshInterval=$interval(function(){
vm.loadKpis();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}
});
}]);
})();