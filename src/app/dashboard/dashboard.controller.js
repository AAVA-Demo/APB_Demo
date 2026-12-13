(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','DashboardService','KPICalculatorFactory',function($scope,DashboardService,KPICalculatorFactory){
var vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.init=function(){
DashboardService.getMockCardData().then(function(cards){
vm.cards=cards;
vm.kpis=KPICalculatorFactory.calculateKPIs(cards);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error=error;
vm.loading=false;
$scope.$apply();
});
};
vm.refreshData=function(){
vm.loading=true;
vm.error=null;
vm.init();
};
vm.init();
}]);
})();