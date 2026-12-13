(function(){
'use strict';
angular.module('cardManagement.module').controller('CardDetailsController',['$scope','$routeParams','CardService','SpendAnalysisService',function($scope,$routeParams,CardService,SpendAnalysisService){
const vm=this;
vm.loading=true;
vm.error=null;
vm.card=null;
vm.spending=null;
vm.cardId=$routeParams.cardId;
vm.init=function(){
CardService.getCardDetails(vm.cardId).then(function(card){
vm.card=card;
return SpendAnalysisService.getCardSpending(vm.cardId);
}).then(function(spending){
vm.spending=spending;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load card details';
vm.loading=false;
});
};
vm.goBack=function(){
window.location.href='#/cards';
};
vm.init();
}]);
})();