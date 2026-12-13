(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','KPIAggregationService',function($scope,KPIAggregationService){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
function init(){
KPIAggregationService.getAggregatedKPIs().then(function(data){
vm.kpiData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
console.error('KPI fetch error:',error);
});
}
init();
}]);
})();