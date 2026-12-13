(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','KpiService','$interval',function($scope,KpiService,$interval){
var vm=this;
vm.loading=true;
vm.error=null;
vm.kpis=null;
vm.summary=null;
function loadKpiData(){
vm.loading=true;
vm.error=null;
KpiService.getKpiData().then(function(summary){
vm.summary=summary;
vm.kpis=summary.kpis;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
loadKpiData();
var refreshInterval=$interval(function(){
KpiService.getKpiData().then(function(summary){
vm.summary=summary;
vm.kpis=summary.kpis;
}).catch(function(error){
console.error('Auto-refresh error:',error);
});
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
vm.refresh=function(){
loadKpiData();
};
}]);
})();