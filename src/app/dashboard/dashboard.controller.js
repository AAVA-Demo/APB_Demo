(function(){
'use strict';
angular.module('app.dashboard').controller('DashboardController',['$scope','KPIDataService','CreditCardService',function($scope,KPIDataService,CreditCardService){
var vm=this;
vm.kpiData={};
vm.cards=[];
vm.loading=true;
vm.error=null;
function init(){
vm.loading=true;
KPIDataService.fetchKPIData().then(function(data){
vm.kpiData=data;
$scope.$apply();
},function(error){
vm.error='Failed to load KPI data';
console.error(error);
}).finally(function(){
vm.loading=false;
});
CreditCardService.getAllCards().then(function(cards){
vm.cards=cards;
$scope.$apply();
},function(error){
vm.error='Failed to load credit cards';
console.error(error);
});
}
init();
}]);
})();