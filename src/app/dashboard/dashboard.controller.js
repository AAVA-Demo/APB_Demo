(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['KPIAggregationService','$scope','$interval',function(KPIAggregationService,$scope,$interval){
var vm=this;vm.kpis=null;vm.loading=true;vm.error=null;
function loadKPIs(){vm.loading=true;KPIAggregationService.getKPIs().then(function(kpis){vm.kpis=kpis;vm.loading=false;vm.error=null;}).catch(function(err){vm.error='Failed to load dashboard KPIs';vm.loading=false;});}
loadKPIs();
var refreshInterval=$interval(function(){KPIAggregationService.refreshKPIs().then(function(kpis){vm.kpis=kpis;});},60000);
$scope.$on('$destroy',function(){if(refreshInterval){$interval.cancel(refreshInterval);}});
vm.retry=function(){loadKPIs();};
}]);
})();