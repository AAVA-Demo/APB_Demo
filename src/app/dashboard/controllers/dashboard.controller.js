(function(){
'use strict';
angular.module('app.dashboard').controller('DashboardController',['KPIService','$scope','$interval',function(KPIService,$scope,$interval){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
KPIService.getAggregatedKPIs().then(data=>{
vm.kpis=data;
vm.loading=false;
}).catch(error=>{
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
loadKPIs();
const refreshInterval=$interval(loadKPIs,300000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}
});
}]);
})();