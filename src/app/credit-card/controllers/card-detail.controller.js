(function(){
'use strict';
angular.module('creditCard.management').controller('CardDetailController',['$routeParams','CardManagementService','SpendAnalysisService',function($routeParams,CardManagementService,SpendAnalysisService){
var vm=this;
vm.card=null;
vm.spendAnalysis=null;
vm.loading=true;
vm.error=null;
var cardId=$routeParams.cardId;
CardManagementService.getCardById(cardId).then(function(cardData){
vm.card=cardData;
return SpendAnalysisService.getSpendAnalysis(cardId);
}).then(function(spendData){
vm.spendAnalysis=spendData;
vm.loading=false;
},function(error){
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
});
}]);
})();