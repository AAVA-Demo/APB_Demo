(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardKPIController',['$scope','$interval','CardDataService','AuthenticationService','KPICalculator',function($scope,$interval,CardDataService,AuthenticationService,KPICalculator){
var vm=this;
vm.kpiMetrics={};
vm.cards=[];
vm.loading=true;
vm.error=null;
function init(){
AuthenticationService.validateSession().then(function(){
loadDashboardData();
var refreshInterval=$interval(function(){
loadDashboardData();
},60000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
},function(error){
vm.error='Authentication failed';
vm.loading=false;
});
}
function loadDashboardData(){
CardDataService.fetchAllCards().then(function(cards){
vm.cards=cards;
vm.kpiMetrics=KPICalculator.computeKPIs(cards);
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
init();
}]);
})();