(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','DataAggregationService','KpiCalculationService',function($scope,DataAggregationService,KpiCalculationService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.init=function(){
DataAggregationService.fetchDashboardData().then(function(data){
vm.kpis=KpiCalculationService.calculateKpis(data.cards,data.transactions);
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again later.';
vm.loading=false;
});
};
vm.init();
}]);
})();