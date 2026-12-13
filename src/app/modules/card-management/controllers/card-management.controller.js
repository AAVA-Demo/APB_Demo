(function(){
'use strict';
angular.module('cardManagementModule').controller('CardManagementController',['CardRegistryService','SpendAnalysisService','$scope','$location',function(CardRegistryService,SpendAnalysisService,$scope,$location){
var vm=this;
vm.cardList={};
vm.loading=true;
vm.sortBy='monthlySpend';
vm.loadCards=function(){
vm.loading=true;
CardRegistryService.getAllCards().then(function(cardList){
vm.cardList=cardList;
vm.cardList.cards=SpendAnalysisService.enrichWithSpendAnalysis(vm.cardList.cards);
vm.loading=false;
});
};
vm.viewCardDetail=function(cardId){
$location.path('/cards/'+cardId);
};
vm.sortCards=function(field){
vm.sortBy=field;
if(field==='monthlySpend'){
vm.cardList.cards=SpendAnalysisService.getCardComparison(vm.cardList.cards);
}
};
vm.loadCards();
}]);
CardManagementController.$inject=['CardRegistryService','SpendAnalysisService','$scope','$location'];
})();