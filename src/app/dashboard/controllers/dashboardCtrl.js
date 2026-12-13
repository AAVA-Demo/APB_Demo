(function(){
'use strict';
angular.module('dashboardModule').controller('dashboardCtrl',['$scope','$interval','authService','creditCardDataService','kpiFactory',function($scope,$interval,authService,creditCardDataService,kpiFactory){
const vm=this;
vm.kpi={};
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
vm.error=null;
authService.validateSession().then(()=>creditCardDataService.getAllCardSummaries()).then(summaries=>{vm.kpi=kpiFactory.computeKPIs(summaries);vm.loading=false;}).catch(err=>{vm.error='Failed to load dashboard data. Please try again.';vm.loading=false;console.error(err);});
}
loadKPIs();
const refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',()=>{if(refreshInterval){$interval.cancel(refreshInterval);}});
}]);
})();