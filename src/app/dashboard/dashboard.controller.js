(function(){
'use strict';
angular.module('creditCardApp')
.controller('DashboardController',['$scope','$interval','KPIAggregationService','CreditCardDataService',function($scope,$interval,KPIAggregationService,CreditCardDataService){
var vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
vm.error=null;
function loadDashboard(){
vm.loading=true;
vm.error=null;
KPIAggregationService.fetchKPIs().then(function(kpis){
vm.kpis=kpis;
return CreditCardDataService.getAllCards('user123');
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
vm.refresh=function(){
CreditCardDataService.refreshCache();
loadDashboard();
};
loadDashboard();
var refreshInterval=$interval(function(){
loadDashboard();
},300000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();