(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','DashboardAggregationService','$timeout',function($scope,DashboardAggregationService,$timeout){
var vm=this;
vm.loading=true;
vm.error=null;
vm.kpiData={};
vm.cards=[];
function loadDashboard(){
vm.loading=true;
DashboardAggregationService.getKPIs().then(function(data){
vm.kpiData=data;
vm.cards=data.cards||[];
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
$timeout(function(){vm.error=null;},5000);
});
}
loadDashboard();
vm.refresh=function(){
loadDashboard();
};
}]);
})();