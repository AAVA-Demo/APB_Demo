(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['DashboardService','$scope','$q','$interval',function(DashboardService,$scope,$q,$interval){
var vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.lastUpdated=null;
vm.init=function(){
vm.loadDashboard();
var refreshInterval=$interval(function(){
vm.loadDashboard();
},30000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
};
vm.loadDashboard=function(){
vm.loading=true;
vm.error=null;
DashboardService.getKPIs().then(function(data){
vm.kpis=data.kpis;
vm.cards=data.cards;
vm.lastUpdated=new Date();
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
vm.getUtilizationPercentage=function(card){
if(!card.creditLimit)return 0;
return Math.round((card.outstandingAmount/card.creditLimit)*100);
};
vm.getUtilizationClass=function(card){
var pct=vm.getUtilizationPercentage(card);
if(pct>=80)return'danger';
if(pct>=60)return'warning';
return'success';
};
vm.init();
}]);
})();